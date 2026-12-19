const github = "https://github.com/ripyanr";
const contactDetails = {
  email: "ripyanr.us@gmail.com",
  linkedin: "https://www.linkedin.com/in/ripyanr",
};
const websiteProjects = [
  {
    name: "Reducates",
    domain: "reducates.com",
    url: "https://reducates.com/",
    description:
      "An AI-powered research platform designed to support research workflows, data analysis, and insight generation.",
    category: "Research platform",
    mark: "R",
  },
  {
    name: "En-Collaborate",
    domain: "encollaborate.io",
    url: "https://encollaborate.io/",
    description:
      "An AI-powered collaboration platform for researchers, educators, and creative communities, supporting content and image generation.",
    category: "Collaboration & AI",
    mark: "E",
  },
];
const repositorySnapshot = [
  {
    name: "raccount-sso",
    title: "RAccount SSO",
    language: "TypeScript",
    year: 2026,
    kind: "SDK",
    description:
      "OAuth 2.0 client SDK for Node.js and TypeScript, with Next.js integration.",
    features: [
      "Authorization-code flow with PKCE and token introspection.",
      "Webhook verification and typed client errors.",
      "Ready-made Next.js App Router handlers.",
      "Runs on Node.js 20+, Bun, and Edge with zero runtime dependencies.",
    ],
    install: "pnpm add raccount-sso",
    tools: ["TypeScript", "Node.js", "Next.js", "OAuth 2.0"],
  },
  {
    name: "RAccount-Laravel-SSO",
    title: "Laravel SSO",
    language: "PHP",
    year: 2026,
    kind: "Laravel",
    description:
      "Single sign-on, token management, and signed webhooks for Laravel applications.",
    features: [
      "OAuth 2.0 authorization-code flow with PKCE for RAccount.",
      "Local user resolution and encrypted token storage.",
      "Signed webhooks, directory synchronization, and diagnostic commands.",
      "Designed for Laravel applications and Octane.",
    ],
    install: "composer require raccount/laravel-sso",
    tools: ["PHP", "Laravel", "OAuth 2.0", "Composer"],
  },
  {
    name: "notion-mcp-server",
    title: "Notion MCP Server",
    language: null,
    year: 2025,
    fork: true,
    kind: "AI tooling",
    description:
      "Model Context Protocol server for interacting with the Notion API through AI assistants.",
  },
  {
    name: "laravel-filament-image-generator-field",
    title: "Filament Image Generator",
    language: "PHP",
    year: 2025,
    fork: true,
    kind: "Laravel",
    description:
      "A Filament plugin for generating images with AI in Laravel applications.",
  },
  {
    name: "jitone-ai",
    title: "Jitone AI",
    language: "PHP",
    year: 2024,
    fork: true,
    kind: "Laravel",
    description:
      "AI-powered features and integrations for Filament form fields.",
  },
  {
    name: "layerhub-api",
    title: "Layerhub API",
    language: null,
    year: 2024,
    fork: true,
    kind: "API",
    description: "API for the Layerhub React design editor.",
  },
  {
    name: "react-svg-map",
    title: "React SVG Map",
    language: "JavaScript",
    year: 2023,
    fork: true,
    kind: "React",
    description:
      "React components for displaying and interacting with SVG maps.",
  },
  {
    name: "canvas-api-php-library",
    title: "Canvas API PHP Library",
    language: "PHP",
    year: 2022,
    kind: "Library",
    upstream:
      "https://bitbucket.org/uncg-its/canvas-api-php-library/src/master",
    description:
      "A repository of the PHP library for interacting with the Canvas REST API, with the original upstream credited in its README.",
  },
  {
    name: "laravel-timezone",
    title: "Laravel Timezone",
    language: "PHP",
    year: 2021,
    fork: true,
    kind: "Laravel",
    stars: 1,
    description: "User timezone support for Laravel applications.",
  },
  {
    name: "laravel-tags",
    title: "Laravel Tags",
    language: null,
    year: 2021,
    fork: true,
    kind: "Laravel",
    description: "Tagging and taggable behavior for Laravel models.",
  },
  {
    name: "wmenu-builder",
    title: "WMenu Builder",
    language: null,
    year: 2021,
    fork: true,
    kind: "Laravel",
    description: "An older drag-and-drop dynamic menu generator for Laravel.",
  },
  {
    name: "laravel-jitsi",
    title: "Laravel Jitsi",
    language: "PHP",
    year: 2021,
    fork: true,
    kind: "Laravel",
    description:
      "A package for embedding Jitsi Meet rooms using the IFrame API.",
  },
  {
    name: "sendportal-core",
    title: "SendPortal Core",
    language: null,
    year: 2020,
    fork: true,
    kind: "Email",
    description:
      "Core functionality for the SendPortal email marketing platform.",
  },
  {
    name: "sendportal",
    title: "SendPortal",
    language: null,
    year: 2020,
    fork: true,
    kind: "Email",
    description:
      "Open-source, self-hosted email marketing and newsletter management.",
  },
  {
    name: "Hanoi-Tower",
    title: "Hanoi Tower",
    language: "Pascal",
    year: 2020,
    kind: "Desktop",
    description: "A classic Tower of Hanoi puzzle game built in Pascal.",
    features: [
      "Desktop puzzle game.",
      "Repository includes a screenshot of the application.",
    ],
    tools: ["Pascal"],
  },
  {
    name: "idict",
    title: "IDICT",
    language: "Pascal",
    year: 2020,
    kind: "Desktop",
    description:
      "An informatics dictionary desktop project from my Pascal repositories.",
    features: [
      "Dictionary application focused on informatics terminology.",
      "Repository includes screenshots of the desktop interface.",
    ],
    tools: ["Pascal"],
  },
  {
    name: "APAAWTDP",
    title: "Advertising Administration",
    language: "Pascal",
    year: 2020,
    kind: "Desktop",
    description:
      "A final-assignment application for advertising administration at Duta Priangan Tasikmalaya, built in Delphi.",
    features: [
      "Developed for the Information Technique profession program final assignment.",
      "The repository documents assignments from 2012 and 2013.",
    ],
    tools: ["Delphi", "Pascal", "Windows"],
  },
];
let repositories = repositorySnapshot;
const repositoryMetadata = new Map(
  repositorySnapshot.map((repo) => [repo.name.toLowerCase(), repo]),
);
const featuredNames = ["raccount-sso", "RAccount-Laravel-SSO", "idict"];
const repositoryCacheKey = "ripyanr-public-repositories-v1";
const refreshInterval = 10 * 60 * 1000;
let lastRepositorySync = 0;
let nextRepositoryRefresh = 0;
let repositorySource = "snapshot";
let repositorySyncing = false;
let repositorySyncFailed = false;
const files = {
  home: {
    name: "README.md",
    icon: "md",
    label: "M↓",
    type: "Markdown",
    detail: "Portfolio overview",
  },
  about: {
    name: "about.json",
    icon: "json",
    label: "{ }",
    type: "JSON",
    detail: "About me",
  },
  projects: {
    name: "projects.ts",
    icon: "ts",
    label: "TS",
    type: "TypeScript",
    detail: "Public repositories",
  },
  activity: {
    name: "activity.log",
    icon: "sh",
    label: "↳",
    type: "GitHub activity",
    detail: "GitHub statistics & contributions",
  },
  skills: {
    name: "skills.css",
    icon: "css",
    label: "#",
    type: "CSS",
    detail: "Technology stack",
  },
  contact: {
    name: "contact.sh",
    icon: "sh",
    label: ">_",
    type: "Shell",
    detail: "Contact & social links",
  },
};
const workspace = document.querySelector(".workspace");
const view = document.querySelector("#view");
const editor = document.querySelector("#content");
const tabs = document.querySelector("#tabs");
const homeMarkup = view.innerHTML;
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const routeFor = (repo) => `project/${repo.name}`;
const repoUrl = (repo) => `${github}/${repo.name}`;
const external = (url, label, className = "button secondary") =>
  `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon("external")}</a>`;
