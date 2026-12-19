export const SITE_NAME = "Osmon Egalari";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Barcha rasmlar uchun umumiy kichik xira (blur) placeholder: chuqur ko'k gradient. */
export const BLUR_DATA_URL =
  "data:image/svg+xml," +
  "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 5'%3E%3Cdefs%3E" +
  "%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E" +
  "%3Cstop offset='0' stop-color='%230a1328'/%3E%3Cstop offset='1' stop-color='%23182a52'/%3E" +
  "%3C/linearGradient%3E%3C/defs%3E%3Crect width='8' height='5' fill='url(%23g)'/%3E%3C/svg%3E";

/** 12345.6 -> "12 345,6" (server va brauzerda bir xil chiqadi — hydration muammosiz). */
export function formatNumber(value: number, decimals?: number): string {
  const d = decimals ?? (Number.isInteger(value) ? 0 : value < 10 ? 2 : 1);
  const [int, frac] = Math.abs(value).toFixed(d).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const sign = value < 0 ? "-" : "";
  return frac ? `${sign}${grouped},${frac}` : `${sign}${grouped}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
