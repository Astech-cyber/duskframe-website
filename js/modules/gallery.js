import { qs, qsa, announceLive } from "../utils/dom.js";
import { renderGalleryCard } from "../utils/templates.js";
import { fetchPortfolio } from "../services/api.js";

const CATEGORIES = [
  { key: "all", label: "ALL" },
  { key: "weddings", label: "WEDDINGS" },
  { key: "portraits", label: "PORTRAITS" },
  { key: "commercial", label: "COMMERCIAL" }
];

/**
 * Filterable masonry portfolio gallery with URL hash sync & lightbox integration.
 */
export async function initGallery({ lightbox, initialLimit = 12 } = {}) {
  const grid = qs("#gallery-grid");
  const filterBar = qs("#gallery-filters");
  const loadMoreBtn = qs("#gallery-load-more");
  if (!grid || !filterBar) return;

  let allItems = [];
  let activeCategory = "all";
  let visibleLimit = initialLimit;

  try {
    const data = await fetchPortfolio("all");
    allItems = data.items || [];
  } catch (err) {
    grid.innerHTML = `<p class="text-fog text-sm">Unable to load portfolio frames right now.</p>`;
    return;
  }

  // Sync initial filter from URL hash (e.g. #work-weddings)
  const hashMatch = window.location.hash.match(/^#work-(weddings|portraits|commercial)$/);
  if (hashMatch) {
    activeCategory = hashMatch[1];
  }

  const getCount = (cat) =>
    cat === "all" ? allItems.length : allItems.filter((i) => i.category === cat).length;

  const renderFilters = () => {
    filterBar.innerHTML = CATEGORIES.map((cat) => {
      const isActive = cat.key === activeCategory;
      const classes = isActive
        ? "bg-ember text-ivory border-ember"
        : "bg-slate-night text-fog border-dusk-blue hover:border-ember hover:text-ivory";
      return `
        <button
          type="button"
          data-filter="${cat.key}"
          aria-pressed="${isActive ? "true" : "false"}"
          class="px-4 py-2 rounded-full border font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${classes}"
        >
          ${cat.label} ${getCount(cat.key)}
        </button>
      `;
    }).join("");
  };

  const getFiltered = () =>
    activeCategory === "all"
      ? allItems
      : allItems.filter((i) => i.category === activeCategory);

  const renderGrid = () => {
    const filtered = getFiltered();
    const slice = filtered.slice(0, visibleLimit);

    grid.innerHTML = slice.map((item, idx) => renderGalleryCard(item, idx)).join("");

    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle("hidden", filtered.length <= visibleLimit);
    }

    qsa("[data-gallery-trigger]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index || 0);
        lightbox?.open(filtered, idx, btn);
      });
    });
  };

  const applyFilter = (category, updateHash = true) => {
    if (category === activeCategory) return;
    activeCategory = category;
    visibleLimit = initialLimit;

    if (updateHash) {
      const newHash = category === "all" ? "#work" : `#work-${category}`;
      history.replaceState(null, "", newHash);
    }

    renderFilters();
    qsa(".masonry-item", grid).forEach((el) => el.classList.add("is-fading"));

    window.setTimeout(() => {
      renderGrid();
      const count = getFiltered().length;
      announceLive("gallery-live", `Showing ${count} ${category === "all" ? "" : category + " "}frames.`);
    }, 200);
  };

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    applyFilter(btn.dataset.filter);
  });

  loadMoreBtn?.addEventListener("click", () => {
    visibleLimit += 6;
    renderGrid();
  });

  renderFilters();
  renderGrid();
}
