import { escapeHtml } from "./dom.js";
import {
  STUDIO_INFO,
  NAV_LINKS,
  MARQUEE_TEXT,
  FOOTER_COLUMNS
} from "../data/studioData.js";

/**
 * Shared sticky navigation bar + mobile drawer.
 */
export function renderHeader(activeKey = "home", isHeroOverlay = false) {
  const navItems = NAV_LINKS.map((item) => {
    const isActive = item.key === activeKey;
    const textClass = isActive ? "text-tungsten" : "text-ivory/85 hover:text-ivory";
    const href = activeKey === "home" ? item.anchor : item.href;
    return `
      <a href="${href}" class="font-mono text-xs tracking-widest uppercase transition-colors ${textClass}">
        ${escapeHtml(item.label)}
      </a>
    `;
  }).join("");

  const mobileItems = NAV_LINKS.map((item) => {
    const href = activeKey === "home" ? item.anchor : item.href;
    return `
      <a href="${href}" data-mobile-link class="block py-3 font-mono text-sm tracking-widest uppercase text-ivory/90 hover:text-tungsten border-b border-dusk-blue/40">
        ${escapeHtml(item.label)}
      </a>
    `;
  }).join("");

  const baseBg = isHeroOverlay ? "bg-transparent" : "bg-midnight border-b border-dusk-blue/40";
  const ctaHref = activeKey === "home" ? "#inquiry" : "book.html";

  return `
    <header id="site-header" data-hero-overlay="${isHeroOverlay}" class="fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${baseBg}">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="index.html" class="font-display font-semibold text-2xl tracking-[-0.02em] text-ivory hover:text-tungsten transition-colors">
          ${STUDIO_INFO.name}
        </a>

        <nav aria-label="Primary" class="hidden min-[820px]:flex items-center gap-8">
          ${navItems}
        </nav>

        <div class="flex items-center gap-3">
          <a href="${ctaHref}" class="inline-flex items-center gap-1.5 bg-ember hover:bg-tungsten hover:text-charcoal text-ivory font-mono text-xs font-medium tracking-wider uppercase px-4 py-2.5 rounded-btn transition-colors">
            Check Your Date <span aria-hidden="true">↗</span>
          </a>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-expanded="false"
            aria-controls="mobile-menu-drawer"
            aria-label="Toggle navigation menu"
            class="min-[820px]:hidden inline-flex items-center justify-center w-10 h-10 rounded-btn border border-dusk-blue text-ivory hover:border-ember transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu-drawer" class="hidden min-[820px]:hidden bg-midnight border-b border-dusk-blue px-6 pb-6 pt-2">
        <nav aria-label="Mobile" class="flex flex-col">
          ${mobileItems}
        </nav>
      </div>
    </header>
  `;
}

/**
 * Tungsten Glow marquee strip built from two repeated spans for seamless loop.
 */
export function renderMarqueeStrip() {
  const repeated = `${MARQUEE_TEXT} &nbsp; ${MARQUEE_TEXT} &nbsp; `;
  return `
    <div class="marquee-wrapper bg-tungsten text-charcoal overflow-hidden py-2.5 border-y border-charcoal/15 select-none" aria-hidden="true">
      <div class="marquee-track font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
        <span class="whitespace-nowrap px-4">${repeated}</span>
        <span class="whitespace-nowrap px-4">${repeated}</span>
      </div>
    </div>
  `;
}

/**
 * Gallery card template (natural aspect ratio, crop marks on hover, EXIF mono footer).
 */
