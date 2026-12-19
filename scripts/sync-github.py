"""Publish the public profile and an anonymous daily contribution calendar."""

import argparse
import json
import os
import re
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen


USERNAME = "ripyanr"
API = f"https://api.github.com/users/{USERNAME}"
GRAPHQL_API = "https://api.github.com/graphql"
PUBLIC_API_TOKEN_ENV = "PORTFOLIO_PUBLIC_API_TOKEN"
CALENDAR_TOKEN_ENV = "PORTFOLIO_CONTRIBUTIONS_TOKEN"
CALENDAR_SNAPSHOT_ENV = "PORTFOLIO_CALENDAR_SNAPSHOT"
CONTRIBUTION_LEVELS = {
    "NONE": 0,
    "FIRST_QUARTILE": 1,
    "SECOND_QUARTILE": 2,
    "THIRD_QUARTILE": 3,
    "FOURTH_QUARTILE": 4,
}
CALENDAR_QUERY = """
query PortfolioContributionCalendar($from: DateTime, $to: DateTime) {
  viewer {
    login
    contributionsCollection(from: $from, to: $to) {
      endedAt
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}
"""
PROFILE_FIELDS = (
    "login", "name", "bio", "company", "location", "blog", "avatar_url",
    "twitter_username", "public_repos", "public_gists", "followers", "following", "created_at",
)


def public_request(url):
    headers = {
        "User-Agent": "YanwarPortfolioGitHubSync/1.0",
        "Accept": "application/vnd.github+json" if url.startswith(API) else "text/html",
        "Accept-Language": "en-US,en;q=0.9",
    }
    if url == API or url.startswith(f"{API}/"):
        token = os.environ.get(PUBLIC_API_TOKEN_ENV, "").strip()
        if token:
            headers["Authorization"] = f"Bearer {token}"
    request = Request(url, headers=headers)
    with urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8"), response.headers


def format_calendar(days, *, includes_private=False, expected_total=None):
    days = sorted(days)
    if not 350 <= len(days) <= 380 or any(
        next_day - day != timedelta(days=1)
        for (day, _, _), (next_day, _, _) in zip(days, days[1:])
    ):
        raise ValueError("Expected a complete year of consecutive contribution dates")
    if any(
        type(count) is not int or count < 0 or
        type(level) is not int or level not in range(5) or
        (count == 0) != (level == 0)
        for _, count, level in days
    ):
        raise ValueError("Invalid contribution count or level")

    total = sum(count for _, count, _ in days)
    if expected_total is not None and (
        type(expected_total) is not int or expected_total != total
    ):
        raise ValueError("Contribution calendar total does not match its daily counts")
    return {
        "total": total,
        "days": [[day.isoformat(), count, level] for day, count, level in days],
        "includesPrivate": includes_private,
    }


def request_contribution_collection(token, variables=None):
    # Ask only for the owner's anonymized calendar, never repository or event details.
    request = Request(
        GRAPHQL_API,
        data=json.dumps({"query": CALENDAR_QUERY, "variables": variables or {}}).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "YanwarPortfolioGitHubSync/1.0",
        },
        method="POST",
    )
    with urlopen(request, timeout=30) as response:
        scopes = response.headers.get("X-OAuth-Scopes")
        if scopes is not None and not {"read:user", "user"}.intersection(
            scope.strip() for scope in scopes.split(",")
        ):
            raise ValueError("Contribution token requires the read:user scope")
        result = json.load(response)
    if result.get("errors"):
        raise ValueError("GitHub GraphQL could not return the contribution calendar")
    viewer = result["data"]["viewer"]
    if viewer.get("login", "").lower() != USERNAME:
        raise ValueError(f"Contribution token must belong to {USERNAME}")
    return viewer["contributionsCollection"]


def contribution_days(calendar):
    return [
        (
            date.fromisoformat(day["date"]),
            day["contributionCount"],
            CONTRIBUTION_LEVELS[day["contributionLevel"]],
        )
        for week in calendar["weeks"]
        for day in week["contributionDays"]
    ]


def authenticated_calendar(token):
    collection = request_contribution_collection(token)
    calendar = collection["contributionCalendar"]
    days = contribution_days(calendar)
    if sum(count for _, count, _ in days) != calendar["totalContributions"]:
        # The default collection can include dates outside the visible calendar.
        # Request the exact visible period before validating the aggregate.
        end = datetime.fromisoformat(collection["endedAt"].replace("Z", "+00:00"))
        start = end - timedelta(days=len(days)) + timedelta(seconds=1)
        collection = request_contribution_collection(token, {
            "from": start.isoformat(),
            "to": end.isoformat(),
        })
        calendar = collection["contributionCalendar"]
        days = contribution_days(calendar)
    return format_calendar(
        days,
        includes_private=True,
        expected_total=calendar["totalContributions"],
    )


