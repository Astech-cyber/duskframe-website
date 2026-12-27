import { qs } from "../utils/dom.js";
import { renderPackageCard } from "../utils/templates.js";
import { fetchPackages } from "../services/api.js";

const TABS = [
  { key: "weddings", label: "WEDDINGS" },
  { key: "portraits", label: "PORTRAITS" },
  { key: "commercial", label: "COMMERCIAL" }
];

/**
 * Interactive category-tabbed packages section.
 */
export async function initPackages({ onChoosePackage, showAllCategories = false } = {}) {
  const tabsEl = qs("#package-tabs");
  const gridEl = qs("#packages-grid");
  const addonsEl = qs("#addons-grid");
  if (!gridEl) return;

  let packagesData = null;
  try {
    packagesData = await fetchPackages();
  } catch (err) {
    gridEl.innerHTML = `<p class="text-charcoal/70 text-sm">Unable to load packages right now.</p>`;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let activeTab = TABS.some((t) => t.key === params.get("category"))
    ? params.get("category")
    : "weddings";

  const renderTabs = () => {
    if (!tabsEl) return;
    tabsEl.innerHTML = TABS.map((tab) => {
      const isActive = tab.key === activeTab;
      const classes = isActive
        ? "bg-ember text-ivory"
        : "text-charcoal/75 hover:text-charcoal";
      return `
        <button
          type="button"
          data-pkg-tab="${tab.key}"
          aria-pressed="${isActive ? "true" : "false"}"
          class="px-4 py-2 rounded-btn font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${classes}"
        >
          ${tab.label}
        </button>
      `;
    }).join("");
  };

  const wireChooseButtons = (scope) => {
    scope.querySelectorAll("[data-choose-package]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        const pkgName = btn.dataset.package;
        if (typeof onChoosePackage === "function") {
          onChoosePackage(category, pkgName);
        } else {
          window.location.href = `book.html?category=${encodeURIComponent(category)}&package=${encodeURIComponent(pkgName)}`;
        }
      });
    });
  };

  const renderCards = () => {
    if (showAllCategories) {
      gridEl.innerHTML = TABS.map((tab) => {
        const tiers = packagesData[tab.key] || [];
        return `
          <div class="mb-14 last:mb-0">
            <h3 class="font-display font-semibold text-2xl text-charcoal mb-6">${tab.label.charAt(0) + tab.label.slice(1).toLowerCase()}</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${tiers.map((pkg) => renderPackageCard(pkg, tab.key)).join("")}
            </div>
          </div>
        `;
      }).join("");
    } else {
      const tiers = packagesData[activeTab] || [];
      gridEl.innerHTML = tiers.map((pkg) => renderPackageCard(pkg, activeTab)).join("");
    }
    wireChooseButtons(gridEl);
  };

  if (addonsEl && Array.isArray(packagesData.addons)) {
    addonsEl.innerHTML = packagesData.addons
      .map(
        (addon) => `
          <div class="rounded-card border border-sand bg-ivory p-5 flex items-center justify-between gap-4">
            <span class="text-sm font-medium text-charcoal">${addon.name}</span>
            <span class="font-mono text-xs text-ember uppercase tracking-wider shrink-0">${addon.priceLabel}</span>
          </div>
        `
      )
      .join("");
  }

  tabsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pkg-tab]");
    if (!btn) return;
    activeTab = btn.dataset.pkgTab;
    renderTabs();
    renderCards();
  });

  renderTabs();
  renderCards();
}
