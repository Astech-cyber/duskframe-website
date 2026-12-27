/**
 * Client-side data & inquiry service for duskframe.
 */

import { BOOKED_DATES, PORTFOLIO_DATA, PACKAGES_DATA } from "../data/studioData.js";

const LOCAL_STORAGE_KEY = "duskframe_inquiries";

export async function fetchPortfolio(category = "all") {
  const items =
    category && category !== "all"
      ? PORTFOLIO_DATA.filter((item) => item.category === category.toLowerCase())
      : PORTFOLIO_DATA;
  return { count: items.length, items };
}

export async function fetchPackages(category = "") {
  if (category && PACKAGES_DATA[category]) {
    return {
      category,
      tiers: PACKAGES_DATA[category],
      addons: PACKAGES_DATA.addons
    };
  }
  return PACKAGES_DATA;
}

export async function checkDateAvailability(date) {
  const conflict = BOOKED_DATES.find((b) => b.date === date);
  if (conflict) {
    return {
      date,
      available: false,
      message: `That date is already held for a ${conflict.category} commission (${conflict.location}).`
    };
  }
  return {
    date,
    available: true,
    message: "Date is open. We reply within 24 hours with a tailored timeline."
  };
}

export async function submitInquiry(payload) {
  if (payload.website) {
    return { status: "ok", reference: "DF-IGNORED", message: "Received." };
  }
  if (!payload.name || !payload.email || !payload.category || !payload.date) {
    throw new Error("Name, email, category, and preferred date are required.");
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email)) {
    throw new Error("Please enter a valid email address.");
  }

  const reference = `DF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const record = { ...payload, reference, createdAt: new Date().toISOString() };
  const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
  existing.push(record);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing));

  return {
    status: "received",
    reference,
    message: `Thank you, ${payload.name}. We received your inquiry for ${payload.date} and will reply to ${payload.email} within 24 hours.`,
    inquiry: record
  };
}
