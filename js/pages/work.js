import { qs } from "../utils/dom.js";
import { renderHeader, renderFooter, renderLightboxModal } from "../utils/templates.js";
import { initNavbar } from "../modules/navbar.js";
import { createLightbox } from "../modules/lightbox.js";
import { initGallery } from "../modules/gallery.js";

document.addEventListener("DOMContentLoaded", async () => {
  const headerMount = qs("#header-mount");
  if (headerMount) headerMount.innerHTML = renderHeader("work", false);

  const footerMount = qs("#footer-mount");
  if (footerMount) footerMount.innerHTML = renderFooter();

  const lightboxMount = qs("#lightbox-mount");
  if (lightboxMount) lightboxMount.innerHTML = renderLightboxModal();

  initNavbar();

  const lightbox = createLightbox({
    onBookCategory: (category) => {
      window.location.href = `book.html?category=${encodeURIComponent(category)}`;
    }
  });

  await initGallery({ lightbox, initialLimit: 24 });
});
