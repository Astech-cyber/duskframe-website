import { qs } from "../utils/dom.js";
import { renderHeader, renderFooter, renderInquiryFormCard } from "../utils/templates.js";
import { initNavbar } from "../modules/navbar.js";
import { initFaq } from "../modules/faq.js";
import { initInquiryForm } from "../modules/inquiryForm.js";

document.addEventListener("DOMContentLoaded", () => {
  const headerMount = qs("#header-mount");
  if (headerMount) headerMount.innerHTML = renderHeader("book", false);

  const inquiryMount = qs("#inquiry-form-mount");
  if (inquiryMount) inquiryMount.innerHTML = renderInquiryFormCard();

  const footerMount = qs("#footer-mount");
  if (footerMount) footerMount.innerHTML = renderFooter();

  initNavbar();
  initFaq();
  initInquiryForm();
});
