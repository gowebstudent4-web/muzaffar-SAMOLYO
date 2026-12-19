# Osmon Egalari — samolyotlar haqida premium veb-sayt

Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + GSAP (ScrollTrigger).
Til: **o'zbekcha** (lotin). Dizayn: qorong'i, kinematografik, bitta accent rang (amber).

## Ishga tushirish

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production
npm run typecheck
```

Ixtiyoriy: `NEXT_PUBLIC_SITE_URL=https://sizning-domen.uz` — sitemap, canonical va OpenGraph havolalari uchun.

## Sahifalar va bo'limlar

| Joy | Fayl |
| --- | --- |
| Preloader (samolyot uchib o'tadi) | `components/layout/Preloader.tsx` |
| Navbar + mobil menyu | `components/layout/Navbar.tsx` |
| Hero (YouTube edit fon, parallax) | `components/sections/Hero.tsx` |
| Katalog (16 ta samolyot, filtr + qidiruv) | `components/sections/Catalog.tsx` |
| Detal sahifa `/planes/[slug]` | `app/planes/[slug]/page.tsx` |
| «Samolyot qanday uchadi?» (4 kuch, GSAP ScrollTrigger) | `components/sections/HowItFlies.tsx` |
| Aviatsiya tarixi (gorizontal timeline, pin) | `components/sections/Timeline.tsx` |
| Rekordlar (count-up) | `components/sections/Records.tsx` |
| Video galereya + lightbox | `components/sections/VideoGallery.tsx` |
| Footer, «tepaga» tugmasi, scroll-samolyot | `components/layout/*` |

## Yangi samolyot qo'shish

Hammasi **`data/planes.ts`** da. Massivga yangi obyekt qo'shing (mavjudidan nusxa oling) —
katalog kartasi, detal sahifa, sitemap va SEO avtomatik paydo bo'ladi.

```ts
{
  slug: "boeing-737",                       // URL: /planes/boeing-737
  name: "Boeing 737 MAX 8",
  manufacturer: "Boeing",
  type: "Tor fyuzelyajli yo'lovchi samolyoti",
  categories: ["passenger"],                // birinchisi asosiy; "passenger" | "military" | "cargo" | "historical"
  country: "AQSH",
  tagline: "…", description: "…",
  specs: { length, wingspan, speed, speedKind, range, ceiling, capacity, capacityUnit, firstFlight },
  facts: ["…", "…"],
  images: img("boeing-737", "Boeing 737", ["alt 1", "alt 2", "alt 3"]),
  videos: PLANE_VIDEOS["boeing-737"],       // data/videos.ts da YouTube ID'lar
}
```

Boshqa ma'lumotlar: `data/timeline.ts` (tarix), `data/records.ts` (rekordlar), `data/videos.ts` (video galereya).

## Media

**Rasmlar** — barchasi haqiqiy fotosuratlar (Wikimedia Commons, faqat CC BY / CC BY-SA / CC0 / Public domain).
Har bir samolyot uchun 3 ta rasm: `public/images/planes/<slug>-1.jpg … -3.jpg` (1600×1000). Hero fon rasmi va OG rasmi (`public/og.jpg`)
ham haqiqiy foto (B-2 Spirit, USAF — public domain). Rasmlar `next/image` orqali AVIF/WebP ga o'tadi, lazy-load va blur placeholder bilan chiqadi.
Mualliflar ro'yxati `data/credits.json` da va saytdagi **/credits** sahifasida ko'rsatiladi.

Rasmni almashtirish yoki yangi samolyot uchun rasm topish:

```bash
node scripts/curate.mjs pool <slug> "qidiruv 1|qidiruv 2" 1600   # nomzodlar kontakt-listi (SHEET_DIR papkasiga)
node scripts/curate.mjs pick <slug> 3,7,1                         # tanlanganlarni yuklab, credits.json ni yangilaydi
node scripts/fetch-images.mjs                                     # barcha samolyotlar uchun avtomatik tanlash (qayta ishga tushirsa davom etadi)
```

**Videolar** — yuklab olinmaydi, YouTube'dan rasmiy pleyer (youtube-nocookie) orqali ko'rsatiladi:

- Hero fon: `HERO_EDIT` (`data/videos.ts`) — barcha samolyotlar bir edit'da; ovozsiz va takrorlanuvchi fon, tugma orqali esa ovoz bilan to'liq oynada ochiladi.
  `prefers-reduced-motion` yoqilgan bo'lsa yoki hero ekrandan chiqsa fon videosi yuklanmaydi/o'chiriladi.
- Har bir samolyot sahifasi: `PLANE_VIDEOS["<slug>"]` — 3–4 ta video (katta pleyer + ro'yxat).
- Bosh sahifadagi galereya: `galleryVideos`.

Yangi video qo'shish: YouTube havolasidagi `v=` dan keyingi ID'ni `data/videos.ts` ga yozing. Kanal nomi saytda ko'rsatiladi.

### Kreditlar va litsenziyalar

- Fotosuratlar: har biri uchun muallif, litsenziya va manba havolasi `/credits` sahifasida (CC BY / BY-SA talabi).
- Videolar: mualliflariga tegishli, faqat YouTube pleyeri orqali ko'rsatiladi; /credits sahifasida kanal nomlari berilgan.

## Texnik eslatmalar

- **Animatsiyalar:** Framer Motion (fade-in, parallax, tilt, count-up, lightbox) va GSAP ScrollTrigger («4 kuch» qadamlari, gorizontal timeline pin).
  Faqat `transform`/`opacity` animatsiya qilinadi.
- **`prefers-reduced-motion`:** Framer Motion `MotionConfig reducedMotion="user"`; GSAP `matchMedia`; CSS animatsiyalar o'chiriladi;
  timeline oddiy gorizontal scrollga o'tadi; hero fon videosi yuklanmaydi.
- **Accessibility:** skip-link, klaviatura navigatsiyasi (menyu, galereya ← →, lightbox Esc/← →, fokus tuzoqi), `aria-*`, alt matnlar, jadvalda `scope`.
- **SEO:** metadata + OpenGraph + Twitter, `sitemap.xml`, `robots.txt`, JSON-LD (WebSite, BreadcrumbList), har bir samolyot uchun alohida meta.
- **Three.js:** ixtiyoriy talab edilgan edi; 60fps va Lighthouse maqsadi uchun 3D model o'rniga yengil SVG samolyot ishlatildi.
  Kerak bo'lsa `@react-three/fiber` bilan `components/` ichiga alohida komponent qo'shish mumkin.
