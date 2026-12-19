"""Generate a static snapshot of the publicly visible ripyanr GitHub profile."""

import argparse
import json
import re
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen


USERNAME = "ripyanr"
API = f"https://api.github.com/users/{USERNAME}"
PROFILE_FIELDS = (
    "login", "name", "bio", "company", "location", "blog", "avatar_url",
    "twitter_username", "public_repos", "public_gists", "followers", "following", "created_at",
)


def public_request(url):
    request = Request(url, headers={
        "User-Agent": "YanwarPortfolioGitHubSync/1.0",
        "Accept": "application/vnd.github+json" if url.startswith(API) else "text/html",
        "Accept-Language": "en-US,en;q=0.9",
    })
    with urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8"), response.headers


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
        if not 350 <= len(days) <= 380 or any(
            next_day - day != timedelta(days=1)
            for (day, _, _), (next_day, _, _) in zip(days, days[1:])
        ):
            raise ValueError("Expected a complete year of public contribution dates")
        if any(level not in range(5) or (count == 0) != (level == 0) for _, count, level in days):
            raise ValueError("Unexpected contribution level")
        return {
            "total": sum(count for _, count, _ in days),
            "days": [[day.isoformat(), count, level] for day, count, level in days],
        }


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
    args = parser.parse_args()

    profile = json.loads(public_request(API)[0])
    if profile.get("login", "").lower() != USERNAME:
        raise ValueError("Unexpected GitHub profile")
    # Read the same contribution calendar an anonymous GitHub visitor sees.
    # An authenticated owner query can return private contribution totals.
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
    print(f"Saved public profile, {len(data['events'])} events, and {calendar['total']} visible contributions to {args.output}")


if __name__ == "__main__":
    main()
