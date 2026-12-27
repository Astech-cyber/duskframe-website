import { qs, qsa } from "../utils/dom.js";
import { FAQS } from "../data/studioData.js";
import { renderFaqItem } from "../utils/templates.js";

/**
 * Accessible 6-item FAQ accordion.
 */
export function initFaq() {
  const container = qs("#faq-list");
  if (!container) return;

  container.innerHTML = FAQS.map((faq, idx) => renderFaqItem(faq, idx)).join("");

  container.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;

    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    const icon = qs("[data-faq-icon]", trigger);

    // Close all other items for clean single-open behavior
    qsa("[data-faq-trigger]", container).forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
      const pid = btn.getAttribute("aria-controls");
      const p = pid ? document.getElementById(pid) : null;
      const ic = qs("[data-faq-icon]", btn);
      p?.classList.add("hidden");
      if (ic) ic.textContent = "+";
    });

    if (!isExpanded && panel) {
      trigger.setAttribute("aria-expanded", "true");
      panel.classList.remove("hidden");
      if (icon) icon.textContent = "×";
    }
  });
}
