/**
 * Haqiqiy samolyot fotosuratlarini Wikimedia Commons dan yuklaydi (faqat ochiq litsenziyalar)
 * va 1600×1000 JPG qilib public/images/planes/ ga yozadi. Mualliflar data/credits.json ga saqlanadi.
 *
 *   node scripts/fetch-images.mjs            # hammasi
 *   node scripts/fetch-images.mjs il-76      # faqat bitta samolyot
 *
 * `PICKS` ga aniq fayl nomlarini yozib, tanlovni qo'lda boshqarish mumkin.
 */
import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { search, okImage, download } from "./commons.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "images", "planes");
const CREDITS = path.join(ROOT, "data", "credits.json");

// slug -> qidiruv so'rovlari, minimal kenglik
const PLANES = {
  "boeing-747": { q: ["Boeing 747-8 Intercontinental in flight", "Boeing 747-8 landing"], min: 1600 },
  "boeing-777": { q: ["Boeing 777-300ER in flight", "Boeing 777-300ER landing"], min: 1600 },
  "boeing-787": { q: ["Boeing 787-9 Dreamliner in flight", "Boeing 787-9 landing"], min: 1600 },
  "airbus-a320": { q: ["Airbus A320neo in flight", "Airbus A320neo landing"], min: 1600 },
  "airbus-a350": { q: ["Airbus A350-1000 in flight", "Airbus A350 landing"], min: 1600 },
  "airbus-a380": { q: ["Airbus A380 in flight", "Airbus A380 landing"], min: 1600 },
  "cessna-172": { q: ["Cessna 172 Skyhawk in flight", "Cessna 172 flying"], min: 1600 },
  "f-22-raptor": { q: ["F-22 Raptor in flight", "F-22 Raptor flying"], min: 1600 },
  "sr-71-blackbird": { q: ["SR-71 Blackbird in flight", "Lockheed SR-71 flying"], min: 1400 },
  "b-2-spirit": { q: ["B-2 Spirit in flight", "B-2 Spirit bomber flying"], min: 1600 },
  "an-225-mriya": { q: ["Antonov An-225 Mriya in flight", "Antonov An-225 landing"], min: 1600 },
  "il-76": { q: ["Ilyushin Il-76 in flight", "Ilyushin Il-76 landing"], min: 1600 },
  "c-17-globemaster": { q: ["C-17 Globemaster III in flight", "C-17 Globemaster III flying"], min: 1600 },
  concorde: { q: ["Concorde in flight", "Concorde British Airways landing"], min: 1200 },
  "wright-flyer": { q: ["Wright Flyer first flight 1903", "Wright Flyer 1903 Kitty Hawk"], min: 1600 },
  "douglas-dc-3": { q: ["Douglas DC-3 in flight", "Douglas DC-3 flying"], min: 1600 },
};

const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const credits = JSON.parse(await readFile(CREDITS, "utf8").catch(() => "{}"));
await mkdir(OUT, { recursive: true });

const family = (t) => t.replace(/^File:/, "").replace(/[0-9_()-]+/g, " ").split(/\s+/).slice(0, 3).join(" ").toLowerCase();

for (const [slug, cfg] of Object.entries(PLANES)) {
  if (only && only !== slug) continue;
  if (!only && credits[slug]?.length === 3) {
    console.log(`${slug}: tayyor, o'tkazib yuborildi`);
    continue;
  }
  try {
  const seen = new Set();
  const pool = [];
  for (const q of cfg.q) {
    const res = await search(`${q} filetype:bitmap`);
    for (const c of res) if (okImage(c, { minWidth: cfg.min }) && !seen.has(c.title)) { seen.add(c.title); pool.push(c); }
    await sleep(1200);
  }
  // Rang-barang bo'lishi uchun bir oiladagi (bir xil samolyot/seriya) rasmlardan ko'pi bilan 1 ta
  const picked = [];
  const fams = new Set();
  for (const c of pool) {
    const f = family(c.title);
    if (fams.has(f)) continue;
    fams.add(f);
    picked.push(c);
    if (picked.length === 3) break;
  }
  for (const c of pool) {
    if (picked.length === 3) break;
    if (!picked.includes(c)) picked.push(c);
  }
  console.log(`\n${slug}: ${pool.length} nomzod, ${picked.length} tanlandi`);
  credits[slug] = [];
  for (let i = 0; i < picked.length; i++) {
    const c = picked[i];
    const tmp = path.join(OUT, `.tmp-${slug}-${i}.bin`);
    await download(c.thumb || c.url, tmp);
    const file = path.join(OUT, `${slug}-${i + 1}.jpg`);
    await sharp(tmp).resize(1600, 1000, { fit: "cover", position: "attention" }).jpeg({ quality: 78, mozjpeg: true }).toFile(file);
    const { unlink } = await import("node:fs/promises");
    await unlink(tmp);
    credits[slug].push({ file: `planes/${slug}-${i + 1}.jpg`, title: c.title.replace(/^File:/, ""), author: c.author, license: c.license, source: c.page });
    console.log(`  ${i + 1}. ${c.title} [${c.license}]`);
    await sleep(600);
  }
  await writeFile(CREDITS, JSON.stringify(credits, null, 2));
  } catch (e) {
    console.log(`  XATO ${slug}: ${e.message.slice(0, 80)} — keyingi ishga tushirishda qayta uriniladi`);
    delete credits[slug];
  }
}
console.log("\nTayyor.");
