export function formatDate(date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatMoney(amount) {
  return amount.toLocaleString("ru-RU") + " ₸";
}

// <input type="date"> needs the date as "YYYY-MM-DD".
export function toInputDate(date) {
  return date.toISOString().slice(0, 10);
}

// The toi counts as passed only from the next day, on its own day it is still upcoming.
export function isPassed(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}
