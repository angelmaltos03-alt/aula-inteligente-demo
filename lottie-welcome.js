/*
 * AULA INTELIGENTE DEMO — optional Lottie welcome accent.
 * The local SVG fallback remains visible unless Lottie loads successfully.
 */
const host = document.getElementById("welcomeLottie");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (host && !reduceMotion) {
  import("https://cdn.jsdelivr.net/npm/lottie-web@5.13.0/+esm")
    .then((module) => {
      const lottie = module.default || module;
      const fallback = host.querySelector(".welcome-fallback");
      const animation = lottie.loadAnimation({
        container: host,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "./assets/aula-welcome.json",
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" }
      });
      animation.addEventListener("DOMLoaded", () => fallback?.remove(), { once: true });
      animation.addEventListener("data_failed", () => animation.destroy());
    })
    .catch((error) => {
      console.info("Lottie welcome accent unavailable; keeping static fallback.", error);
    });
}
