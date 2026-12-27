import { qs } from "../utils/dom.js";
import { renderHeader, renderFooter } from "../utils/templates.js";
import { initNavbar } from "../modules/navbar.js";
import { initPackages } from "../modules/packages.js";

document.addEventListener("DOMContentLoaded", async () => {
  const headerMount = qs("#header-mount");
  if (headerMount) headerMount.innerHTML = renderHeader("packages", false);

  const footerMount = qs("#footer-mount");
  if (footerMount) footerMount.innerHTML = renderFooter();

  initNavbar();
  await initPackages({ showAllCategories: true });
});
