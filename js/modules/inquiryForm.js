import { qs } from "../utils/dom.js";
import { checkDateAvailability, submitInquiry } from "../services/api.js";

/**
 * Inquiry & Date Availability form controller.
 */
export function initInquiryForm() {
  const form = qs("#inquiry-form");
  if (!form) return;

  const categorySelect = qs("#inquiry-category", form);
  const packageInput = qs("#inquiry-package", form);
  const dateInput = qs("#inquiry-date", form);
  const dateStatus = qs("#date-availability-status", form);
  const feedbackEl = qs("#inquiry-feedback", form);
  const submitBtn = qs("#inquiry-submit", form);

  const prefill = (category, pkgName = "") => {
    if (category && categorySelect) {
      const normalized = category.toLowerCase();
      const match = Array.from(categorySelect.options).find(
        (opt) => opt.value.toLowerCase() === normalized
      );
      if (match) categorySelect.value = match.value;
    }
    if (pkgName && packageInput) {
      packageInput.value = pkgName;
    }
  };

  // Prefill from URL query params if present (?category=weddings&package=Signature)
  const params = new URLSearchParams(window.location.search);
  if (params.get("category") || params.get("package")) {
    prefill(params.get("category"), params.get("package"));
  }

  // Live date availability check against backend API
  dateInput?.addEventListener("change", async () => {
    const val = dateInput.value;
    if (!val || !dateStatus) {
      if (dateStatus) dateStatus.textContent = "";
      return;
    }

    dateStatus.textContent = "Checking studio calendar...";
    dateStatus.className = "mt-1.5 font-mono text-[11px] text-fog";

    try {
      const res = await checkDateAvailability(val);
      dateStatus.textContent = res.message;
      dateStatus.className = res.available
        ? "mt-1.5 font-mono text-[11px] text-horizon"
        : "mt-1.5 font-mono text-[11px] text-tungsten";
    } catch {
      dateStatus.textContent = "";
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!feedbackEl || !submitBtn) return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      category: String(formData.get("category") || "").trim(),
      package: String(formData.get("package") || "").trim(),
      date: String(formData.get("date") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
      website: String(formData.get("website") || "").trim()
    };

    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = "SENDING...";
    feedbackEl.className = "hidden";

    try {
      const result = await submitInquiry(payload);
      feedbackEl.textContent = `${result.message} Reference: ${result.reference}.`;
      feedbackEl.className =
        "mt-4 p-4 rounded-btn bg-dusk-blue/40 border border-horizon/40 text-ivory text-sm";
      form.reset();
      if (dateStatus) dateStatus.textContent = "";
    } catch (err) {
      feedbackEl.textContent = err.message || "Could not send inquiry. Please try again.";
      feedbackEl.className =
        "mt-4 p-4 rounded-btn bg-ember/20 border border-ember text-ivory text-sm";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });

  return { prefill };
}