export function renderGalleryCard(item, index) {
  return `
    <article class="masonry-item group rounded-card bg-slate-night border border-dusk-blue/70 overflow-hidden hover:-translate-y-1 hover:border-ember transition-all duration-300">
      <button
        type="button"
        data-gallery-trigger
        data-id="${escapeHtml(item.id)}"
        data-index="${index}"
        class="w-full text-left block focus-visible:outline-none"
        aria-label="Open ${escapeHtml(item.title)} (${escapeHtml(item.categoryLabel)} in ${escapeHtml(item.location)})"
      >
        <div class="crop-mark crop-mark-hover overflow-hidden bg-midnight">
          <img
            src="${escapeHtml(item.src)}"
            alt="${escapeHtml(item.alt)}"
            width="${item.width}"
            height="${item.height}"
            loading="lazy"
            class="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <div class="px-4 py-3 flex items-center justify-between gap-2 border-t border-dusk-blue/50">
          <span class="font-mono text-[11px] tracking-[0.14em] uppercase text-horizon group-hover:text-ivory transition-colors">
            ${escapeHtml(item.categoryLabel)} &middot; ${escapeHtml(item.location)}
          </span>
          <span class="font-mono text-[11px] text-fog/70 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
            VIEW ↗
          </span>
        </div>
      </button>
    </article>
  `;
}

/**
 * Package tier card template (handles standard Ivory and featured Midnight/Ember card).
 */
export function renderPackageCard(pkg, category) {
  const isFeatured = Boolean(pkg.featured);
  const cardClasses = isFeatured
    ? "bg-midnight text-ivory border-ember shadow-xl"
    : "bg-ivory text-charcoal border-sand hover:border-ember";

  const priceClass = isFeatured ? "text-tungsten" : "text-ember";
  const featureTextClass = isFeatured ? "text-fog" : "text-charcoal/80";
  const btnClasses = isFeatured
    ? "bg-ember text-ivory hover:bg-tungsten hover:text-charcoal border-ember"
    : "bg-transparent text-charcoal border-charcoal/30 hover:bg-ember hover:text-ivory hover:border-ember";

  const badgeHtml = pkg.badge
    ? `<span class="inline-block mb-3 px-2.5 py-1 rounded-full bg-ember text-ivory font-mono text-[10px] tracking-[0.16em] uppercase">${escapeHtml(pkg.badge)}</span>`
    : "";

  const featuresHtml = (pkg.features || [])
    .map((f) => `<li class="py-2 border-b ${isFeatured ? "border-dusk-blue/50" : "border-sand/70"} last:border-b-0 ${featureTextClass} text-sm">${escapeHtml(f)}</li>`)
    .join("");

  return `
    <article class="crop-mark rounded-card border p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${cardClasses}">
      <div>
        ${badgeHtml}
        <h3 class="font-heading font-bold text-2xl tracking-tight">${escapeHtml(pkg.name)}</h3>
        <p class="font-mono text-xs tracking-[0.14em] uppercase mt-1.5 ${priceClass}">${escapeHtml(pkg.price)}</p>
        <p class="text-sm mt-3 ${featureTextClass}">${escapeHtml(pkg.summary || "")}</p>
        <ul class="mt-5 mb-8">
          ${featuresHtml}
        </ul>
      </div>

      <button
        type="button"
        data-choose-package
        data-category="${escapeHtml(category)}"
        data-package="${escapeHtml(pkg.name)}"
        class="w-full py-3 px-4 rounded-btn border font-mono text-xs tracking-[0.14em] uppercase transition-colors ${btnClasses}"
      >
        Choose This
      </button>
    </article>
  `;
}

/**
 * Process step card template (Dusk Blue surface).
 */
export function renderProcessStep(step) {
  return `
    <article class="rounded-card bg-midnight/60 border border-horizon/20 p-6">
      <div class="flex items-start gap-4">
        <span class="font-mono text-sm font-medium text-tungsten shrink-0 pt-0.5">${escapeHtml(step.number)}</span>
        <div>
          <h3 class="font-heading font-bold text-lg text-ivory">${escapeHtml(step.title)}</h3>
          <p class="text-sm text-fog mt-1.5 leading-relaxed">${escapeHtml(step.description)}</p>
        </div>
      </div>
    </article>
  `;
}

/**
 * Testimonial card template.
 */
