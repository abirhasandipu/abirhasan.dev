const mobileNavQuery = window.matchMedia("(max-width: 680px)");
const menuIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M4 7h16M4 12h16M4 17h16"></path>
  </svg>
`;

const getHeaderControls = () => {
  const header = document.querySelector(".site-header");
  if (!header) {
    return null;
  }

  let controls = header.querySelector(".header-controls");
  if (!controls) {
    controls = document.createElement("div");
    controls.className = "header-controls";
    header.append(controls);
  }

  return controls;
};

let expandedHeaderHeight = 0;

// Keep the header's total space constant when it collapses, so the page does
// not shift and re-trigger the scroll threshold.
const holdHeaderSpace = (header) => {
  header.style.marginBottom = "";
  if (!header.classList.contains("is-compact")) {
    return;
  }

  const margin = parseFloat(getComputedStyle(header).marginBottom);
  header.style.marginBottom = `${margin + expandedHeaderHeight - header.offsetHeight}px`;
};

const renderNavToggle = () => {
  const header = document.querySelector(".site-header");
  const controls = getHeaderControls();
  const nav = document.querySelector(".nav");
  if (!header || !nav || !controls) {
    return null;
  }

  const button = document.createElement("button");
  button.className = "nav-toggle";
  button.type = "button";
  button.innerHTML = menuIcon;
  button.setAttribute("aria-label", "Toggle navigation menu");
  button.setAttribute("title", "Toggle navigation menu");
  button.setAttribute("aria-expanded", "false");

  const syncMenuState = () => {
    const expanded = header.classList.contains("is-menu-open");
    button.setAttribute("aria-expanded", expanded ? "true" : "false");
  };

  button.addEventListener("click", () => {
    header.classList.toggle("is-menu-open");
    holdHeaderSpace(header);
    syncMenuState();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileNavQuery.matches) {
        return;
      }

      header.classList.remove("is-menu-open");
      holdHeaderSpace(header);
      syncMenuState();
    });
  });

  controls.append(button);
  syncMenuState();
  return button;
};

const syncMobileNav = () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  if (!header || !navToggle) {
    return;
  }

  const shouldCompact = mobileNavQuery.matches && window.scrollY > 60;
  const changed = header.classList.contains("is-compact") !== shouldCompact;
  if (changed && shouldCompact) {
    expandedHeaderHeight = header.offsetHeight;
  }
  header.classList.toggle("is-compact", shouldCompact);

  if (!shouldCompact) {
    header.classList.remove("is-menu-open");
  }

  navToggle.hidden = !shouldCompact;
  if (changed) {
    holdHeaderSpace(header);
  }
  navToggle.setAttribute("aria-hidden", shouldCompact ? "false" : "true");
  navToggle.setAttribute("aria-expanded", header.classList.contains("is-menu-open") ? "true" : "false");
};

renderNavToggle();
syncMobileNav();

mobileNavQuery.addEventListener("change", () => {
  syncMobileNav();
});

window.addEventListener("scroll", syncMobileNav, { passive: true });
