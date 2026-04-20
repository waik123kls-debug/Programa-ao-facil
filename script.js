const contentRoot = document.getElementById("book-content");
const sourceRoot = document.getElementById("book-source");
const navRoot = document.getElementById("chapter-nav");
const overviewRoot = document.getElementById("chapter-overview");
const currentSectionRoot = document.getElementById("current-section");
const progressBar = document.getElementById("progress-bar");
const projectsLink = document.getElementById("projects-link");
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const sidebarScrim = document.getElementById("sidebar-scrim");
const chapterStat = document.getElementById("stat-chapters");
const wordStat = document.getElementById("stat-words");
const projectStat = document.getElementById("stat-projects");
const overviewCount = document.getElementById("overview-count");

const fullMarkdown = sourceRoot.value.trim();
const readingMarkdown = fullMarkdown.includes("# Introdução")
  ? fullMarkdown.slice(fullMarkdown.indexOf("# Introdução")).trim()
  : fullMarkdown;

contentRoot.innerHTML = parseMarkdown(readingMarkdown);
wrapChapters(contentRoot);

const sections = [...contentRoot.querySelectorAll(".chapter")];

decorateSections(sections);
renderNavigation(sections);
renderOverview(sections);
updateStats(readingMarkdown, sections);
wireProjectsLink();
bindInteractions(sections);

function bindInteractions(sectionsList) {
  const closeSidebar = () => {
    sidebar.classList.remove("is-open");
    sidebarScrim.classList.remove("is-visible");
  };

  const toggleSidebar = () => {
    sidebar.classList.toggle("is-open");
    sidebarScrim.classList.toggle("is-visible");
  };

  menuToggle.addEventListener("click", toggleSidebar);
  sidebarScrim.addEventListener("click", closeSidebar);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", closeSidebar);
  });

  window.addEventListener(
    "scroll",
    () => {
      updateProgressBar();
      updateActiveSection(sectionsList);
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeSidebar();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSidebar();
    }
  });

  updateProgressBar();
  updateActiveSection(sectionsList);
}

