/**
 * Videolar YouTube'dan to'g'ridan-to'g'ri ulanadi (yuklab olinmaydi) — havola orqali.
 * Yangi video qo'shish: YouTube havolasidagi `v=` dan keyingi ID'ni `id` ga yozing.
 * Barcha videolar mualliflariga tegishli; saytda faqat rasmiy YouTube pleyeri orqali ko'rsatiladi.
 */
export interface YouTubeVideo {
  /** YouTube video ID (watch?v= dan keyingi qism) */
  id: string;
  title: string;
  /** Kanal (muallif) nomi */
  channel: string;
}

export interface GalleryVideo extends YouTubeVideo {
  description: string;
}

export const ytWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const ytThumb = (id: string, size: "maxresdefault" | "hqdefault" | "mqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;

/** Bosh sahifa (hero) uchun — barcha samolyotlar bir rolikda */
export const HERO_EDIT: YouTubeVideo = {
  id: "pXbGpC7gYeY",
  title: "Best of Aviation — samolyotlar edit 4K",
  channel: "HR CREATIVE",
};

/** Har bir samolyot sahifasidagi videolar (slug bo'yicha) */
export const PLANE_VIDEOS: Record<string, YouTubeVideo[]> = {
  "boeing-747": [
    { id: "E7TeUqAMqYs", title: "747-8: Dulles aeroportidan to'liq uchish (kokpitdan)", channel: "Paul Stewart 2nd channel" },
    { id: "sAJdx43Xs9U", title: "Qorli qo'nish — oxirgi yetkazilgan 747-8F", channel: "Cargospotter" },
    { id: "QU6LtXguKVc", title: "Past ko'rinishda uchish va girdob izi", channel: "Cargospotter" },
    { id: "f_Xx1w3XxL4", title: "Faqat Boeing 747: qo'nish va uchishlar (4K)", channel: "Cargospotter" },
  ],
  "boeing-777": [
    { id: "Q6ZfuVUUIT8", title: "Qatar Airways 777-300 — 4K uchish", channel: "Macc Aviation" },
    { id: "nxtPbu9Z9EE", title: "777 uchish quvvati: kokpitdan ko'rinish", channel: "Flightradar24" },
    { id: "mffGnIOnhOc", title: "«Triple Seven» yaqindan: kechki uchish", channel: "Cargospotter" },
    { id: "zbv7ciyW15o", title: "Emirates 777-300ER uchishi", channel: "Navgeek Aviation" },
  ],
  "boeing-787": [
    { id: "qMUGsV1Pl-c", title: "Air Canada 787-9 Dreamliner — Jenevadan uchish", channel: "GVA Spotter" },
    { id: "2wvPZG_0lOI", title: "Eng go'zal 787 Dreamliner kokpitida", channel: "Just Planes" },
    { id: "CwxGDdsI_bU", title: "787-9 Dreamliner ko'rgazma parvozida", channel: "Boeing" },
  ],
  "airbus-a320": [
    { id: "Grmhr9bIWzM", title: "Air India yangi A320neo: qo'nish va uchish (4K)", channel: "Aviation Wall" },
    { id: "7yC7XwlAHvA", title: "A320neo Frankfurtdan uchishi: kokpit POV", channel: "Sami_aviation" },
    { id: "cYoFIh4R3f4", title: "Bo'ronda A320neo qo'nishlari", channel: "shutterbug_in_norway" },
  ],
  "airbus-a350": [
    { id: "mfDcP05zaB0", title: "Virgin Atlantic A350-1000 — 4K", channel: "Macc Aviation" },
    { id: "vEH6C_EdmDg", title: "A350-1000: to'liq namoyish parvozi (Farnborough)", channel: "RVA Aviation" },
    { id: "9ihPADzy9VM", title: "A350 to'plami — 4K", channel: "Falcon Aviation Channel" },
    { id: "8JjuksTvMRg", title: "Parijda A350 qo'nishi", channel: "High Pressure Aviation Films" },
  ],
  "airbus-a380": [
    { id: "pHui34_ODnc", title: "A380 Mayami aeroportidan uchishi (4K)", channel: "High Pressure Aviation Films" },
    { id: "EMvDVSfjD-8", title: "A380 qo'nishi va Boeing 747 — 60 daqiqa", channel: "Cargospotter" },
    { id: "71Eu-CHsmQ4", title: "Katta samolyotlar: A380, 747 (4K)", channel: "Cargospotter" },
    { id: "RyOms2DbLB4", title: "A380 quvvatli uchishi — kinematografik 4K", channel: "Imm0rtalKnights" },
  ],
  "cessna-172": [
    { id: "F5uor4L9OlY", title: "2022 Cessna 172S Skyhawk bilan parvoz", channel: "Flying with Rich" },
    { id: "0NmI7cbIXjI", title: "To'liq parvoz va aylanma qo'nishlar", channel: "Aviation101" },
    { id: "-kMHavNS3RA", title: "Cessna 172 Skyhawk: uchuvchi-instruktor tushuntiradi", channel: "Fly with Magnar" },
  ],
  "f-22-raptor": [
    { id: "tIvKGhLYn7c", title: "F-22 to'liq namoyish va tovushdan tez o'tish (San-Fransisko)", channel: "Dafydd Phillips" },
    { id: "TaBF9nVlbng", title: "F-22 Raptor namoyishi — SUN 'n FUN (4K)", channel: "Aviation Highlights +" },
    { id: "K1fCU2w75sk", title: "F-22 Demo Team — 4K klip", channel: "j-sky on YouTube" },
    { id: "Fq2cTx-uGgA", title: "F-22 Raptor — hype video", channel: "F-22 Demo Team" },
  ],
  "sr-71-blackbird": [
    { id: "gkyVZxtsubM", title: "Lockheed SR-71 Blackbird qanday ishlaydi", channel: "Animagraffs" },
    { id: "sQ8qCvLRbkE", title: "To'xtatib bo'lmas Blackbird: afsonaviy SR-71 ichida", channel: "DroneScapes" },
    { id: "mKpU0wY9zCk", title: "Lockheed SR-71 Blackbird", channel: "Haci Productions" },
  ],
  "b-2-spirit": [
    { id: "T__6MseerTI", title: "B-2 Spirit stadion ustida o'tishi (4K)", channel: "EasternChaser" },
    { id: "ak-PJ2UwCco", title: "Fairford'da B-2 Spirit (4K)", channel: "Dafydd Phillips" },
    { id: "rECXT-vQV8Y", title: "B-2 bombardimonchilari — ajoyib o'tish", channel: "Times Now" },
  ],
  "an-225-mriya": [
    { id: "qDyQdvA4T_E", title: "An-225 «Mriya» — Leypsigda to'liq quvvatda uchish", channel: "HD1080ide" },
    { id: "g4f-IVyEh1k", title: "An-225: 10 ta ajoyib uchish va qo'nish", channel: "HD1080ide" },
    { id: "Ix2thCAHi2U", title: "An-225 qo'nishi va uchishi — Leypsig", channel: "HD1080ide" },
    { id: "xFi3LPeNZr8", title: "An-225 ning Billunddan so'nggi uchishlaridan biri", channel: "Airborne Cinematics" },
  ],
  "il-76": [
    { id: "2NSYrdCYTio", title: "Il-76 Misr aviasalonida uchishga tayyorgarlik va uchish", channel: "Luhengfoto" },
    { id: "217WP5ZQzDs", title: "Il-76TD Dakkadan gumburlab uchishi", channel: "Royal Bengal Aviation" },
    { id: "hX7czfuiHP4", title: "Il-76 turbinalari — yer titraydi", channel: "D.D. Denisin" },
  ],
  "c-17-globemaster": [
    { id: "h37VQV85o-E", title: "C-17 Globemaster III namoyishi — Luke AFB", channel: "AirshowStuffVideos" },
    { id: "g7hcS8bCoMI", title: "C-17 namoyishi: qisqa yo'lakdan uchish va qo'nish", channel: "airshow kg" },
    { id: "GrZBQMlepIE", title: "C-17 Globemaster III — Great Texas Airshow", channel: "airshow kg" },
  ],
  concorde: [
    { id: "1bjzoh3iQJc", title: "Concorde kokpitidan: uchish va qo'nish", channel: "Rockinravie" },
    { id: "fCLq4ptf9DI", title: "British Airways Concorde uchishi — ekipaj ovozlari bilan", channel: "Amazing Info TV" },
    { id: "H5I1Ub4sNW4", title: "Concorde bilan London–Nyu-York (2002)", channel: "J Kevin Brady" },
    { id: "ehDnfbig-j4", title: "Concorde uchishi (1969) — kinoxronika", channel: "British Pathé" },
  ],
  "wright-flyer": [
    { id: "-kjRL-Q-KBc", title: "Rayt aka-ukalarining birinchi parvozi, 1903", channel: "Old Movie Collector" },
    { id: "u9lkfoKByHw", title: "Rayt aka-ukalarining birinchi parvozi", channel: "Bobblehead George" },
    { id: "Z-t-t-LvwYY", title: "Birinchi parvozga 120 yil", channel: "FOX8 WGHP" },
  ],
  "douglas-dc-3": [
    { id: "nF0LrQCF_wk", title: "Afsonaviy DC-3: yaqindan qo'nish va uchish", channel: "HD Melbourne Aviation" },
    { id: "vyTB8FNq0Ws", title: "Swissair DC-3 uchishi", channel: "Matt's Aviation Channel" },
    { id: "8CCBPOmv1-4", title: "Uchta DC-3 Farnborough'da", channel: "Cargospotter" },
  ],
};

/** Bosh sahifadagi video galereya */
export const galleryVideos: GalleryVideo[] = [
  {
    id: "XOQmRRjQU4E",
    title: "Harbiy va fuqaro aviatsiyasi",
    description: "Qiruvchilardan laynerlargacha — eng zo'r kadrlar 4K sifatda.",
    channel: "Preston Monoc",
  },
  {
    id: "mTJtU4zFpoE",
    title: "Aviatsiyaning go'zal manzaralari",
    description: "Musiqasiz, suv belgisiz — faqat osmon va samolyotlar.",
    channel: "Flapsnslats",
  },
  {
    id: "st84a9AM5n0",
    title: "Ajoyib uchish va qo'nishlar",
    description: "Airbus va Boeing — turli aeroportlardan eng yaxshi lahzalar.",
    channel: "flugsnug",
  },
  {
    id: "ga-QNLEkdvg",
    title: "Rang-barang liveryli samolyotlar",
    description: "Maxsus bo'yoqli laynerlar uchishda va qo'nishda.",
    channel: "HD Melbourne Aviation",
  },
  {
    id: "qDyQdvA4T_E",
    title: "An-225 «Mriya» to'liq quvvatda",
    description: "Dunyodagi eng katta samolyotning Leypsigdan uchishi.",
    channel: "HD1080ide",
  },
  {
    id: "tIvKGhLYn7c",
    title: "F-22 Raptor namoyishi",
    description: "Tovushdan tez o'tish va ajoyib manevrlar.",
    channel: "Dafydd Phillips",
  },
];

/** Credits sahifasi uchun: barcha ishlatilgan videolar */
export function allUsedVideos(): { id: string; title: string; channel: string; where: string }[] {
  const list: { id: string; title: string; channel: string; where: string }[] = [
    { ...HERO_EDIT, where: "Bosh sahifa (hero)" },
    ...galleryVideos.map((v) => ({ id: v.id, title: v.title, channel: v.channel, where: "Video galereya" })),
  ];
  for (const [slug, vids] of Object.entries(PLANE_VIDEOS)) for (const v of vids) list.push({ ...v, where: slug });
  return list;
}