export function renderTestimonialCard(item) {
  return `
    <blockquote class="rounded-card bg-ivory border border-sand p-6 flex flex-col justify-between gap-6">
      <p class="text-charcoal text-base leading-relaxed">${escapeHtml(item.quote)}</p>
      <footer class="font-mono text-[11px] tracking-[0.12em] uppercase text-ember leading-relaxed">
        ${escapeHtml(item.meta)}
      </footer>
    </blockquote>
  `;
}

/**
 * FAQ accordion item template.
 */
export function renderFaqItem(faq, index) {
  const isOpen = index === 0;
  return `
    <div class="border-b border-sand">
      <button
        type="button"
        data-faq-trigger
        aria-expanded="${isOpen ? "true" : "false"}"
        aria-controls="faq-panel-${index}"
        class="w-full py-5 flex items-center justify-between gap-4 text-left group"
      >
        <span class="font-heading font-bold text-base sm:text-lg text-charcoal group-hover:text-ember transition-colors">
          ${escapeHtml(faq.question)}
        </span>
        <span data-faq-icon class="font-mono text-lg text-ember shrink-0 transition-transform duration-200" aria-hidden="true">
          ${isOpen ? "×" : "+"}
        </span>
      </button>
      <div id="faq-panel-${index}" data-faq-panel class="${isOpen ? "" : "hidden"} pb-5 pr-8 text-sm sm:text-base text-charcoal/80 leading-relaxed">
        ${escapeHtml(faq.answer)}
      </div>
    </div>
  `;
}

/**
 * Shared 4-column studio footer.
 */