const footer = () =>
  `<footer class="content-footer"><span>© ${new Date().getFullYear()} <span data-profile-name>${escapeHtml(profileState.data.name)}</span></span><a href="#contact">Let’s connect ${icon("external")}</a></footer>`;
const pageHeader = (comment, title, description) =>
  `<header class="page-header"><p class="code-comment"><span>//</span> ${comment}</p><h1>${title}<span class="accent">.</span></h1><p class="page-description">${description}</p></header>`;

function isRepositoryName(name) {
  return (
    typeof name === "string" &&
    /^[a-zA-Z0-9_.-]+$/.test(name) &&
    name !== "." &&
    name !== ".."
  );
}

function normalizeRepositories(items) {
  if (!Array.isArray(items)) throw new Error("Invalid GitHub repository list");

  const publicRepos = new Map();
  for (const item of items) {
    if (
      item?.private !== false ||
      item.owner?.login?.toLowerCase() !== "ripyanr"
    )
      continue;
    if (
      !isRepositoryName(item.name) ||
      !Number.isFinite(Date.parse(item.updated_at))
    ) {
      throw new Error("Invalid GitHub repository metadata");
    }
    const details = repositoryMetadata.get(item.name.toLowerCase());
    const description =
      typeof item.description === "string" ? item.description.trim() : "";
    publicRepos.set(item.name.toLowerCase(), {
      ...details,
      name: item.name,
      title: details?.title || item.name,
      description:
        description || details?.description || "Public repository on GitHub.",
      language: typeof item.language === "string" ? item.language : null,
      year: new Date(item.updated_at).getUTCFullYear(),
      updatedAt: item.updated_at,
      kind: details?.kind || "Repository",
      fork: item.fork === true,
      stars:
        Number.isInteger(item.stargazers_count) && item.stargazers_count >= 0
          ? item.stargazers_count
          : 0,
    });
  }

  return [...publicRepos.values()].sort(
    (a, b) =>
      Date.parse(b.updatedAt) - Date.parse(a.updatedAt) ||
      a.name.localeCompare(b.name),
  );
}

