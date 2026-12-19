/**
 * Wikimedia Commons yordamchi funksiyalari (rasm va video qidirish / yuklash).
 * Faqat ochiq litsenziyalar (CC BY, CC BY-SA, CC0, Public domain) tanlanadi.
 */
const API = "https://commons.wikimedia.org/w/api.php";
const UA = "PlaneSiteMediaFetcher/1.0 (educational project)";

export async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`;
  let last = "";
  for (let i = 0; i < 12; i++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) {
      const json = await res.json();
      if (!json.error) return json;
      last = json.error.code;
    }
    await new Promise((r) => setTimeout(r, 5000 + 3000 * i));
  }
  throw new Error(`API xato (${last}): ${url}`);
}

const strip = (s = "") => s.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, " ").trim();
export const OPEN_LICENSE = /^(CC BY(-SA)? [0-9.]+|CC0|Public domain|PD|CC BY(-SA)?$)/i;
const BAD = /interior|cockpit|cabin|seat|logo|diagram|drawing|map|model|toy|lego|museum interior|poster|stamp|wreck|crash|accident|engine only|simulator|screenshot|flag|livery proposal/i;

export function toCandidate(page) {
  const ii = page.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata || {};
  return {
    title: page.title,
    index: page.index ?? 0,
    mime: ii.mime,
    width: ii.width,
    height: ii.height,
    duration: ii.duration,
    url: ii.url,
    thumb: ii.thumburl,
    page: ii.descriptionurl,
    license: m.LicenseShortName?.value || "",
    author: strip(m.Artist?.value) || "Noma'lum muallif",
    desc: strip(m.ImageDescription?.value).slice(0, 140),
  };
}

export async function search(query, { ns = 6, limit = 40, thumb = 1600 } = {}) {
  const data = await api({
    action: "query",
    generator: "search",
    gsrnamespace: String(ns),
    gsrsearch: query,
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata|mediatype",
    iiextmetadatafilter: "LicenseShortName|Artist|ImageDescription",
    iiurlwidth: String(thumb),
  });
  return (data.query?.pages || []).map(toCandidate).filter(Boolean).sort((a, b) => a.index - b.index);
}

export function okImage(c, { minWidth = 1600 } = {}) {
  return (
    c.mime === "image/jpeg" &&
    c.width >= minWidth &&
    c.height / c.width > 0.5 &&
    c.height / c.width < 0.8 &&
    OPEN_LICENSE.test(c.license) &&
    !BAD.test(c.title)
  );
}

export async function download(url, file) {
  const { writeFile, mkdir } = await import("node:fs/promises");
  const path = await import("node:path");
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, Buffer.from(await res.arrayBuffer()));
      return;
    }
    await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
  }
  throw new Error("Yuklab bo'lmadi: " + url);
}
