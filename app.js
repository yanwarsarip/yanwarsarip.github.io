const github = "https://github.com/ripyanr";
const repositories = [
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
  `<footer class="content-footer"><span>© ${new Date().getFullYear()} Yanwar Sarip</span><a href="#contact">Let’s connect ${icon("external")}</a></footer>`;
const pageHeader = (comment, title, description) =>
  `<header class="page-header"><p class="code-comment"><span>//</span> ${comment}</p><h1>${title}<span class="accent">.</span></h1><p class="page-description">${description}</p></header>`;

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
    <div class="project-card-top"><span class="project-icon ${style}">${mark}</span><span class="project-year">${repo.fork ? "Fork · " : ""}${repo.year}</span>${external(repoUrl(repo), "", "project-out")} </div>
    <h3><a href="#${routeFor(repo)}">${escapeHtml(repo.title)}</a></h3><p>${escapeHtml(repo.description)}</p>
    <div class="project-meta"><span>${repo.language ? `<i class="language-dot ${dot}"></i> ${repo.language}` : repo.kind}</span><span>${repo.stars ? `${icon("star")} ${repo.stars}` : repo.fork ? "Fork" : repo.kind}</span></div>
  </article>`;
}
function renderProjects() {
  view.innerHTML = `${pageHeader("github.com/ripyanr", "Projects", "Explore the public repositories in my GitHub workspace, from single sign-on SDKs and desktop applications to open-source forks.")}
    <div class="listing-tools"><div class="filter-group" aria-label="Filter repositories">
      <button class="filter-button selected" data-filter="all" aria-pressed="true">All · 17</button><button class="filter-button" data-filter="source" aria-pressed="false">Source · 6</button><button class="filter-button" data-filter="fork" aria-pressed="false">Forks · 11</button>
    </div><label class="repo-search">${icon("search")}<input id="repo-search" type="search" placeholder="Find repository..." aria-label="Find repository"></label></div>
    <p class="listing-count" id="listing-count" aria-live="polite"></p><div class="project-grid repository-grid" id="repository-grid"></div>${footer()}`;
  let filter = "all";
  const input = document.querySelector("#repo-search");
  const grid = document.querySelector("#repository-grid");
  function update() {
    const query = input.value.trim().toLowerCase();
    const matching = repositories.filter(
      (repo) =>
        (filter === "all" || (filter === "fork" ? repo.fork : !repo.fork)) &&
        `${repo.name} ${repo.title} ${repo.language || ""} ${repo.description}`
          .toLowerCase()
          .includes(query),
    );
    document.querySelector("#listing-count").textContent =
      `${matching.length} of ${repositories.length} repositories · GitHub snapshot`;
    grid.innerHTML = matching.length
      ? matching.map(projectCard).join("")
      : '<p class="empty-state">No repositories match your search.</p>';
    for (const card of grid.querySelectorAll(".project-card")) {
      card
        .querySelector(".project-out")
        .setAttribute(
          "aria-label",
          `Open ${card.querySelector("h3").textContent} on GitHub`,
        );
    }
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
  update();
}
function renderAbout() {
  view.innerHTML = `${pageHeader("about.json", "About me", "I’m Yanwar Sarip, a software developer based in Indonesia. My public work covers web integrations, authentication SDKs, and desktop applications.")}
    <div class="about-grid"><article class="detail-card"><h2>My work</h2><p>I work with PHP, Laravel, and TypeScript. My recent public repositories focus on identity integration through RAccount, with SDKs for Laravel and JavaScript environments.</p><p>My GitHub history also includes Pascal desktop applications and open-source libraries. I enjoy exploring tools that bring software systems together.</p><a class="text-link" href="#projects">Explore my repositories ${icon("arrow")}</a></article>
    <article class="detail-card"><div class="profile-identity"><img src="assets/avatar.png" alt="Yanwar Sarip's GitHub avatar"><div><h2>Yanwar Sarip</h2><span>@ripyanr</span></div></div><div class="info-row"><span>Location</span><span>Indonesia</span></div><div class="info-row"><span>Company</span><span>En-Collaborate</span></div><div class="info-row"><span>GitHub since</span><span>2014</span></div><div class="info-row"><span>Public repositories</span><span>17</span></div><div class="info-row"><span>Profile</span><a href="${github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></article></div>
    <section class="detail-card"><h2>What I’m exploring</h2><p>Application architecture, authentication flows, API integrations, and developer tooling. My public repository history spans TypeScript and PHP interfaces alongside earlier Pascal work.</p><div class="page-actions"><a class="button primary" href="#skills">View my toolkit ${icon("arrow")}</a><a class="button secondary" href="#contact">Connect ${icon("external")}</a></div></section>${footer()}`;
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
  view.innerHTML = `${pageHeader("contact.sh", "Let’s connect", "Interested in my work, a potential collaboration, or building something together? You can find me through my public profiles.")}
    <div class="contact-links"><a class="contact-card" href="${github}" target="_blank" rel="noopener noreferrer">${icon("github")}<div><strong>GitHub</strong><span>github.com/ripyanr</span></div>${icon("external")}</a><a class="contact-card" href="https://x.com/ripyanr_x" target="_blank" rel="noopener noreferrer">${icon("x")}<div><strong>X / Twitter</strong><span>@ripyanr_x</span></div>${icon("external")}</a></div>
    <article class="detail-card"><h2>Based in Indonesia</h2><p>I’m affiliated with En-Collaborate. Find my public repositories on GitHub and get to know the projects I’m working on.</p><div class="page-actions"><a class="button primary" href="${github}" target="_blank" rel="noopener noreferrer">${icon("github")} Visit GitHub ${icon("external")}</a><a class="button secondary" href="#projects">Browse my work ${icon("arrow")}</a></div></article>${footer()}`;
}
function renderProject(repo) {
  const [style, mark] = repoStyle(repo);
  const featureMarkup = repo.features
    ? `<h2>Highlights</h2><ul>${repo.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>`
    : `<h2>Repository overview</h2><p>${escapeHtml(repo.description)}</p><p>See the repository on GitHub for its documentation and source code.${repo.fork ? " This repository is a fork of an upstream open-source project." : ""}</p>`;
  view.innerHTML = `<a class="back-link" href="#projects">${icon("arrow")} All repositories</a><header class="page-header"><div class="project-detail-intro"><span class="project-icon ${style}">${mark}</span><p class="code-comment"><span>//</span> repositories/${escapeHtml(repo.name)}</p></div><h1>${escapeHtml(repo.title)}<span class="accent">.</span></h1><p class="page-description">${escapeHtml(repo.description)}</p><div class="page-actions">${external(repoUrl(repo), `${icon("github")} View source`, "button primary")}${repo.upstream ? external(repo.upstream, "Original upstream") : ""}</div></header>
    <div class="project-detail-grid"><article class="detail-card">${featureMarkup}${repo.install ? `<h2 style="margin-top:24px">Installation</h2><pre><code>${escapeHtml(repo.install)}</code></pre>` : ""}</article><aside class="detail-card"><h2>Repository details</h2><div class="info-row"><span>Language</span><span>${repo.language || "—"}</span></div><div class="info-row"><span>Category</span><span>${repo.kind}</span></div><div class="info-row"><span>Last updated</span><span>${repo.year}</span></div><div class="info-row"><span>Type</span><span>${repo.fork ? "Fork" : "Public source"}</span></div>${repo.tools ? `<div class="toolkit">${repo.tools.map((tool) => `<span>${tool}</span>`).join("")}</div>` : ""}</aside></div>${footer()}`;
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
  if (repositories.some((repo) => routeFor(repo) === hash)) return hash;
  return "home";
}
function renderTabs(route, repo) {
  const openFiles = ["home", "projects", "about"];
  if (!openFiles.includes(route)) openFiles.push(route);
  const markup = openFiles
    .map((key) => {
      const file = files[key] || {
        name: repo.name,
        icon: repoStyle(repo)[0],
        label:
          repo.language === "PHP"
            ? "php"
            : repo.language === "TypeScript"
              ? "TS"
              : "P",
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
function renderRoute() {
  if (window.location.hash === "#content") return;
  const route = parseRoute();
  if (route === currentRoute) return;
  currentRoute = route;
  const repo = repositories.find((item) => routeFor(item) === route);
  const file = files[route] || {
    name: repo.name,
    type: repo.language || "Repository",
  };
  if (route === "home") {
    view.innerHTML = homeMarkup;
    document.querySelector("#home-year").textContent = new Date().getFullYear();
  } else if (route === "projects") renderProjects();
  else if (route === "about") renderAbout();
  else if (route === "skills") renderSkills();
  else if (route === "contact") renderContact();
  else if (repo) renderProject(repo);
  renderTabs(route, repo);
  document.querySelector("#breadcrumb").innerHTML =
    `<span>workspace</span>${icon("chevron")}${repo ? `<span>repositories</span>${icon("chevron")}` : ""}<span class="breadcrumb-current">${escapeHtml(file.name)}</span>`;
  document.querySelector("#status-language").textContent = file.type;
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
  document.title =
    route === "home"
      ? "Yanwar Sarip — Developer Portfolio"
      : `${repo ? repo.title : files[route].detail} — Yanwar Sarip`;
  editor.scrollTop = 0;
  if (window.matchMedia("(max-width: 640px)").matches) window.scrollTo(0, 0);
  closeMobileExplorer();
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
const searchableItems = [
  ...Object.entries(files).map(([route, file]) => ({
    route,
    name: file.name,
    detail: file.detail,
    mark: `<span class="file-icon ${file.icon}">${file.label}</span>`,
  })),
  ...repositories.map((repo) => ({
    route: routeFor(repo),
    name: repo.name,
    detail: repo.title,
    mark: icon("box"),
  })),
];
let searchResults = [];
let selectedResult = 0;
let searchTrigger = null;
function updateSearch() {
  const search = searchInput.value.toLowerCase().trim();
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
        "help     Show available commands\nwhoami   Display profile\nprojects Open public repositories\nabout    Open about.json\nskills   Open skills.css\ncontact  Open contact.sh\nhome     Open README.md\nls       List workspace files\ntheme    Toggle color theme\nclear    Clear the terminal",
      );
      break;
    case "whoami":
      printTerminal(
        "Yanwar Sarip (@ripyanr) — Software Developer, Indonesia. En-Collaborate.",
      );
      break;
    case "projects":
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
        "README.md  about.json  projects.ts  skills.css  contact.sh  repositories/",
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
window.addEventListener("hashchange", renderRoute);
renderRoute();
syncExplorer();
