import { qs } from "./utils/dom.js";
import {
  HERO_PREVIEW_CARDS,
  HERO_STARTING_RATES,
  ETHOS_STATS,
  PROCESS_STEPS,
  TESTIMONIALS
} from "./data/studioData.js";
import {
  renderHeader,
  renderMarqueeStrip,
  renderProcessStep,
  renderTestimonialCard,
  renderFooter,
  renderLightboxModal,
  renderInquiryFormCard
} from "./utils/templates.js";
import { initNavbar } from "./modules/navbar.js";
import { initHeroSlideshow } from "./modules/heroSlideshow.js";
import { createLightbox } from "./modules/lightbox.js";
import { initGallery } from "./modules/gallery.js";
import { initPackages } from "./modules/packages.js";
import { initFaq } from "./modules/faq.js";
import { initInquiryForm } from "./modules/inquiryForm.js";

function mountStaticSections() {
  const headerMount = qs("#header-mount");
  if (headerMount) headerMount.innerHTML = renderHeader("home", true);

  const marqueeMount = qs("#marquee-mount");
  if (marqueeMount) marqueeMount.innerHTML = renderMarqueeStrip();

  const heroRatesMount = qs("#hero-rates");
  if (heroRatesMount) {
    heroRatesMount.innerHTML = HERO_STARTING_RATES.map(
      (r) => `
        <a href="${r.href}" class="flex items-center justify-between gap-4 py-3.5 px-5 border-b border-dusk-blue/60 last:border-b-0 hover:bg-dusk-blue/25 transition-colors group">
          <div>
            <div class="font-mono text-[11px] tracking-[0.16em] uppercase text-tungsten">${r.category}</div>
            <div class="text-xs text-fog mt-0.5">${r.detail}</div>
          </div>
          <div class="font-display font-semibold text-xl sm:text-2xl text-ivory group-hover:text-tungsten transition-colors shrink-0">
            ${r.price}
          </div>
        </a>
      `
    ).join("");
  }

  const heroCollageMount = qs("#hero-collage");
  if (heroCollageMount) {
    const [topLeft, rightTall, bottomWide] = HERO_PREVIEW_CARDS;
    heroCollageMount.innerHTML = `
      <div class="grid grid-cols-2 gap-4">
        <a href="work.html#work-${topLeft.category}" class="crop-mark rounded-card overflow-hidden border border-dusk-blue bg-slate-night hover:border-ember transition-colors block">
          <img src="${topLeft.src}" alt="${topLeft.alt}" class="w-full h-56 sm:h-64 object-cover" />
        </a>
        <a href="work.html#work-${rightTall.category}" class="crop-mark rounded-card overflow-hidden border border-ember/80 bg-slate-night hover:border-tungsten transition-colors block">
          <img src="${rightTall.src}" alt="${rightTall.alt}" class="w-full h-56 sm:h-64 object-cover" />
        </a>
        <a href="work.html#work-${bottomWide.category}" class="col-span-2 crop-mark rounded-card overflow-hidden border border-dusk-blue bg-slate-night hover:border-ember transition-colors block">
          <img src="${bottomWide.src}" alt="${bottomWide.alt}" class="w-full h-52 sm:h-60 object-cover" />
        </a>
      </div>
    `;
  }

  const statsMount = qs("#ethos-stats");
  if (statsMount) {
    statsMount.innerHTML = ETHOS_STATS.map(
      (stat) => `
        <div>
          <div class="font-display font-semibold text-2xl sm:text-3xl text-ember">${stat.value}</div>
          <div class="font-mono text-[10px] tracking-[0.16em] uppercase text-charcoal/70 mt-1">${stat.label}</div>
        </div>
      `
    ).join("");
  }

  const processMount = qs("#process-steps");
  if (processMount) {
    processMount.innerHTML = PROCESS_STEPS.map(renderProcessStep).join("");
  }

  const testimonialsMount = qs("#testimonials-grid");
  if (testimonialsMount) {
    testimonialsMount.innerHTML = TESTIMONIALS.map(renderTestimonialCard).join("");
  }

  const inquiryMount = qs("#inquiry-form-mount");
  if (inquiryMount) inquiryMount.innerHTML = renderInquiryFormCard();

  const footerMount = qs("#footer-mount");
  if (footerMount) footerMount.innerHTML = renderFooter();

  const lightboxMount = qs("#lightbox-mount");
  if (lightboxMount) lightboxMount.innerHTML = renderLightboxModal();
}

document.addEventListener("DOMContentLoaded", async () => {
  mountStaticSections();
  initNavbar();
  initHeroSlideshow();
  initFaq();

  const inquiryController = initInquiryForm();
  const scrollToInquiry = (category, pkgName = "") => {
    inquiryController?.prefill(category, pkgName);
    qs("#inquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const lightbox = createLightbox({
    onBookCategory: (category) => scrollToInquiry(category)
  });

  await Promise.all([
    initGallery({ lightbox, initialLimit: 12 }),
    initPackages({ onChoosePackage: scrollToInquiry })
  ]);
});
