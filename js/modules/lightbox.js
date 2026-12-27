import { qs, formatCounter, announceLive } from "../utils/dom.js";

/**
 * Accessible filter-aware Lightbox modal with focus trap, keyboard, and touch swipe.
 */
export function createLightbox({ onBookCategory } = {}) {
  const modal = qs("#lightbox-modal");
  if (!modal) return { open: () => {} };

  const imgEl = qs("#lightbox-img", modal);
  const captionEl = qs("#lightbox-caption", modal);
  const counterEl = qs("#lightbox-counter", modal);
  const closeBtn = qs("#lightbox-close", modal);
  const prevBtn = qs("#lightbox-prev", modal);
  const nextBtn = qs("#lightbox-next", modal);
  const bookBtn = qs("#lightbox-book", modal);

  let items = [];
  let currentIndex = 0;
  let lastTriggerEl = null;
  let touchStartX = 0;

  const preloadAdjacent = () => {
    if (items.length < 2) return;
    const next = items[(currentIndex + 1) % items.length];
    const prev = items[(currentIndex - 1 + items.length) % items.length];
    [next, prev].forEach((item) => {
      if (!item) return;
      const pre = new Image();
      pre.src = item.src;
    });
  };

  const render = () => {
    const item = items[currentIndex];
    if (!item) return;

    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.exif || `${item.categoryLabel} · ${item.location}`;
    const counterText = formatCounter(currentIndex, items.length);
    counterEl.textContent = counterText;
    announceLive("lightbox-live", `Image ${counterText}: ${item.title}`);
    preloadAdjacent();
  };

  const open = (filteredItems, startIndex, triggerEl = null) => {
    items = filteredItems;
    currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    lastTriggerEl = triggerEl;
    render();
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    closeBtn.focus();
  };

  const close = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  };

  const step = (delta) => {
    if (items.length === 0) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    render();
  };

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => step(-1));
  nextBtn?.addEventListener("click", () => step(1));

  bookBtn?.addEventListener("click", () => {
    const currentItem = items[currentIndex];
    close();
    if (currentItem && typeof onBookCategory === "function") {
      onBookCategory(currentItem.category);
    }
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  modal.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {
      const focusables = [closeBtn, prevBtn, nextBtn, bookBtn].filter(Boolean);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  modal.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0]?.clientX || 0;
  }, { passive: true });

  modal.addEventListener("touchend", (e) => {
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  return { open, close };
}
