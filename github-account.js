// Public profile and activity are refreshed in the browser. Anonymous daily
// contribution totals are published by the periodically rebuilt Pages artifact.
const publishedGitHubData = window.portfolioGithubData || {};
const accountCacheKey = "ripyanr-public-account-v1";
const snapshotFetchedAt = Date.parse(publishedGitHubData.fetchedAt) || 0;
const fallbackProfile = {
  login: "ripyanr",
  name: "Yanwar Sarip",
  location: "Indonesia",
  company: "En-Collaborate",
  avatar_url: "assets/avatar.png",
  twitter_username: "ripyanr_x",
  created_at: "2014-11-08T16:35:17Z",
};

function profileText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function safeWebsite(value) {
  const text = profileText(value);
  if (!text) return "";
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`,
    );
    return ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

function normalizePublicProfile(raw) {
  if (profileText(raw?.login).toLowerCase() !== "ripyanr")
    throw new Error("Unexpected GitHub profile");
  const avatar = safeWebsite(raw.avatar_url);
  const twitter = profileText(raw.twitter_username);
  const count = (value) =>
    Number.isSafeInteger(value) && value >= 0 ? value : null;
  return {
    login: "ripyanr",
    name: profileText(raw.name) || "ripyanr",
    bio: profileText(raw.bio),
    location: profileText(raw.location),
    company: profileText(raw.company),
    blog: safeWebsite(raw.blog),
    avatar_url:
      avatar &&
      new URL(avatar).protocol === "https:" &&
      new URL(avatar).hostname === "avatars.githubusercontent.com"
        ? avatar
        : "assets/avatar.png",
    twitter_username: /^[\w]{1,15}$/.test(twitter) ? twitter : "",
    public_repos: count(raw.public_repos),
    public_gists: count(raw.public_gists),
    followers: count(raw.followers),
    following: count(raw.following),
    created_at: Number.isFinite(Date.parse(raw.created_at))
      ? raw.created_at
      : "",
  };
}

function normalizePublicEvents(items) {
  if (!Array.isArray(items)) throw new Error("Invalid public activity list");
  const events = new Map();
  for (const event of items) {
    if (
      event?.public !== true ||
      profileText(event.actor?.login).toLowerCase() !== "ripyanr" ||
      !/^[\w.-]+\/[\w.-]+$/.test(event.repo?.name || "") ||
      !Number.isFinite(Date.parse(event.created_at))
    )
      continue;
    const payload = event.payload || {};
    events.set(String(event.id), {
      id: String(event.id),
      type: profileText(event.type),
      public: true,
      actor: { login: "ripyanr" },
      repo: { name: event.repo.name },
      created_at: event.created_at,
      payload: {
        action: profileText(payload.action),
        ref_type: profileText(payload.ref_type),
        pull_request: {
          number: Number.isSafeInteger(payload.pull_request?.number)
            ? payload.pull_request.number
            : null,
        },
        issue: {
          number: Number.isSafeInteger(payload.issue?.number)
            ? payload.issue.number
            : null,
        },
      },
    });
  }
  return [...events.values()].sort(
    (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at),
  );
}

const profileState = {
  data: normalizePublicProfile(publishedGitHubData.profile || fallbackProfile),
  syncedAt: snapshotFetchedAt,
  failed: false,
};
const activityState = {
  data: normalizePublicEvents(publishedGitHubData.events || []),
  syncedAt: snapshotFetchedAt,
  failed: false,
};
let calendarData = publishedGitHubData.calendar || null;
let calendarFetchedAt = snapshotFetchedAt;
let accountSyncing = false;
let nextAccountRefresh = 0;

function restoreAccountCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(accountCacheKey));
    if (!cache) return;
    for (const [name, state, normalize] of [
      ["profile", profileState, normalizePublicProfile],
      ["activity", activityState, normalizePublicEvents],
    ]) {
      const saved = cache[name];
      if (
        !saved ||
        !Number.isFinite(saved.syncedAt) ||
        saved.syncedAt <= state.syncedAt ||
        saved.syncedAt > Date.now()
      )
        continue;
      state.data = normalize(saved.data);
      state.syncedAt = saved.syncedAt;
    }
    if (
      cache.profile?.syncedAt === profileState.syncedAt &&
      cache.activity?.syncedAt === activityState.syncedAt
    ) {
      nextAccountRefresh =
        Math.min(profileState.syncedAt, activityState.syncedAt) +
        refreshInterval;
    }
  } catch {
    // A published snapshot is always available when storage is unavailable.
  }
}

function saveAccountCache() {
  try {
    localStorage.setItem(
      accountCacheKey,
      JSON.stringify({ profile: profileState, activity: activityState }),
    );
  } catch {
    // The current browser session continues to display the live data.
  }
}

async function requestAccountData(path) {
  const response = await fetch(`https://api.github.com/users/ripyanr${path}`, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      const reset = Number(response.headers.get("x-ratelimit-reset")) * 1000;
      nextAccountRefresh = Math.max(nextAccountRefresh, reset || 0);
    }
    throw new Error(`GitHub returned ${response.status}`);
  }
  return { data: await response.json(), headers: response.headers };
}

