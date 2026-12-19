/**
 * Qo'lda saralash uchun asbob.
 *   node scripts/curate.mjs pool <slug> "<qidiruv>" [minWidth]   -> nomzodlar kontakt-listini yaratadi
 *   node scripts/curate.mjs pick <slug> 3,7,1                    -> tanlangan raqamlarni yuklab, <slug>-1..3.jpg ga yozadi
 * Kontakt-list: SHEET_DIR (default: scripts/.pool/) papkasiga yoziladi.
 */
import sharp from "sharp";
import { readFile, writeFile, mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { api, search, okImage, download, toCandidate } from "./commons.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POOL = path.join(ROOT, "scripts", ".pool");
const OUT = path.join(ROOT, "public", "images", "planes");
const CREDITS = path.join(ROOT, "data", "credits.json");
const SHEET_DIR = process.env.SHEET_DIR || POOL;
const [, , cmd, slug, arg, minArg] = process.argv;
await mkdir(POOL, { recursive: true });
await mkdir(SHEET_DIR, { recursive: true });

const WATERMARK = /teeny|watermark|collection|diecast|toy|model|fire|failure|crash|emergency|museum|hangar|geograph|flight deck|info|cockpit|interior|memorial|display|replica/i;

if (cmd === "pool") {
  const queries = arg.split("|");
  const seen = new Set();
  let list = [];
  if (process.env.TITLES) {
    const data = await api({
      action: "query", titles: arg, prop: "imageinfo",
      iiprop: "url|size|mime|extmetadata|mediatype", iiextmetadatafilter: "LicenseShortName|Artist|ImageDescription", iiurlwidth: "1600",
    });
    list = (data.query?.pages || []).map(toCandidate).filter(Boolean);
    queries.length = 0;
  }
  for (const q of queries) {
    const res = await search(`${q} filetype:bitmap`, { limit: 50 });
    for (const c of res) if (okImage(c, { minWidth: Number(minArg) || 1600 }) && !WATERMARK.test(c.title) && !seen.has(c.title)) { seen.add(c.title); list.push(c); }
    await new Promise((r) => setTimeout(r, 1500));
  }
  list = list.slice(0, 16);
  await writeFile(path.join(POOL, `${slug}.json`), JSON.stringify(list, null, 2));
  const W = 400, H = 250;
  const tiles = [];
  for (let i = 0; i < list.length; i++) {
    const tmp = path.join(POOL, `.t${i}.bin`);
    let base;
    try {
      await download(list[i].thumb || list[i].url, tmp);
      base = await sharp(tmp).resize(W, H, { fit: "cover" }).toBuffer();
      await unlink(tmp);
    } catch {
      base = await sharp({ create: { width: W, height: H, channels: 3, background: "#222" } }).jpeg().toBuffer();
    }
    const label = Buffer.from(`<svg width="${W}" height="${H}"><rect x="0" y="0" width="58" height="44" fill="#000" fill-opacity=".75"/><text x="10" y="33" font-size="30" font-family="Arial" font-weight="700" fill="#ffa640">${i}</text></svg>`);
    tiles.push({ input: await sharp(base).composite([{ input: label }]).toBuffer(), left: (i % 4) * W, top: Math.floor(i / 4) * H });
  }
  const rows = Math.ceil(list.length / 4);
  await sharp({ create: { width: W * 4, height: H * rows, channels: 3, background: "#000" } }).composite(tiles).jpeg({ quality: 70 }).toFile(path.join(SHEET_DIR, `${slug}.jpg`));
  list.forEach((c, i) => console.log(i, c.title.replace("File:", ""), `[${c.license}]`));
} else if (cmd === "pick") {
  const list = JSON.parse(await readFile(path.join(POOL, `${slug}.json`), "utf8"));
  const picks = arg.split(",").map(Number);
  const credits = JSON.parse(await readFile(CREDITS, "utf8").catch(() => "{}"));
  credits[slug] = [];
  for (let k = 0; k < picks.length; k++) {
    const c = list[picks[k]];
    const tmp = path.join(POOL, `.p${k}.bin`);
    await download(c.thumb || c.url, tmp);
    await sharp(tmp).resize(1600, 1000, { fit: "cover", position: "attention" }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, `${slug}-${k + 1}.jpg`));
    await unlink(tmp);
    credits[slug].push({ file: `planes/${slug}-${k + 1}.jpg`, title: c.title.replace(/^File:/, ""), author: c.author, license: c.license, source: c.page });
    console.log(`${slug}-${k + 1}: ${c.title}`);
  }
  await writeFile(CREDITS, JSON.stringify(credits, null, 2));
}
