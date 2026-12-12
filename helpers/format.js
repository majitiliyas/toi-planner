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
