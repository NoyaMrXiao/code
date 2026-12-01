(() => {
  const topbar = document.getElementById("topbar");
  const chips = document.querySelectorAll(".filter-chip");
  const links = document.querySelectorAll(".board-link");

  const onScroll = () => {
    if (!topbar) return;
    topbar.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter || "all";
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", active ? "true" : "false");
      });

      links.forEach((link) => {
        const tags = (link.dataset.tags || "").split(/\s+/);
        const show = filter === "all" || tags.includes(filter);
        link.classList.toggle("hidden", !show);
      });
    });
  });
})();
