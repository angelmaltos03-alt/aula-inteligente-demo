/*
 * AULA INTELIGENTE DEMO — Motion enhancement layer
 * Uses Motion's framework-free JavaScript API for brief, purposeful panel transitions.
 * The academic application logic remains untouched. CSS remains the offline fallback.
 */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  try {
    const { animate, stagger } = await import(
      "https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm"
    );

    const revealPanel = (panel) => {
      if (!panel || !panel.classList.contains("active")) return;

      const items = panel.querySelectorAll(
        ":scope > .card, :scope > .model-card, :scope > .grid > .stat"
      );

      if (!items.length) return;

      animate(
        items,
        { opacity: [0, 1], y: [9, 0] },
        {
          duration: 0.32,
          delay: stagger(0.045),
          ease: [0.22, 1, 0.36, 1]
        }
      );
    };

    // Initial view: a subtle, one-time entrance.
    revealPanel(document.querySelector(".panel.active"));

    // Existing navigation owns tab state; this layer only animates the panel
    // after the original click handler has completed.
    document.querySelectorAll(".tabs .tab[data-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        requestAnimationFrame(() => {
          const panel = document.getElementById(tab.dataset.tab);
          revealPanel(panel);
        });
      });
    });
  } catch (error) {
    // Motion is progressive enhancement. Existing CSS interactions still work
    // when the CDN is unavailable or the device is offline.
    console.info("Motion enhancement unavailable; using CSS fallback.", error);
  }
}
