/**
 * Wikimedia Commons dan ochiq litsenziyali samolyot videolarini qidiradi (ro'yxat chiqaradi).
 *   node scripts/find-videos.mjs "airplane takeoff"
 */
import { api, OPEN_LICENSE } from "./commons.mjs";

const q = process.argv[2] || "airplane";
const strip = (s = "") => s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const data = await api({
  action: "query",
  generator: "search",
  gsrnamespace: "6",
  gsrsearch: `${q} filetype:video`,
  gsrlimit: "25",
  prop: "videoinfo",
  viprop: "url|size|duration|extmetadata|derivatives|mime",
  viextmetadatafilter: "LicenseShortName|Artist",
});
const pages = (data.query?.pages || []).sort((a, b) => a.index - b.index);
for (const p of pages) {
  const v = p.videoinfo?.[0];
  if (!v) continue;
  const lic = v.extmetadata?.LicenseShortName?.value || "";
  const ders = (v.derivatives || []).map((d) => `${d.height}p:${d.type.split(";")[0].replace("video/", "")}`).join(" ");
  console.log(`${OPEN_LICENSE.test(lic) ? "OK " : "-- "}${Math.round(v.duration || 0)}s ${v.width}x${v.height} ${lic} | ${p.title} | ${ders}`);
}
