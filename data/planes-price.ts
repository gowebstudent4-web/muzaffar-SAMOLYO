/**
 * Samolyotlarning TAXMINIY narxi (AQSH dollarida). Manbalar turlicha: ro'yxat narxi, bitta nusxaning
 * ishlab chiqarish qiymati yoki o'sha davrdagi narx — shuning uchun `kind` bilan ajratilgan.
 * Raqamlar yaxlitlangan va faqat tanishuv uchun; aniq shartnoma narxlari odatda ancha past bo'ladi.
 */
export type PriceKind = "list" | "unit" | "historic";

export const USD_TO_UZS = 12_000; // taxminiy kurs

export const PLANE_PRICES: Record<string, { usd: number; kind: PriceKind }> = {
  "boeing-747": { usd: 418_000_000, kind: "list" },
  "boeing-777": { usd: 375_000_000, kind: "list" },
  "boeing-787": { usd: 292_000_000, kind: "list" },
  "airbus-a320": { usd: 110_000_000, kind: "list" },
  "airbus-a350": { usd: 366_000_000, kind: "list" },
  "airbus-a380": { usd: 446_000_000, kind: "list" },
  "cessna-172": { usd: 450_000, kind: "list" },
  "f-22-raptor": { usd: 150_000_000, kind: "unit" },
  "sr-71-blackbird": { usd: 34_000_000, kind: "historic" },
  "b-2-spirit": { usd: 737_000_000, kind: "unit" },
  "an-225-mriya": { usd: 250_000_000, kind: "unit" },
  "il-76": { usd: 40_000_000, kind: "unit" },
  "c-17-globemaster": { usd: 218_000_000, kind: "unit" },
  concorde: { usd: 65_000_000, kind: "historic" },
  "wright-flyer": { usd: 1_000, kind: "historic" },
  "douglas-dc-3": { usd: 79_000, kind: "historic" },
};

/** 5 040 000 000 000 → "5,0 trln so'm" / "5,0 трлн сум" */
export function formatUzs(usd: number, lang: "uz" | "ru"): string {
  const v = usd * USD_TO_UZS;
  const units =
    lang === "uz"
      ? { t: "trln", b: "mlrd", m: "mln", cur: "so'm" }
      : { t: "трлн", b: "млрд", m: "млн", cur: "сум" };
  const n = (x: number) => (x >= 100 ? Math.round(x) : Math.round(x * 10) / 10).toString().replace(".", ",");
  if (v >= 1e12) return `${n(v / 1e12)} ${units.t} ${units.cur}`;
  if (v >= 1e9) return `${n(v / 1e9)} ${units.b} ${units.cur}`;
  if (v >= 1e6) return `${n(v / 1e6)} ${units.m} ${units.cur}`;
  return `${Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${units.cur}`;
}
