(() => {
  const src = "https://client.crisp.chat/l.js";
  const wakeEvents = ["pointerdown", "keydown", "scroll", "touchstart"];
  window.$crisp = window.$crisp || [];

  const load = () => {
    wakeEvents.forEach((name) => window.removeEventListener(name, load));
    if (document.querySelector(`script[src="${src}"]`)) {
      return;
    }

    window.CRISP_WEBSITE_ID = "c01c5548-709d-44b7-b1a4-7f5ac9edd741";
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.head.append(script);
  };

  document.querySelectorAll("[data-open-crisp]").forEach((button) => {
    button.addEventListener("click", () => {
      load();
      window.$crisp.push(["do", "chat:show"]);
      window.$crisp.push(["do", "chat:open"]);
    });
  });

  // The chat widget is heavy, so let the page finish first.
  wakeEvents.forEach((name) => window.addEventListener(name, load, { passive: true }));
  window.addEventListener("load", () => setTimeout(load, 5000));
})();
