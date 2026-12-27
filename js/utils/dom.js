/**
 * Lightweight DOM & formatting utilities.
 */

export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function announceLive(regionId, message) {
  const el = document.getElementById(regionId);
  if (!el) return;
  el.textContent = "";
  window.requestAnimationFrame(() => {
    el.textContent = message;
  });
}

export function formatCounter(index, total) {
  const cur = String(index + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");
  return `${cur} / ${tot}`;
}