def manual_calendar(snapshot):
    """Accept a one-time calendar exported from an authenticated GitHub query."""
    calendar = json.loads(snapshot)
    if (
        not isinstance(calendar, dict) or
        set(calendar) != {"total", "days", "includesPrivate"} or
        calendar["includesPrivate"] is not True
    ):
        raise ValueError("Expected an authenticated daily contribution snapshot")
    return format_calendar(
        [(date.fromisoformat(day), count, level) for day, count, level in calendar["days"]],
        includes_private=True,
        expected_total=calendar["total"],
    )


class CalendarParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cells = {}
        self.counts = {}
        self.tooltip_id = None
        self.tooltip_text = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "td" and "ContributionCalendar-day" in attrs.get("class", "").split():
            self.cells[attrs["id"]] = (date.fromisoformat(attrs["data-date"]), int(attrs["data-level"]))
        if tag == "tool-tip" and attrs.get("for") in self.cells:
            self.tooltip_id = attrs["for"]
            self.tooltip_text = []

    def handle_data(self, data):
        if self.tooltip_id:
            self.tooltip_text.append(data)

    def handle_endtag(self, tag):
        if tag == "tool-tip" and self.tooltip_id:
            text = " ".join("".join(self.tooltip_text).split())
            match = re.match(r"(No|[\d,]+) contributions? on\b", text)
            if not match:
                raise ValueError(f"Unexpected contribution tooltip: {text}")
            count = 0 if match[1] == "No" else int(match[1].replace(",", ""))
            self.counts[self.tooltip_id] = count
            self.tooltip_id = None

    def calendar(self):
        if set(self.cells) != set(self.counts):
            raise ValueError("Contribution calendar is missing daily counts")
        days = sorted((day, self.counts[cell], level) for cell, (day, level) in self.cells.items())
        return format_calendar(days)


def compact_event(event):
    payload = event.get("payload", {})
    return {
        "id": event["id"], "type": event["type"], "public": True,
        "actor": {"login": event["actor"]["login"]},
        "repo": {"name": event["repo"]["name"]}, "created_at": event["created_at"],
        "payload": {
            "action": payload.get("action"), "ref_type": payload.get("ref_type"),
            "pull_request": {"number": (payload.get("pull_request") or {}).get("number")},
            "issue": {"number": (payload.get("issue") or {}).get("number")},
        },
    }


def public_events():
    events = []
    for page in range(1, 4):
        body, headers = public_request(f"{API}/events/public?per_page=100&page={page}")
        batch = json.loads(body)
        events.extend(compact_event(event) for event in batch if event.get("public") is True and event.get("actor", {}).get("login", "").lower() == USERNAME)
        if 'rel="next"' not in headers.get("Link", ""):
            break
    return events


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument(
        "--require-private-calendar",
        action="store_true",
        help=f"Require {CALENDAR_TOKEN_ENV} or a one-time authenticated calendar snapshot",
    )
    args = parser.parse_args()

    token = os.environ.get(CALENDAR_TOKEN_ENV, "").strip()
    snapshot = os.environ.get(CALENDAR_SNAPSHOT_ENV, "").strip()
    if args.require_private_calendar and not token and not snapshot:
        parser.error(f"Set the {CALENDAR_TOKEN_ENV} Actions secret to sync private contributions.")

    profile = json.loads(public_request(API)[0])
    if profile.get("login", "").lower() != USERNAME:
        raise ValueError("Unexpected GitHub profile")
    if snapshot:
        calendar = manual_calendar(snapshot)
    elif token:
        calendar = authenticated_calendar(token)
    else:
        calendar_parser = CalendarParser()
        calendar_parser.feed(public_request(f"https://github.com/users/{USERNAME}/contributions")[0])
        calendar = calendar_parser.calendar()
    data = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "profile": {key: profile.get(key) for key in PROFILE_FIELDS},
        "events": public_events(),
        "calendar": calendar,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    encoded = json.dumps(data, ensure_ascii=True, separators=(",", ":"))
    args.output.write_text("window.portfolioGithubData = " + encoded + ";\n", encoding="utf-8")
    args.output.with_suffix(".json").write_text(encoded + "\n", encoding="utf-8")
    source = "public and private" if calendar["includesPrivate"] else "publicly visible"
    print(f"Saved public profile, {len(data['events'])} public events, and {calendar['total']} {source} contributions to {args.output}")


if __name__ == "__main__":
    main()
