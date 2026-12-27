import { qs, qsa } from "../utils/dom.js";

/**
 * Sticky navbar scroll state + mobile menu toggle.
 */
export function initNavbar() {
  const header = qs("#site-header");
  const menuBtn = qs("#mobile-menu-btn");
  const drawer = qs("#mobile-menu-drawer");
  if (!header) return;

  const isHeroOverlay = header.dataset.heroOverlay === "true";

  const syncScrollState = () => {
    if (!isHeroOverlay) return;
    if (window.scrollY > 80) {
      header.classList.remove("bg-transparent");
      header.classList.add("bg-midnight/95", "backdrop-blur-sm", "border-b", "border-dusk-blue/40");
    } else {
      header.classList.add("bg-transparent");
      header.classList.remove("bg-midnight/95", "backdrop-blur-sm", "border-b", "border-dusk-blue/40");
    }
  };

  syncScrollState();
  window.addEventListener("scroll", syncScrollState, { passive: true });

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      drawer.classList.toggle("hidden", isExpanded);
    });

    qsa("[data-mobile-link]", drawer).forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.classList.add("hidden");
      });
    });
  }
}
