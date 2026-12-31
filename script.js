/*
  Navigation, project rendering, filters and accessible project dialog.
  All content is local: no packages, APIs, back end or build step are required.
*/
const navLinks = document.querySelector("#nav-links");
const menuToggle = document.querySelector(".menu-toggle");

function closeMenu({ restoreFocus = false } = {}) {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  navLinks.classList.toggle("open", willOpen);
  menuToggle.setAttribute("aria-expanded", String(willOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    const menuWasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    closeMenu();
    if (menuWasOpen) {
      const target = document.querySelector(link.getAttribute("href"));
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu({ restoreFocus: true });
  }
});
const desktopMedia = window.matchMedia("(min-width: 931px)");
desktopMedia.addEventListener("change", event => {
  if (event.matches) closeMenu();
});

// Highlight the section nearest the sticky header while scrolling.
const sectionLinks = Array.from(navLinks.querySelectorAll("a[href^='#']"));
const linkedSections = sectionLinks.map(link => document.querySelector(link.getAttribute("href")));
function updateActiveLink() {
  const threshold = document.querySelector(".site-header").offsetHeight + 70;
  let active = linkedSections[0];
  for (const section of linkedSections) {
    if (section.getBoundingClientRect().top <= threshold) active = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
    active = linkedSections[linkedSections.length - 1];
  }
  sectionLinks.forEach((link, index) => {
    if (linkedSections[index] === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
let scrollQueued = false;
window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(() => {
      updateActiveLink();
      scrollQueued = false;
    });
  }
}, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");
const filterButtons = Array.from(document.querySelectorAll(".filter"));
const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector("#dialog-kicker");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#dialog-close");
let lastProjectButton = null;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function projectVisual(project) {
  const visual = element("div", "project-visual " + project.visual);
  if (project.visual === "dashboard") {
    const image = element("img", "project-thumbnail");
    image.src = project.image;
    image.alt = project.imageAlt;
    image.width = 1920;
    image.height = 1080;
    visual.append(image);
  } else if (project.visual === "metrics") {
    const metrics = element("div", "visual-metrics");
    for (const [value, label] of [["11,695", "Enrolments"], ["4,101", "Completions"]]) {
      const item = element("div");
      item.append(element("strong", "", value), element("span", "", label));
      metrics.append(item);
    }
    visual.append(metrics, element("span", "visual-label", "Historical LMS programme snapshot"));
  } else {
    const bars = element("div", "visual-bars");
    bars.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 4; i++) bars.append(element("span"));
    visual.append(bars, element("span", "visual-label",
      project.visual === "training" ? "Course materials not supplied" : "Dashboard preview not supplied"));
  }
  return visual;
}

function createProjectCard(project) {
  const card = element("article", "project-card");
  const body = element("div", "project-body");
  const heading = element("h3", "", project.title);
  heading.id = "project-" + project.id;
  card.setAttribute("aria-labelledby", heading.id);
  const tags = element("div", "tags");
  tags.setAttribute("aria-label", "Tools and category");
  project.tags.forEach(tag => tags.append(element("span", "tag", tag)));
  const button = element("button", "project-button", "View project details");
  button.type = "button";
  button.setAttribute("aria-label", "View project details: " + project.title);
  const arrow = element("span", "", "→");
  arrow.setAttribute("aria-hidden", "true");
  button.append(arrow);
  button.addEventListener("click", () => openProject(project, button));
  body.append(element("p", "project-context", project.context), heading,
    element("p", "project-description", project.description), tags, button);
  card.append(projectVisual(project), body);
  return card;
}

function renderProjects(category = "all") {
  grid.replaceChildren();
  const visibleProjects = projects.filter(project =>
    category === "all" || project.categories.includes(category)
  );
  count.textContent = visibleProjects.length + (visibleProjects.length === 1 ? " project" : " projects");
  visibleProjects.forEach(project => grid.append(createProjectCard(project)));
  if (!visibleProjects.length) {
    grid.append(element("p", "empty-state", "No documented projects match this tool yet."));
  }
}
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle("active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(button.dataset.filter);
  });
});

function openProject(project, trigger) {
  lastProjectButton = trigger;
  dialogTitle.textContent = project.title;
  dialogKicker.textContent = project.context;
  dialogContent.replaceChildren();
  dialog.classList.toggle("case-study-dialog", project.visual === "dashboard");
  for (const [label, detail] of Object.entries(project.details)) {
    const group = element("section");
    group.append(element("h3", "", label));
    if (Array.isArray(detail)) {
      const list = element("ul", "case-study-list");
      detail.forEach(item => list.append(element("li", "", item)));
      group.append(list);
    } else if (detail.kind === "table") {
      const table = element("table", "case-study-table");
      const caption = element("caption", "sr-only", label);
      const head = element("thead");
      const headings = element("tr");
      detail.columns.forEach(column => {
        const th = element("th", "", column);
        th.scope = "col";
        headings.append(th);
      });
      head.append(headings);
      const body = element("tbody");
      detail.rows.forEach(([metric, value]) => {
        const row = element("tr");
        const th = element("th", "", metric);
        th.scope = "row";
        row.append(th, element("td", "", value));
        body.append(row);
      });
      table.append(caption, head, body);
      group.append(table);
    } else if (detail.kind === "dashboard") {
      const figure = element("figure", "case-study-figure");
      const image = element("img");
      image.src = project.image;
      image.alt = project.imageAlt;
      image.width = 1920;
      image.height = 1080;
      const link = element("a", "text-link", "Open full-size dashboard ↗");
      link.href = project.image;
      link.target = "_blank";
      link.rel = "noopener";
      const caption = element("figcaption", "", detail.caption);
      figure.append(image, caption, link);
      group.append(figure);
    } else if (detail.kind === "code") {
      const pre = element("pre", "case-study-code");
      pre.tabIndex = 0;
      pre.append(element("code", "", detail.code));
      group.append(pre);
    } else {
      group.append(element("p", "", detail));
    }
    dialogContent.append(group);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  closeButton.focus();
}
closeButton.addEventListener("click", () => dialog.close());
document.querySelector("#dialog-done").addEventListener("click", () => dialog.close());
// Native dialog handles Escape, trapping focus and inert background content.
dialog.addEventListener("close", () => {
  if (lastProjectButton && lastProjectButton.isConnected) lastProjectButton.focus();
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  }
});
renderProjects();