function updateStats(markdown, sectionsList) {
  const chapterCount = sectionsList.length;
  const wordCount = (markdown.replace(/```[\s\S]*?```/g, " ").match(/\S+/g) || []).length;
  const projectCount = (markdown.match(/^## Projeto /gm) || []).length;

  chapterStat.textContent = String(chapterCount);
  wordStat.textContent = new Intl.NumberFormat("pt-BR").format(wordCount);
  projectStat.textContent = String(projectCount);
  overviewCount.textContent = `${chapterCount} seções`;
}

function wireProjectsLink() {
  const projectHeading = [...document.querySelectorAll("h1")].find((heading) =>
    heading.textContent.toLowerCase().includes("projetos práticos")
  );

  if (projectHeading) {
    projectsLink.href = `#${projectHeading.id}`;
  }
}

function renderNavigation(sectionsList) {
  const fragment = document.createDocumentFragment();

  sectionsList.forEach((section, index) => {
    const heading = section.querySelector("h1");

    if (!heading) {
      return;
    }

    const link = document.createElement("a");
    const indexMark = document.createElement("span");
    const text = document.createElement("span");

    link.href = `#${heading.id}`;
    link.className = "nav-link";

    indexMark.className = "nav-index";
    indexMark.textContent = String(index + 1).padStart(2, "0");

    text.className = "nav-text";
    text.textContent = heading.textContent;

    link.append(indexMark, text);
    fragment.appendChild(link);
  });

  navRoot.appendChild(fragment);
}

function renderOverview(sectionsList) {
  const fragment = document.createDocumentFragment();

  sectionsList.forEach((section) => {
    const heading = section.querySelector("h1");
    const paragraph = section.querySelector("p");

    if (!heading) {
      return;
    }

    const link = document.createElement("a");
    const title = document.createElement("strong");
    const excerpt = document.createElement("p");

    link.href = `#${heading.id}`;
    link.className = "overview-link";

    title.textContent = heading.textContent;
    excerpt.textContent = summarizeText(paragraph ? paragraph.textContent : "");

    link.append(title, excerpt);
    fragment.appendChild(link);
  });

  overviewRoot.appendChild(fragment);
}

function summarizeText(text) {
  const cleanText = text.trim();

  if (cleanText.length <= 120) {
    return cleanText || "Conteúdo introdutório para avançar passo a passo.";
  }

  return `${cleanText.slice(0, 117).trimEnd()}...`;
}

function decorateSections(sectionsList) {
  sectionsList.forEach((section, index) => {
    const heading = section.querySelector("h1");
    const lastChild = section.lastElementChild;

    section.dataset.order = String(index + 1);

    if (heading) {
      section.id = `secao-${index + 1}`;
    }

    if (lastChild && lastChild.tagName === "HR") {
      lastChild.remove();
    }
  });
}

function updateProgressBar() {
  const root = document.documentElement;
  const maxScroll = root.scrollHeight - root.clientHeight;
  const progress = maxScroll > 0 ? (root.scrollTop / maxScroll) * 100 : 0;

  progressBar.style.width = `${Math.min(100, Math.max(0, progress)).toFixed(1)}%`;
}

function updateActiveSection(sectionsList) {
  const headings = sectionsList
    .map((section) => section.querySelector("h1"))
    .filter(Boolean);

  if (!headings.length) {
    return;
  }

  const checkpoint = window.scrollY + 180;
  let activeHeading = headings[0];

  headings.forEach((heading) => {
    if (heading.offsetTop <= checkpoint) {
      activeHeading = heading;
    }
  });

  currentSectionRoot.textContent = activeHeading.textContent;

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeHeading.id}`;
    link.classList.toggle("is-active", isActive);
  });
}

function wrapChapters(root) {
  const children = [...root.children];
  const fragment = document.createDocumentFragment();
  let currentSection = null;

  children.forEach((child) => {
    if (child.tagName === "H1") {
      currentSection = document.createElement("section");
      currentSection.className = "chapter";
      fragment.appendChild(currentSection);
    }

    if (!currentSection) {
      currentSection = document.createElement("section");
      currentSection.className = "chapter";
      fragment.appendChild(currentSection);
    }

    currentSection.appendChild(child);
  });

  root.replaceChildren(fragment);
}

function parseMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const usedIds = new Map();
  const html = [];
  let index = 0;

  while (index < lines.length) {
    const rawLine = lines[index];
    const line = rawLine.trim();

    if (!line) {
      index += 1;
      continue;
    }

    const fenceMatch = line.match(/^```([a-zA-Z0-9_-]+)?$/);

    if (fenceMatch) {
      const language = fenceMatch[1] || "código";
      const blockLines = [];

      index += 1;

      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        blockLines.push(lines[index]);
        index += 1;
      }

      index += 1;

      html.push(
        `<pre class="code-block"><span class="code-label">${escapeHtml(
          language
        )}</span><code>${escapeHtml(blockLines.join("\n"))}</code></pre>`
      );
      continue;
    }

    if (/^---+$/.test(line)) {
      html.push("<hr>");
      index += 1;
      continue;
    }

    const headingMatch = rawLine.match(/^(#{1,3})\s+(.+)$/);

    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const id = uniqueSlug(text, usedIds);

      html.push(`<h${level} id="${id}">${parseInline(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines = [];

      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }

      html.push(`<blockquote><p>${parseInline(quoteLines.join(" "))}</p></blockquote>`);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];

      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ""));
        index += 1;
      }

      html.push(
        `<ol>${items
          .map((item) => `<li>${parseInline(item)}</li>`)
          .join("")}</ol>`
      );
      continue;
    }

    if (/^-\s+/.test(line)) {
      const items = [];

      while (index < lines.length && /^-\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^-\s+/, ""));
        index += 1;
      }

      html.push(
        `<ul>${items
          .map((item) => `<li>${parseInline(item)}</li>`)
          .join("")}</ul>`
      );
      continue;
    }

    const paragraphLines = [line];
    index += 1;

    while (index < lines.length) {
      const nextLine = lines[index];
      const trimmed = nextLine.trim();

      if (!trimmed || isMarkdownBlock(nextLine)) {
        break;
      }

      paragraphLines.push(trimmed);
      index += 1;
    }

    html.push(`<p>${parseInline(paragraphLines.join(" "))}</p>`);
  }

  return html.join("\n");
}

function isMarkdownBlock(line) {
  const trimmed = line.trim();

  return (
    /^#{1,3}\s+/.test(line) ||
    /^```/.test(trimmed) ||
    /^>\s?/.test(trimmed) ||
    /^-\s+/.test(trimmed) ||
    /^\d+\.\s+/.test(trimmed) ||
    /^---+$/.test(trimmed)
  );
}

function parseInline(text) {
  let parsed = escapeHtml(text);

  parsed = parsed.replace(/`([^`]+)`/g, "<code>$1</code>");
  parsed = parsed.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  parsed = parsed.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  return parsed;
}

function uniqueSlug(text, usedIds) {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "secao";

  const count = usedIds.get(base) || 0;
  usedIds.set(base, count + 1);

  return count ? `${base}-${count + 1}` : base;
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}
