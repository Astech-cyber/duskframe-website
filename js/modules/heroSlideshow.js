import { qs } from "../utils/dom.js";
import { HERO_SLIDES } from "../data/studioData.js";

/**
 * 6-frame hero crossfade slideshow.
 * Pauses when offscreen and respects prefers-reduced-motion.
 */
export function initHeroSlideshow() {
  const container = qs("#hero-slideshow");
  if (!container || HERO_SLIDES.length === 0) return;

  container.innerHTML = HERO_SLIDES.map(
    (slide, idx) => `
      <img
        src="${slide.src}"
        alt="${slide.alt}"
        class="hero-slide absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
          idx === 0 ? "opacity-100" : "opacity-0"
        }"
        ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
      />
    `
  ).join("");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || HERO_SLIDES.length < 2) return;

  const slides = Array.from(container.querySelectorAll(".hero-slide"));
  let current = 0;
  let timerId = null;

  const advance = () => {
    slides[current].classList.replace("opacity-100", "opacity-0");
    current = (current + 1) % slides.length;
    slides[current].classList.replace("opacity-0", "opacity-100");
  };

  const start = () => {
    if (!timerId) timerId = window.setInterval(advance, 5000);
  };

  const stop = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
    },
    { threshold: 0.1 }
  );

  observer.observe(container);
}