async function fetchRepositories() {
  const items = [];
  let page = 1;
  let hasNextPage;
  do {
    const response = await fetch(
      `https://api.github.com/users/ripyanr/repos?type=owner&sort=full_name&direction=asc&per_page=100&page=${page}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(10000),
      },
    );
    if (!response.ok) {
      const reset = Number(response.headers.get("x-ratelimit-reset")) * 1000;
      if (response.status === 403 || response.status === 429) {
        nextRepositoryRefresh = Math.max(nextRepositoryRefresh, reset || 0);
      }
      throw new Error(`GitHub returned ${response.status}`);
    }
    const results = await response.json();
    if (!Array.isArray(results)) throw new Error("Invalid GitHub response");
    items.push(...results);
    hasNextPage =
      response.headers.get("link")?.includes('rel="next"') ||
      results.length === 100;
    page += 1;
  } while (hasNextPage);

  return items;
}

function restoreRepositoryCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(repositoryCacheKey));
    if (
      !cache ||
      !Number.isFinite(cache.syncedAt) ||
      cache.syncedAt > Date.now()
    )
      return;
    repositories = normalizeRepositories(cache.items);
    lastRepositorySync = cache.syncedAt;
    nextRepositoryRefresh = lastRepositorySync + refreshInterval;
    repositorySource = "cache";
  } catch {
    // The bundled snapshot remains available when storage is disabled or invalid.
  }
}

function saveRepositoryCache(items) {
  try {
    const publicItems = items
      .filter(
        (item) =>
          item.private === false &&
          item.owner?.login?.toLowerCase() === "ripyanr",
      )
      .map(
        ({
          name,
          owner,
          private: isPrivate,
          description,
          language,
          updated_at,
          fork,
          stargazers_count,
        }) => ({
          name,
          owner: { login: owner.login },
          private: isPrivate,
          description,
          language,
          updated_at,
          fork,
          stargazers_count,
        }),
      );
    localStorage.setItem(
      repositoryCacheKey,
      JSON.stringify({ syncedAt: lastRepositorySync, items: publicItems }),
    );
  } catch {
    // Live data remains usable without storage.
  }
}

function repositorySyncLabel() {
  if (repositorySyncing) return "Syncing with GitHub…";
  if (repositorySyncFailed)
    return repositorySource === "snapshot"
      ? "GitHub unavailable · saved snapshot"
      : "GitHub unavailable · last synced data";
  if (repositorySource === "snapshot") return "Saved GitHub snapshot";
  const time = new Date(lastRepositorySync).toLocaleString("en", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  return `GitHub · synced ${time}`;
}

async function refreshRepositories() {
  if (repositorySyncing || Date.now() < nextRepositoryRefresh) return;
  repositorySyncing = true;
  nextRepositoryRefresh = Date.now() + refreshInterval;
  updateRepositoryViews(false);
  let changed = false;
  try {
    const items = await fetchRepositories();
    repositories = normalizeRepositories(items);
    lastRepositorySync = Date.now();
    repositorySource = "live";
    repositorySyncFailed = false;
    saveRepositoryCache(items);
    changed = true;
  } catch {
    repositorySyncFailed = true;
  } finally {
    repositorySyncing = false;
    updateRepositoryViews(changed);
  }
}

function repoStyle(repo) {
  if (repo.language === "TypeScript") return ["ts", "TS", "ts-dot"];
  if (repo.language === "PHP") return ["php", "php", "php-dot"];
  if (repo.language === "Pascal") return ["pascal", "P", "pascal-dot"];
  if (repo.language === "JavaScript") return ["generic", "JS", "js-dot"];
  return ["generic", icon("box"), ""];
}
function projectCard(repo) {
  const [style, mark, dot] = repoStyle(repo);
  return `<article class="project-card">
    <div class="project-card-top"><span class="project-icon ${style}">${mark}</span><span class="project-year">${repo.fork ? "Fork · " : ""}${repo.year}</span><a class="project-out" href="${repoUrl(repo)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(repo.title)} on GitHub">${icon("external")}</a></div>
    <h3><a href="#${routeFor(repo)}">${escapeHtml(repo.title)}</a></h3><p>${escapeHtml(repo.description)}</p>
    <div class="project-meta"><span>${repo.language ? `<i class="language-dot ${dot}"></i> ${escapeHtml(repo.language)}` : repo.kind}</span><span>${repo.stars ? `${icon("star")} ${repo.stars}` : repo.fork ? "Fork" : repo.kind}</span></div>
  </article>`;
}

function renderFeaturedProjects() {
  const featured = featuredNames
    .map((name) =>
      repositories.find(
        (repo) => repo.name.toLowerCase() === name.toLowerCase(),
      ),
    )
    .filter(Boolean);
  const remaining = repositories.filter((repo) => !featured.includes(repo));
  const selected = [
    ...featured,
    ...remaining.filter((repo) => !repo.fork),
    ...remaining.filter((repo) => repo.fork),
  ].slice(0, 3);
  document.querySelector("#featured-projects").innerHTML = selected.length
    ? selected.map(projectCard).join("")
    : '<p class="empty-state">No public repositories available.</p>';
}

function websiteProjectCards() {
  return websiteProjects
    .map(
      (project) => `<article class="project-card website-project-card">
    <div class="website-card-header"><span class="website-mark">${project.mark}</span><div><h3>${project.name}</h3><span class="website-domain">${project.domain}</span></div><span class="website-category">${project.category}</span></div>
    <p>${project.description}</p>
    <div class="website-card-footer"><span>${icon("code")} Built &amp; maintained</span><a class="text-link" href="${project.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${project.name} website">Visit website ${icon("external")}</a></div>
  </article>`,
    )
    .join("");
}

function updateRepositoryChrome() {
  document.querySelector("#repository-count").textContent = repositories.length;
  document.querySelector("#status-repo-count").textContent =
    `${repositories.length} public repositories`;
  document.querySelector("#repo-tree").innerHTML = repositories
    .map((repo) => {
      const [style, mark] = repoStyle(repo);
      return `<a href="#${routeFor(repo)}" class="tree-link repo-tree-link" data-route="${routeFor(repo)}" title="${escapeHtml(repo.name)}"><span class="repo-file ${style}">${mark}</span><span class="repo-name">${escapeHtml(repo.name)}</span></a>`;
    })
    .join("");
  updateActiveLinks(currentRoute);
}

let updateProjectListing = null;
function renderProjects() {
  view.innerHTML = `${pageHeader("projects.ts", "Projects", "Websites I’ve built and maintain, along with public repositories, developer tools, and open-source projects from my GitHub workspace.")}
    <section class="website-project-section" aria-labelledby="web-projects-title"><div class="section-heading"><h2 id="web-projects-title">Web projects</h2></div><div class="website-project-grid">${websiteProjectCards()}</div></section>
    <section aria-labelledby="public-repos-title"><div class="section-heading"><h2 id="public-repos-title">Public GitHub repositories</h2></div>
    <div class="listing-tools"><div class="filter-group" aria-label="Filter repositories">
      <button class="filter-button selected" data-filter="all" aria-pressed="true">All</button><button class="filter-button" data-filter="source" aria-pressed="false">Source</button><button class="filter-button" data-filter="fork" aria-pressed="false">Forks</button>
    </div><label class="repo-search">${icon("search")}<input id="repo-search" type="search" placeholder="Find repository..." aria-label="Find repository"></label></div>
    <p class="listing-count" id="listing-count" aria-live="polite"></p><div class="project-grid repository-grid" id="repository-grid"></div></section>${footer()}`;
  let filter = "all";
  const input = document.querySelector("#repo-search");
  const grid = document.querySelector("#repository-grid");
  function update(renderCards = true) {
    const query = input.value.trim().toLowerCase();
    const matching = repositories.filter(
      (repo) =>
        (filter === "all" || (filter === "fork" ? repo.fork : !repo.fork)) &&
        `${repo.name} ${repo.title} ${repo.language || ""} ${repo.description}`
          .toLowerCase()
          .includes(query),
    );
    const forks = repositories.filter((repo) => repo.fork).length;
    const counts = {
      all: ["All", repositories.length],
      source: ["Source", repositories.length - forks],
      fork: ["Forks", forks],
    };
    for (const button of view.querySelectorAll("[data-filter]")) {
      const [label, count] = counts[button.dataset.filter];
      button.textContent = `${label} · ${count}`;
    }
    document.querySelector("#listing-count").textContent =
      `${matching.length} of ${repositories.length} repositories · ${repositorySyncLabel()}`;
    if (!renderCards) return;
    grid.innerHTML = matching.length
      ? matching.map(projectCard).join("")
      : `<p class="empty-state">${repositories.length ? "No repositories match your search." : "No public repositories available."}</p>`;
  }
  view.querySelectorAll("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      view.querySelectorAll("[data-filter]").forEach((item) => {
        item.classList.toggle("selected", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      update();
    }),
  );
  input.addEventListener("input", update);
  updateProjectListing = update;
  update();
}
function renderAbout() {
  const profile = profileState.data;
  const location = profile.location ? ` based in ${profile.location}` : "";
  const description =
    profile.bio ||
    `I’m ${profile.name}, a software developer${location}. My public work covers web integrations, authentication SDKs, and desktop applications.`;
  const infoRow = (label, value) =>
    `<div class="info-row"><span>${label}</span><span>${escapeHtml(value === "" || value == null ? "—" : value)}</span></div>`;
  view.innerHTML = `${pageHeader("about.json", "About me", escapeHtml(description))}
    <div class="about-grid"><article class="detail-card"><h2>My work</h2><p>I work with PHP, Laravel, and TypeScript. My recent public repositories focus on identity integration through RAccount, with SDKs for Laravel and JavaScript environments.</p><p>I build and maintain ${websiteProjects.map((project) => `<a class="inline-project-link" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.name}</a>`).join(" and ")}, alongside work in desktop applications and open-source libraries. I enjoy exploring tools that bring software systems together.</p><a class="text-link" href="#projects">Explore my projects ${icon("arrow")}</a></article>
    <article class="detail-card"><div class="profile-identity"><img src="assets/avatar.png" data-profile-avatar alt="${escapeHtml(profile.name)}'s GitHub avatar"><div><h2 data-profile-name>${escapeHtml(profile.name)}</h2><span>@${profile.login}</span></div></div>${infoRow("Location", profile.location)}${infoRow("Company", profile.company)}${infoRow("GitHub since", profile.created_at ? new Date(profile.created_at).getUTCFullYear() : "")}<div class="info-row"><span>Public repositories</span><span id="about-repo-count">${repositories.length}</span></div>${infoRow("Followers", profile.followers ?? "—")}${infoRow("Following", profile.following ?? "—")}${profile.blog ? `<div class="info-row"><span>Website</span><a href="${escapeHtml(profile.blog)}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(profile.blog).hostname)} ↗</a></div>` : ""}<div class="info-row"><span>GitHub</span><a href="${github}" target="_blank" rel="noopener noreferrer">@ripyanr ↗</a></div><div class="info-row"><span>LinkedIn</span><a href="${contactDetails.linkedin}" target="_blank" rel="noopener noreferrer">/in/ripyanr ↗</a></div><div class="info-row"><span>Email</span><a href="mailto:${contactDetails.email}">${contactDetails.email}</a></div><p class="profile-sync-note" id="profile-sync-status" aria-live="polite">${accountStatus(profileState)}</p></article></div>
    <section class="detail-card"><h2>What I’m exploring</h2><p>Application architecture, authentication flows, API integrations, and developer tooling. My public repository history spans TypeScript and PHP interfaces alongside earlier Pascal work.</p><div class="page-actions"><a class="button primary" href="#skills">View my toolkit ${icon("arrow")}</a><a class="button secondary" href="#activity">GitHub activity ${icon("arrow")}</a><a class="button secondary" href="#contact">Connect ${icon("external")}</a></div></section>${footer()}`;
}
function renderSkills() {
  const skills = [
    {
      icon: "php",
      mark: "php",
      title: "Backend development",
      body: "Laravel application integrations, PHP libraries and reusable server-side SDKs.",
      tags: ["PHP", "Laravel", "Composer"],
    },
    {
      icon: "ts",
      mark: "TS",
      title: "JavaScript & TypeScript",
      body: "Typed SDKs for JavaScript runtimes and modern Next.js integration.",
      tags: ["TypeScript", "JavaScript", "Node.js", "Next.js"],
    },
    {
      icon: "generic",
      mark: icon("link"),
      title: "Authentication & APIs",
      body: "OAuth 2.0, PKCE, token lifecycles, signed webhooks, and REST API integrations documented in my public SDKs.",
      tags: ["OAuth 2.0", "REST APIs", "Webhooks"],
    },
    {
      icon: "pascal",
      mark: "P",
      title: "Desktop & fundamentals",
      body: "Early desktop applications and problem-solving projects using Pascal and Delphi.",
      tags: ["Pascal", "Delphi", "Git"],
    },
  ];
  view.innerHTML = `${pageHeader("skills.css", "Technical toolkit", "Technologies and development areas represented in my public GitHub repositories.")}<div class="skill-grid">${skills.map((skill) => `<article class="detail-card skill-card"><div class="skill-title"><span class="project-icon ${skill.icon}">${skill.mark}</span><h2>${skill.title}</h2></div><p>${skill.body}</p><div class="toolkit">${skill.tags.map((tag) => `<span>${tag}</span>`).join("")}</div></article>`).join("")}</div><a class="button primary" href="#projects">See the projects ${icon("arrow")}</a>${footer()}`;
}
function renderContact() {
  const profile = profileState.data;
  const affiliation = profile.company
    ? `I’m affiliated with ${profile.company}.`
    : "";
  const channels = [
    {
      icon: "mail",
      label: "Email",
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`,
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/ripyanr",
      href: contactDetails.linkedin,
    },
    {
      icon: "github",
      label: "GitHub",
      value: `github.com/${profile.login}`,
      href: github,
    },
  ];
  if (profile.twitter_username)
    channels.push({
      icon: "x",
      label: "X / Twitter",
      value: `@${profile.twitter_username}`,
      href: `https://x.com/${profile.twitter_username}`,
    });
  view.innerHTML = `${pageHeader("contact.sh", "Let’s connect", "Interested in my work, a potential collaboration, or building something together? Reach me directly by email or through my professional profiles.")}
    <div class="contact-links">${channels.map((channel) => `<a class="contact-card${channel.icon === "mail" ? " email-contact" : ""}" href="${channel.href}" ${channel.icon === "mail" ? "" : 'target="_blank" rel="noopener noreferrer"'}>${icon(channel.icon)}<div><strong>${channel.label}</strong><span>${channel.value}</span></div>${icon(channel.icon === "mail" ? "arrow" : "external")}</a>`).join("")}</div>
    <article class="detail-card"><h2>${profile.location ? `Based in ${escapeHtml(profile.location)}` : "Find me online"}</h2><p>${escapeHtml(affiliation)} Reach out about a potential project, technical collaboration, or professional opportunity.</p><div class="page-actions"><a class="button primary" href="mailto:${contactDetails.email}">${icon("mail")} Send an email ${icon("arrow")}</a><a class="button secondary" href="${contactDetails.linkedin}" target="_blank" rel="noopener noreferrer">${icon("linkedin")} Connect on LinkedIn ${icon("external")}</a></div></article>${footer()}`;
}
function renderProject(repo) {
  const [style, mark] = repoStyle(repo);
  const featureMarkup = repo.features
    ? `<h2>Highlights</h2><ul>${repo.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>`
    : `<h2>Repository overview</h2><p>${escapeHtml(repo.description)}</p><p>See the repository on GitHub for its documentation and source code.${repo.fork ? " This repository is a fork of an upstream open-source project." : ""}</p>`;
  view.innerHTML = `<a class="back-link" href="#projects">${icon("arrow")} All repositories</a><header class="page-header"><div class="project-detail-intro"><span class="project-icon ${style}">${mark}</span><p class="code-comment"><span>//</span> repositories/${escapeHtml(repo.name)}</p></div><h1>${escapeHtml(repo.title)}<span class="accent">.</span></h1><p class="page-description">${escapeHtml(repo.description)}</p><div class="page-actions">${external(repoUrl(repo), `${icon("github")} View source`, "button primary")}${repo.upstream ? external(repo.upstream, "Original upstream") : ""}</div></header>
    <div class="project-detail-grid"><article class="detail-card">${featureMarkup}${repo.install ? `<h2 style="margin-top:24px">Installation</h2><pre><code>${escapeHtml(repo.install)}</code></pre>` : ""}</article><aside class="detail-card"><h2>Repository details</h2><div class="info-row"><span>Language</span><span>${escapeHtml(repo.language || "—")}</span></div><div class="info-row"><span>Category</span><span>${repo.kind}</span></div><div class="info-row"><span>Last updated</span><span>${repo.updatedAt ? new Date(repo.updatedAt).toLocaleDateString("en", { dateStyle: "medium", timeZone: "UTC" }) : repo.year}</span></div><div class="info-row"><span>Stars</span><span>${repo.stars || 0}</span></div><div class="info-row"><span>Type</span><span>${repo.fork ? "Fork" : "Public source"}</span></div>${repo.tools ? `<div class="toolkit">${repo.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>` : ""}</aside></div>${footer()}`;
}
let currentRoute = "";
function parseRoute() {
  let hash = window.location.hash.slice(1);
  try {
    hash = decodeURIComponent(hash);
  } catch {
    return "home";
  }
  if (Object.hasOwn(files, hash)) return hash;
  if (hash.startsWith("project/") && isRepositoryName(hash.slice(8))) {
    const repo = repositories.find(
      (repo) => routeFor(repo).toLowerCase() === hash.toLowerCase(),
    );
    return repo ? routeFor(repo) : hash;
  }
  return "home";
}
function renderMissingProject() {
  const loading =
    repositorySyncing || (!lastRepositorySync && !repositorySyncFailed);
  const description = loading
    ? "Checking the latest public repositories on GitHub."
    : "This repository is unavailable in the current public GitHub list.";
  view.innerHTML = `<a class="back-link" href="#projects">${icon("arrow")} All repositories</a>${pageHeader("GitHub repository", loading ? "Loading repository" : "Repository unavailable", description)}${footer()}`;
}
function renderTabs(route, repo) {
  const openFiles = ["home", "projects", "about", "activity"];
  if (!openFiles.includes(route)) openFiles.push(route);
  const markup = openFiles
    .map((key) => {
      const [style, mark] = repo ? repoStyle(repo) : ["generic", icon("box")];
      const file = files[key] || {
        name: key.slice(8),
        icon: style,
        label: mark,
      };
      const active = key === route;
      return `<a class="tab${active ? " active" : ""}" href="#${key}" data-route="${key}" ${active ? 'aria-current="page"' : ""}><span class="file-icon ${file.icon}">${file.label}</span>${escapeHtml(file.name)}${active ? '<span class="tab-dot"></span>' : ""}</a>`;
    })
    .join("");
  tabs.innerHTML = `${markup}<span class="tabs-spacer"></span><span class="preview-label"><span></span> Preview</span>`;
  const activeTab = tabs.querySelector(".active");
  if (
    activeTab &&
    activeTab.offsetLeft + activeTab.offsetWidth > tabs.clientWidth
  )
    tabs.scrollLeft = activeTab.offsetLeft;
}
function updateActiveLinks(route) {
  document.querySelectorAll(".tree-link, .activity a").forEach((link) => {
    const active =
      link.dataset.route === route ||
      (link.closest(".activity") &&
        route.startsWith("project/") &&
        link.dataset.route === "projects");
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
function renderRoute(refresh = false) {
  if (window.location.hash === "#content" && !refresh) return;
  const route =
    window.location.hash === "#content" ? currentRoute : parseRoute();
  if (route === currentRoute && !refresh) return;
  currentRoute = route;
  const repo = repositories.find((item) => routeFor(item) === route);
  const file = files[route] || {
    name: route.slice(8),
    type: repo?.language || "Repository",
  };
  if (route === "home") {
    view.innerHTML = homeMarkup;
    document.querySelector("#home-year").textContent = new Date().getFullYear();
    renderFeaturedProjects();
    document.querySelector("#home-website-projects").innerHTML =
      websiteProjectCards();
    updateHomeProfile();
    renderGithubStats();
  } else if (route === "projects") renderProjects();
  else if (route === "about") renderAbout();
  else if (route === "activity") renderGithubActivity();
  else if (route === "skills") renderSkills();
  else if (route === "contact") renderContact();
  else if (repo) renderProject(repo);
  else renderMissingProject();
  renderTabs(route, repo);
  document.querySelector("#breadcrumb").innerHTML =
    `<span>workspace</span>${icon("chevron")}${route.startsWith("project/") ? `<span>repositories</span>${icon("chevron")}` : ""}<span class="breadcrumb-current">${escapeHtml(file.name)}</span>`;
  document.querySelector("#status-language").textContent = file.type;
  updateActiveLinks(route);
  bindProfile();
  updatePageTitle();
  if (!refresh) {
    editor.scrollTop = 0;
    if (window.matchMedia("(max-width: 640px)").matches) window.scrollTo(0, 0);
    closeMobileExplorer();
  }
}
function updatePageTitle() {
  const repo = repositories.find((item) => routeFor(item) === currentRoute);
  const name = profileState.data.name;
  document.title =
    currentRoute === "home"
      ? `${name} — Developer Portfolio`
      : `${repo?.title || files[currentRoute]?.detail || currentRoute.slice(8)} — ${name}`;
}
function navigate(route) {
  if (currentRoute === route) {
    closeMobileExplorer();
    return;
  }
  window.location.hash = route;
}

// Explorer panel and folders.
const explorerToggle = document.querySelector("#explorer-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const narrowLayout = window.matchMedia("(max-width: 900px)");
function syncExplorer() {
  const visible = narrowLayout.matches
    ? workspace.classList.contains("mobile-explorer-open")
    : !workspace.classList.contains("explorer-collapsed");
  explorerToggle.classList.toggle("active", visible);
  explorerToggle.setAttribute("aria-expanded", String(visible));
  mobileMenu.setAttribute("aria-expanded", String(visible));
}
function closeMobileExplorer() {
  workspace.classList.remove("mobile-explorer-open");
  syncExplorer();
}
function toggleExplorer() {
  if (narrowLayout.matches) {
    workspace.classList.remove("explorer-collapsed");
    workspace.classList.toggle("mobile-explorer-open");
  } else workspace.classList.toggle("explorer-collapsed");
  syncExplorer();
}
explorerToggle.addEventListener("click", toggleExplorer);
mobileMenu.addEventListener("click", toggleExplorer);
document.querySelector("#explorer").addEventListener("click", (event) => {
  if (narrowLayout.matches && event.target.closest("a[data-route]"))
    closeMobileExplorer();
});
editor.addEventListener("click", () => {
  if (
    narrowLayout.matches &&
    workspace.classList.contains("mobile-explorer-open")
  )
    closeMobileExplorer();
});
narrowLayout.addEventListener("change", () => {
  closeMobileExplorer();
  workspace.classList.remove("explorer-collapsed");
  syncExplorer();
});
for (const id of ["tree-toggle", "repo-toggle"]) {
  const button = document.querySelector(`#${id}`);
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    document.querySelector(`#${button.getAttribute("aria-controls")}`).hidden =
      expanded;
  });
}

// Theme preference.
const themeButton = document.querySelector("#theme-toggle");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.innerHTML = icon(theme === "dark" ? "moon" : "sun");
  themeButton.setAttribute(
    "aria-label",
    `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
  );
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#171b22" : "#edf0ed";
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    /* Storage can be disabled. */
  }
}
function toggleTheme() {
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  );
}
try {
  if (localStorage.getItem("portfolio-theme") === "light") setTheme("light");
} catch {
  /* Use the default theme. */
}
themeButton.addEventListener("click", toggleTheme);

// Search palette and keyboard navigation.
const searchDialog = document.querySelector("#search-dialog");
const searchInput = document.querySelector("#search-input");
const resultsContainer = document.querySelector("#search-results");
const searchableFiles = [
  ...Object.entries(files).map(([route, file]) => ({
    route,
    name: file.name,
    detail: file.detail,
    mark: `<span class="file-icon ${file.icon}">${file.label}</span>`,
  })),
];
let searchResults = [];
let selectedResult = 0;
let searchTrigger = null;
function updateSearch() {
  const search = searchInput.value.toLowerCase().trim();
  const searchableItems = [
    ...searchableFiles,
    ...websiteProjects.map((project) => ({
      route: "projects",
      name: project.name,
      detail: project.domain,
      mark: icon("link"),
    })),
    {
      route: "contact",
      name: "LinkedIn",
      detail: "Professional profile",
      mark: icon("linkedin"),
    },
    {
      route: "contact",
      name: contactDetails.email,
      detail: "Email contact",
      mark: icon("mail"),
    },
    ...repositories.map((repo) => ({
      route: routeFor(repo),
      name: repo.name,
      detail: repo.title,
      mark: icon("box"),
    })),
  ];
  searchResults = searchableItems.filter((item) =>
    `${item.name} ${item.detail}`.toLowerCase().includes(search),
  );
  selectedResult = 0;
  renderSearchResults();
}
function renderSearchResults() {
  resultsContainer.innerHTML = searchResults.length
    ? searchResults
        .map(
          (item, index) =>
            `<button class="search-item${selectedResult === index ? " selected" : ""}" data-index="${index}">${item.mark}<span>${escapeHtml(item.name)}</span><small>${escapeHtml(item.detail)}</small></button>`,
        )
        .join("")
    : '<p class="empty-state">No matching files or repositories.</p>';
}
function openSearch() {
  if (searchDialog.open) return;
  searchTrigger = document.activeElement;
  searchInput.value = "";
  updateSearch();
  searchDialog.showModal();
  searchInput.focus();
}
function selectSearchResult(index) {
  if (!searchResults[index]) return;
  searchDialog.close();
  navigate(searchResults[index].route);
}
for (const id of ["open-search", "rail-search"])
  document.querySelector(`#${id}`).addEventListener("click", openSearch);
document
  .querySelector("#search-close")
  .addEventListener("click", () => searchDialog.close());
searchDialog.addEventListener("close", () => searchTrigger?.focus());
searchDialog.addEventListener("click", (event) => {
  if (event.target === searchDialog) searchDialog.close();
});
searchInput.addEventListener("input", updateSearch);
resultsContainer.addEventListener("click", (event) => {
  const result = event.target.closest("[data-index]");
  if (result) selectSearchResult(Number(result.dataset.index));
});
searchDialog.addEventListener("keydown", (event) => {
  if (!searchResults.length) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    selectedResult =
      (selectedResult +
        (event.key === "ArrowDown" ? 1 : -1) +
        searchResults.length) %
      searchResults.length;
    renderSearchResults();
    resultsContainer
      .querySelector(".selected")
      .scrollIntoView({ block: "nearest" });
    searchInput.focus();
  } else if (event.key === "Enter" && event.target === searchInput) {
    event.preventDefault();
    selectSearchResult(selectedResult);
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape" && !searchDialog.open) closeMobileExplorer();
});

// A local, limited-purpose portfolio terminal.
const terminal = document.querySelector("#terminal");
const terminalOutput = document.querySelector("#terminal-output");
const terminalBody = document.querySelector("#terminal-body");
const commandInput = document.querySelector("#command-input");
const railTerminal = document.querySelector("#rail-terminal");
let commandHistory = [];
let historyIndex = 0;
function toggleTerminal(force) {
  const visible = typeof force === "boolean" ? force : terminal.hidden;
  terminal.hidden = !visible;
  railTerminal.setAttribute("aria-expanded", String(visible));
  if (visible) commandInput.focus();
}
function printTerminal(text, color) {
  const line = document.createElement("p");
  line.textContent = text;
  if (color) line.style.color = color;
  terminalOutput.append(line);
}
function runCommand(raw) {
  const command = raw.trim();
  if (!command) return;
  commandHistory.push(command);
  historyIndex = commandHistory.length;
  printTerminal(`ripyanr@portfolio:~$ ${command}`, "var(--text)");
  switch (command.toLowerCase()) {
    case "help":
      printTerminal(
        "help     Show available commands\nwhoami   Display profile\nprojects Open public repositories\nactivity Open GitHub activity\nabout    Open about.json\nskills   Open skills.css\ncontact  Open contact.sh\nhome     Open README.md\nls       List workspace files\ntheme    Toggle color theme\nclear    Clear the terminal",
      );
      break;
    case "whoami":
      printTerminal(
        [
          `${profileState.data.name} (@${profileState.data.login}) — Software Developer`,
          profileState.data.location,
          profileState.data.company,
        ]
          .filter(Boolean)
          .join(" · "),
      );
      break;
    case "projects":
    case "activity":
    case "about":
    case "skills":
    case "contact":
    case "home":
      navigate(command.toLowerCase());
      printTerminal(
        `Opening ${files[command.toLowerCase()].name}...`,
        "var(--accent)",
      );
      break;
    case "ls":
      printTerminal(
        "README.md  about.json  projects.ts  activity.log  skills.css  contact.sh  repositories/",
      );
      break;
    case "theme":
      toggleTheme();
      printTerminal(`Theme: ${document.documentElement.dataset.theme}`);
      break;
    case "clear":
      terminalOutput.replaceChildren();
      break;
    default:
      printTerminal(
        `Command not found: ${command}. Type help for available commands.`,
        "var(--orange)",
      );
  }
  commandInput.value = "";
  terminalBody.scrollTop = terminalBody.scrollHeight;
}
railTerminal.addEventListener("click", () => toggleTerminal());
document
  .querySelector("#status-terminal")
  .addEventListener("click", () => toggleTerminal());
document
  .querySelector("#terminal-close")
  .addEventListener("click", () => toggleTerminal(false));
document.querySelector("#terminal-form").addEventListener("submit", (event) => {
  event.preventDefault();
  runCommand(commandInput.value);
});
terminalOutput.addEventListener("click", (event) => {
  const button = event.target.closest("[data-command]");
  if (button) {
    runCommand(button.dataset.command);
    commandInput.focus();
  }
});
commandInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" && historyIndex > 0) {
    event.preventDefault();
    commandInput.value = commandHistory[--historyIndex];
  }
  if (event.key === "ArrowDown" && historyIndex < commandHistory.length) {
    event.preventDefault();
    commandInput.value = commandHistory[++historyIndex] || "";
  }
});
function updateRepositoryViews(dataChanged) {
  if (dataChanged) {
    updateRepositoryChrome();
    renderGithubStats();
    if (searchDialog.open) updateSearch();
    if (currentRoute === "home") renderFeaturedProjects();
    if (currentRoute === "about")
      document.querySelector("#about-repo-count").textContent =
        repositories.length;
  }
  if (currentRoute === "projects") updateProjectListing?.(dataChanged);
  if (
    currentRoute.startsWith("project/") &&
    (dataChanged ||
      !repositories.some((repo) => routeFor(repo) === currentRoute))
  ) {
    renderRoute(true);
  }
  document.querySelector("#status-repo-count").parentElement.title =
    repositorySyncLabel();
}

function updateAccountViews() {
  if (currentRoute === "home") {
    updateHomeProfile();
    renderGithubStats();
  } else if (currentRoute === "about") renderAbout();
  else if (currentRoute === "activity") renderGithubActivity();
  else if (currentRoute === "contact") renderContact();
  bindProfile();
  updatePageTitle();
}

function refreshGithubData() {
  refreshRepositories();
  refreshAccountData();
}

restoreRepositoryCache();
restoreAccountCache();
updateRepositoryChrome();
window.addEventListener("hashchange", () => renderRoute());
renderRoute();
syncExplorer();
updateRepositoryViews(false);
// A newly shared repository link may be newer than the local cache.
if (
  currentRoute.startsWith("project/") &&
  !repositories.some((repo) => routeFor(repo) === currentRoute)
)
  nextRepositoryRefresh = 0;
refreshGithubData();
setInterval(() => {
  if (!document.hidden) refreshGithubData();
}, refreshInterval);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshGithubData();
});