async function fetchPublicActivity() {
  const events = [];
  for (let page = 1; page <= 3; page++) {
    const { data, headers } = await requestAccountData(
      `/events/public?per_page=100&page=${page}`,
    );
    if (!Array.isArray(data)) throw new Error("Invalid GitHub events");
    events.push(...data);
    const pollSeconds = Number(headers.get("x-poll-interval"));
    if (pollSeconds > 0)
      nextAccountRefresh = Math.max(
        nextAccountRefresh,
        Date.now() + pollSeconds * 1000,
      );
    if (!headers.get("link")?.includes('rel="next"') && data.length < 100)
      break;
  }
  return normalizePublicEvents(events);
}

async function refreshPublishedCalendar() {
  if (location.protocol === "file:") return;
  const response = await fetch("data/github.json", {
    cache: "no-cache",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Contribution calendar unavailable");
  const snapshot = await response.json();
  const syncedAt = Date.parse(snapshot.fetchedAt);
  if (syncedAt > calendarFetchedAt && Array.isArray(snapshot.calendar?.days)) {
    calendarFetchedAt = syncedAt;
    calendarData = snapshot.calendar;
    return true;
  }
  return false;
}

async function refreshAccountData() {
  if (accountSyncing || Date.now() < nextAccountRefresh) return;
  accountSyncing = true;
  nextAccountRefresh = Date.now() + refreshInterval;
  updateAccountStatus();
  const [profileResult, activityResult, calendarResult] = await Promise.allSettled([
    requestAccountData("").then(({ data }) => normalizePublicProfile(data)),
    fetchPublicActivity(),
    refreshPublishedCalendar(),
  ]);
  const profileChanged =
    profileResult.status === "fulfilled" &&
    JSON.stringify(profileState.data) !== JSON.stringify(profileResult.value);
  const activityChanged =
    activityResult.status === "fulfilled" &&
    JSON.stringify(activityState.data) !== JSON.stringify(activityResult.value);
  const calendarChanged = calendarResult.status === "fulfilled" && calendarResult.value;
  for (const [state, result] of [
    [profileState, profileResult],
    [activityState, activityResult],
  ]) {
    state.failed = result.status === "rejected";
    if (!state.failed) {
      state.data = result.value;
      state.syncedAt = Date.now();
    }
  }
  saveAccountCache();
  accountSyncing = false;
  updateAccountViews(profileChanged, activityChanged, calendarChanged);
}

function dateLabel(value, withTime = false) {
  if (!value) return "—";
  return new Date(value).toLocaleString(
    "en",
    withTime
      ? { dateStyle: "medium", timeStyle: "short" }
      : { dateStyle: "medium", timeZone: "UTC" },
  );
}

function accountStatus(state) {
  if (accountSyncing) return "Syncing with GitHub…";
  if (state.failed)
    return state.syncedAt
      ? `GitHub unavailable · last synced ${dateLabel(state.syncedAt, true)}`
      : "GitHub unavailable";
  return state.syncedAt
    ? `GitHub · synced ${dateLabel(state.syncedAt, true)}`
    : "Awaiting GitHub data";
}

function updateAccountStatus() {
  const profileStatus = document.querySelector("#profile-sync-status");
  const activityStatus = document.querySelector("#activity-sync-status");
  if (profileStatus) profileStatus.textContent = accountStatus(profileState);
  if (activityStatus) activityStatus.textContent = accountStatus(activityState);
}

function bindProfile() {
  const profile = profileState.data;
  document
    .querySelectorAll("[data-profile-name]")
    .forEach((element) => (element.textContent = profile.name));
  document
    .querySelectorAll("[data-profile-location]")
    .forEach(
      (element) => (element.textContent = profile.location || "GitHub profile"),
    );
  document.querySelectorAll("[data-profile-avatar]").forEach((img) => {
    if (img.dataset.profileImage === profile.avatar_url) return;
    img.dataset.profileImage = profile.avatar_url;
    img.addEventListener(
      "error",
      () => {
        img.src = "assets/avatar.png";
      },
      { once: true },
    );
    img.src = profile.avatar_url;
  });
}

function updateHomeProfile() {
  const profile = profileState.data;
  const name = document.querySelector("#hero-name");
  if (!name) return;
  name.innerHTML = `${escapeHtml(profile.name)}<span class="accent">.</span>`;
  document.querySelector("#hero-description").textContent =
    profile.bio ||
    "I build web applications, SDKs, and developer tools with a focus on PHP, Laravel, and TypeScript.";
  for (const [id, value] of [
    ["name", profile.name],
    ["location", profile.location],
    ["company", profile.company],
  ]) {
    document.querySelector(`#code-profile-${id}`).textContent = value
      ? JSON.stringify(value)
      : "null";
  }
}

function githubStats(compact = false) {
  const profile = profileState.data;
  const stars = repositories.reduce(
    (total, repo) => total + (repo.stars || 0),
    0,
  );
  const stats = [
    ["box", "Public repositories", repositories.length],
    ["star", "Stars received", stars],
    ["user", "Followers", profile.followers],
    ["git", calendarData?.includesPrivate ? "Total contributions" : "Visible contributions", calendarData?.total],
  ];
  if (!compact)
    stats.push(
      ["user", "Following", profile.following],
      ["code", "Public gists", profile.public_gists],
    );
  return stats
    .map(
      ([symbol, label, value]) =>
        `<article class="github-stat"><span class="github-stat-label">${icon(symbol)} ${label}</span><strong>${Number.isFinite(value) ? new Intl.NumberFormat("en").format(value) : "—"}</strong></article>`,
    )
    .join("");
}

function renderGithubStats() {
  const homeStats = document.querySelector("#home-github-stats");
  const activityStats = document.querySelector("#activity-github-stats");
  if (homeStats) homeStats.innerHTML = githubStats(true);
  if (activityStats) activityStats.innerHTML = githubStats();
}

function contributionChart() {
  if (!calendarData?.days?.length)
    return '<p class="empty-state">Contribution calendar is currently unavailable.</p>';
  const days = calendarData.days;
  const firstDay = new Date(days[0][0] + "T00:00:00Z").getUTCDay();
  const weeks = Math.ceil((days.length + firstDay) / 7);
  const activeDays = days.filter(([, count]) => count > 0).length;
  const cells = Array.from(
    { length: firstDay },
    () => '<span class="contribution-cell blank"></span>',
  );
  const months = [];
  let previousMonth = "";
  for (const [index, [date, count, level]] of days.entries()) {
    const day = new Date(date + "T00:00:00Z");
    const month = day.toLocaleString("en", { month: "short", timeZone: "UTC" });
    const week = Math.floor((index + firstDay) / 7) + 1;
    if (month !== previousMonth) {
      if (months.length === 1 && week - months[0].week < 3) months.pop();
      if (!months.length || week - months.at(-1).week >= 3)
        months.push({ month, week });
      previousMonth = month;
    }
    const label = `${dateLabel(date + "T00:00:00Z")} · ${count} ${count === 1 ? "contribution" : "contributions"}`;
    const safeLevel =
      Number.isInteger(level) && level >= 0 && level <= 4 ? level : 0;
    cells.push(
      `<span class="contribution-cell level-${safeLevel}" title="${escapeHtml(label)}" aria-hidden="true"></span>`,
    );
  }
  const total = new Intl.NumberFormat("en").format(calendarData.total);
  const description = calendarData.includesPrivate
    ? "public and private contributions in the last year"
    : "contributions visible on GitHub in the last year";
  const accessibleDescription = calendarData.includesPrivate
    ? "public and private contributions"
    : "visible contributions";
  return `<div class="contribution-summary"><strong>${total}</strong><span>${description}</span><span class="contribution-active">${activeDays} active days</span></div>
    <div class="contribution-scroll" tabindex="0" role="region" aria-label="Yearly contribution calendar" style="--weeks:${weeks}">
      <div class="contribution-calendar" role="img" aria-label="${total} ${accessibleDescription}, ${activeDays} active days, ${dateLabel(days[0][0] + "T00:00:00Z")} through ${dateLabel(days.at(-1)[0] + "T00:00:00Z")}">
        <div class="calendar-months">${months.map(({ month, week }) => `<span style="grid-column:${week}">${month}</span>`).join("")}</div>
        <div class="calendar-days"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div>
        <div class="calendar-grid">${cells.join("")}</div>
      </div>
    </div>
    <div class="calendar-footer"><span>Calendar synced ${dateLabel(calendarFetchedAt, true)}</span><div class="calendar-legend"><span>Less</span>${[0, 1, 2, 3, 4].map((level) => `<i class="contribution-cell level-${level}"></i>`).join("")}<span>More</span></div></div>`;
}

function eventLabel(event) {
  const payload = event.payload;
  switch (event.type) {
    case "PushEvent":
      return ["git", "Pushed code", ""];
    case "WatchEvent":
      return ["star", "Starred repository", ""];
    case "ForkEvent":
      return ["git", "Forked repository", ""];
    case "CreateEvent":
      return [
        "box",
        payload.ref_type === "branch"
          ? "Created branch"
          : payload.ref_type === "tag"
            ? "Created tag"
            : "Created repository",
        "",
      ];
    case "PullRequestEvent":
      return [
        "git",
        payload.action === "closed"
          ? "Closed pull request"
          : payload.action === "reopened"
            ? "Reopened pull request"
            : "Opened pull request",
        payload.pull_request.number
          ? `/pull/${payload.pull_request.number}`
          : "",
      ];
    case "PullRequestReviewEvent":
      return [
        "git",
        "Reviewed pull request",
        payload.pull_request.number
          ? `/pull/${payload.pull_request.number}`
          : "",
      ];
    case "IssuesEvent":
      return [
        "link",
        payload.action === "closed"
          ? "Closed issue"
          : "Opened or updated issue",
        payload.issue.number ? `/issues/${payload.issue.number}` : "",
      ];
    case "IssueCommentEvent":
      return [
        "code",
        "Commented on issue or pull request",
        payload.issue.number ? `/issues/${payload.issue.number}` : "",
      ];
    case "ReleaseEvent":
      return ["box", "Published release", "/releases"];
    default:
      return ["clock", "Public GitHub activity", ""];
  }
}

function recentActivityMarkup() {
  // GitHub's public events endpoint covers at most the last 30 days.
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const events = activityState.data
    .filter((event) => Date.parse(event.created_at) >= cutoff)
    .slice(0, 12);
  if (!events.length)
    return '<p class="empty-state">No recent public events available.</p>';
  return `<ol class="github-event-list">${events
    .map((event) => {
      const [symbol, action, path] = eventLabel(event);
      const url = `https://github.com/${event.repo.name.split("/").map(encodeURIComponent).join("/")}${path}`;
      return `<li><span class="github-event-icon">${icon(symbol)}</span><div><strong>${action}</strong><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(event.repo.name)} ${icon("external")}</a></div><time datetime="${escapeHtml(event.created_at)}">${dateLabel(event.created_at)}</time></li>`;
    })
    .join("")}</ol>`;
}

function renderGithubActivity() {
  const previousCalendar = view.querySelector(".contribution-scroll");
  const previousScroll = previousCalendar?.scrollLeft;
  view.innerHTML = `${pageHeader("github.com/ripyanr", "GitHub activity", "Live public profile statistics, a yearly contribution calendar, and recent public activity from my GitHub account.")}
    <section class="github-stats activity-github-stats" id="activity-github-stats" aria-label="GitHub statistics">${githubStats()}</section>
    <p class="listing-count" id="profile-sync-status" aria-live="polite">${accountStatus(profileState)}</p>
    <section class="detail-card contribution-card"><div class="section-heading compact"><h2>Contribution calendar</h2><a class="text-link" href="${github}#js-contribution-activity-description" target="_blank" rel="noopener noreferrer">On GitHub ${icon("external")}</a></div>${contributionChart()}</section>
    <section class="detail-card public-activity-card"><div class="section-heading compact"><h2>Recent public activity</h2><a class="text-link" href="${github}" target="_blank" rel="noopener noreferrer">GitHub profile ${icon("external")}</a></div><p class="listing-count" id="activity-sync-status" aria-live="polite">${accountStatus(activityState)}</p><p class="activity-note">Public events from the last 30 days, as reported by GitHub.</p>${recentActivityMarkup()}</section>${footer()}`;
  view.querySelector(".page-header").classList.add("activity-page-header");
  const calendar = view.querySelector(".contribution-scroll");
  if (calendar)
    calendar.scrollLeft =
      previousScroll ?? calendar.scrollWidth - calendar.clientWidth;
}
