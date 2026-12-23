(() => {
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector(".nav");
  if (!nav) {
    return;
  }

  // Without JavaScript the links simply wrap under the logo on small screens.
  nav.id = "site-nav";
  header.classList.add("is-compact");
  const controls = document.createElement("div");
  controls.className = "header-controls";
  controls.innerHTML = `<button class="nav-toggle" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button>`;
  header.append(controls);

  const button = controls.firstElementChild;
  const setOpen = (open) => {
    header.classList.toggle("is-menu-open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () => setOpen(!header.classList.contains("is-menu-open")));
  nav.addEventListener("click", (event) => event.target.closest("a") && setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("is-menu-open")) {
      setOpen(false);
      button.focus();
    }
  });
})();