export function renderFooter() {
  const columnsHtml = FOOTER_COLUMNS.map((col) => {
    const linksHtml = col.links
      .map((link) => {
        const attrs = link.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <li>
            <a href="${escapeHtml(link.href)}" ${attrs} class="text-sm text-fog hover:text-ivory transition-colors">
              ${escapeHtml(link.label)}
            </a>
          </li>
        `;
      })
      .join("");

    return `
      <div>
        <h3 class="font-mono text-[11px] tracking-[0.18em] uppercase text-horizon mb-4">${escapeHtml(col.title)}</h3>
        <ul class="space-y-2.5">${linksHtml}</ul>
      </div>
    `;
  }).join("");

  return `
    <footer class="bg-charcoal text-fog border-t border-dusk-blue/40">
      <div class="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <a href="index.html" class="font-display font-semibold text-2xl tracking-[-0.02em] text-ivory">
            ${STUDIO_INFO.name}
          </a>
          <p class="text-sm text-fog mt-3 leading-relaxed">
            ${STUDIO_INFO.tagline} Weddings, portraits, and commercial work in natural light.
          </p>
          <p class="font-mono text-[11px] tracking-[0.14em] uppercase text-tungsten mt-4">
            ${STUDIO_INFO.bookingSeason}
          </p>
        </div>
        ${columnsHtml}
      </div>

      <div class="border-t border-dusk-blue/30">
        <div class="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fog/80">
          <p>${STUDIO_INFO.credit}</p>
          <p class="font-mono">&copy; ${new Date().getFullYear()} ${STUDIO_INFO.name}</p>
        </div>
      </div>
    </footer>
  `;
}

/**
 * Shared accessible Lightbox dialog markup.
 */
export function renderLightboxModal() {
  return `
    <div
      id="lightbox-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
      class="hidden fixed inset-0 z-50 bg-midnight/96 items-center justify-center p-4 sm:p-8"
    >
      <div id="lightbox-live" class="sr-only" aria-live="polite"></div>

      <button
        id="lightbox-close"
        type="button"
        aria-label="Close image viewer"
        class="absolute top-5 right-5 z-10 w-11 h-11 rounded-btn border border-dusk-blue bg-slate-night text-ivory hover:border-ember hover:text-tungsten font-mono text-lg flex items-center justify-center transition-colors"
      >
        &times;
      </button>

      <button
        id="lightbox-prev"
        type="button"
        aria-label="Previous image"
        class="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-btn border border-dusk-blue bg-slate-night/90 text-ivory hover:border-ember hover:text-tungsten font-mono text-lg flex items-center justify-center transition-colors"
      >
        &larr;
      </button>

      <button
        id="lightbox-next"
        type="button"
        aria-label="Next image"
        class="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-btn border border-dusk-blue bg-slate-night/90 text-ivory hover:border-ember hover:text-tungsten font-mono text-lg flex items-center justify-center transition-colors"
      >
        &rarr;
      </button>

      <div class="max-w-5xl w-full flex flex-col items-center">
        <div class="crop-mark bg-slate-night border border-dusk-blue rounded-card p-2 sm:p-3 max-h-[78vh] flex items-center justify-center">
          <img id="lightbox-img" src="" alt="" class="max-h-[72vh] w-auto object-contain rounded-btn" />
        </div>

        <div class="w-full mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
          <div class="flex items-center gap-4">
            <span id="lightbox-counter" class="font-mono text-xs tracking-[0.16em] text-tungsten">01 / 12</span>
            <span id="lightbox-caption" class="font-mono text-xs tracking-[0.14em] uppercase text-horizon"></span>
          </div>
          <button
            id="lightbox-book"
            type="button"
            class="font-mono text-xs tracking-[0.14em] uppercase text-ivory hover:text-tungsten underline underline-offset-4 transition-colors"
          >
            Book a shoot like this &rarr;
          </button>
        </div>
      </div>
    </div>
  `;
}

/**
 * Shared 6-field Inquiry form card (used on index.html and book.html).
 */
export function renderInquiryFormCard() {
  return `
    <div class="crop-mark rounded-card bg-slate-night/70 border border-dusk-blue p-6 sm:p-8">
      <form id="inquiry-form" class="space-y-5" novalidate>
        <input type="text" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="inquiry-name" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">Name</label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              required
              placeholder="Maya Lin"
              class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory placeholder:text-fog/50 focus:border-ember focus:outline-none"
            />
          </div>
          <div>
            <label for="inquiry-email" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">Email</label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              required
              placeholder="maya@example.com"
              class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory placeholder:text-fog/50 focus:border-ember focus:outline-none"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="inquiry-category" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">Category</label>
            <select
              id="inquiry-category"
              name="category"
              required
              class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory focus:border-ember focus:outline-none"
            >
              <option value="weddings">Weddings</option>
              <option value="portraits">Portraits</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>
          <div>
            <label for="inquiry-package" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">Package (Optional)</label>
            <input
              id="inquiry-package"
              name="package"
              type="text"
              placeholder="Signature, Half-Day, or unsure"
              class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory placeholder:text-fog/50 focus:border-ember focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label for="inquiry-date" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">Date</label>
          <input
            id="inquiry-date"
            name="date"
            type="date"
            required
            class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory focus:border-ember focus:outline-none [color-scheme:dark]"
          />
          <p id="date-availability-status" class="mt-1.5 font-mono text-[11px] text-fog" aria-live="polite"></p>
        </div>

        <div>
          <label for="inquiry-notes" class="block font-mono text-[11px] tracking-[0.16em] uppercase text-horizon mb-2">A few words about the day</label>
          <textarea
            id="inquiry-notes"
            name="notes"
            rows="4"
            placeholder="Location, atmosphere, or whether you are considering film."
            class="w-full rounded-btn bg-midnight border border-dusk-blue px-4 py-3 text-sm text-ivory placeholder:text-fog/50 focus:border-ember focus:outline-none resize-y"
          ></textarea>
        </div>

        <button
          id="inquiry-submit"
          type="submit"
          class="bg-ember hover:bg-tungsten hover:text-charcoal text-ivory font-mono text-xs font-medium tracking-[0.16em] uppercase px-6 py-3.5 rounded-btn transition-colors"
        >
          Check Your Date
        </button>

        <div id="inquiry-feedback" class="hidden" role="status" aria-live="polite"></div>
      </form>
    </div>
  `;
}
