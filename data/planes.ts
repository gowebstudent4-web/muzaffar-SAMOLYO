/**
 * Barcha samolyotlar ma'lumoti shu faylda.
 *
 * YANGI SAMOLYOT QO'SHISH:
 *  1) Pastdagi `planes` massiviga yangi obyekt qo'shing (mavjudlaridan nusxa oling).
 *  2) Rasmlarni /public/images/planes/<slug>-1.jpg, -2.jpg, -3.jpg nomlari bilan qo'ying.
 *  3) YouTube videolarini data/videos.ts dagi PLANE_VIDEOS ga <slug> kaliti bilan qo'shing (yuklab olish shart emas).
 *  Sahifa, katalog kartasi, sitemap va SEO avtomatik yaratiladi.
 */

import { PLANE_VIDEOS, type YouTubeVideo } from "./videos";

export type PlaneCategory = "passenger" | "military" | "cargo" | "historical";

export const CATEGORY_LABELS: Record<PlaneCategory, string> = {
  passenger: "Yo'lovchi",
  military: "Harbiy",
  cargo: "Yuk",
  historical: "Tarixiy",
};

export interface PlaneImage {
  src: string;
  alt: string;
}

export interface PlaneSpecs {
  /** Uzunligi, metr */
  length: number;
  /** Qanot kengligi, metr */
  wingspan: number;
  /** Tezlik, km/soat */
  speed: number;
  /** Tezlik qaysi turdagi ekanini bildiradi */
  speedKind: "kreyser" | "maksimal";
  /** Parvoz masofasi, km */
  range: number;
  /** Parvoz balandligi (shift), metr */
  ceiling: number;
  /** Sig'imi: son */
  capacity: number;
  /** Sig'im birligi */
  capacityUnit: "yo'lovchi" | "tonna yuk" | "ekipaj";
  /** Birinchi parvoz yili */
  firstFlight: number;
}

export interface Plane {
  slug: string;
  name: string;
  manufacturer: string;
  /** Qisqa tur: "Keng fyuzelyajli yo'lovchi samolyoti" */
  type: string;
  /** Birinchisi — asosiy toifa, qolganlari filtr uchun qo'shimcha */
  categories: [PlaneCategory, ...PlaneCategory[]];
  country: string;
  tagline: string;
  description: string;
  specs: PlaneSpecs;
  facts: string[];
  images: PlaneImage[];
  /** YouTube videolari (birinchisi — asosiy film) */
  videos: YouTubeVideo[];
}

const img = (slug: string, name: string, alts: [string, string, string]): PlaneImage[] =>
  alts.map((alt, i) => ({ src: `/images/planes/${slug}-${i + 1}.jpg`, alt: `${name}: ${alt}` }));

export const planes: Plane[] = [
  {
    slug: "boeing-747",
    name: "Boeing 747-8",
    manufacturer: "Boeing",
    type: "Keng fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "AQSH",
    tagline: "Osmon malikasi — dunyoni ulashgan jumbo-jet.",
    description:
      "Boeing 747 aviatsiya tarixidagi eng mashhur samolyotlardan biri. Uning o'ziga xos yuqori «dumba» qavati uni bir qarashda tanitadi. 747-8 — oilaning eng uzun va eng so'nggi yo'lovchi varianti bo'lib, zamonaviy dvigatellar va yangilangan qanotga ega.",
    specs: {
      length: 76.3,
      wingspan: 68.4,
      speed: 988,
      speedKind: "kreyser",
      range: 14310,
      ceiling: 13100,
      capacity: 467,
      capacityUnit: "yo'lovchi",
      firstFlight: 1969,
    },
    facts: [
      "747 oilasining birinchi tijoriy reysi 1970-yil 22-yanvarda Nyu-York–London yo'nalishida bajarilgan.",
      "1991-yilda El Al kompaniyasining bitta 747 samolyoti bir reysda 1 088 kishini olib uchgan — bu yo'lovchilar soni bo'yicha rekord.",
      "Yuqori qavat dastlab samolyotni kelajakda yuk tashuvchiga aylantirish uchun, burun eshigi bilan yuklash imkoni bo'lishi uchun qilingan.",
      "AQSH Prezidentining «Air Force One» samolyotlari 747 asosida yaratilgan.",
    ],
    images: img("boeing-747", "Boeing 747-8", [
      "yuqoridan ko'rinishi",
      "osmonda uchib borayotgan holati",
      "kechki osmon fonida",
    ]),
    videos: PLANE_VIDEOS["boeing-747"],
  },
  {
    slug: "boeing-777",
    name: "Boeing 777-300ER",
    manufacturer: "Boeing",
    type: "Keng fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "AQSH",
    tagline: "Dunyodagi eng katta ikki dvigatelli reaktiv laynerlardan biri.",
    description:
      "Boeing 777 uzoq masofali reyslarning ishonchli «ishchi oti». Ikkita juda kuchli GE90 dvigateli tufayli to'rt dvigatelli kattalarga raqobat qila oladi. 777-300ER varianti eng ko'p sotilgan va eng mashhur modellardan.",
    specs: {
      length: 73.9,
      wingspan: 64.8,
      speed: 905,
      speedKind: "kreyser",
      range: 13650,
      ceiling: 13100,
      capacity: 396,
      capacityUnit: "yo'lovchi",
      firstFlight: 1994,
    },
    facts: [
      "777 — to'liq kompyuterda (3D) loyihalangan birinchi yo'lovchi samolyoti: jismoniy maket yasalmagan.",
      "U xizmatga kirgan kunning o'zidayoq ETOPS-180 ruxsatiga ega bo'lgan birinchi samolyot bo'ldi.",
      "2005-yilda 777-200LR Gonkong–London yo'nalishida 21 601 km to'xtamasdan uchib, yo'lovchi samolyoti uchun masofa rekordini o'rnatgan.",
      "GE90 dvigatelining ventilyatori diametri taxminan 3,25 metr.",
    ],
    images: img("boeing-777", "Boeing 777-300ER", [
      "yuqoridan ko'rinishi",
      "balandlikda uchib ketayotgan holati",
      "shom fonida",
    ]),
    videos: PLANE_VIDEOS["boeing-777"],
  },
  {
    slug: "boeing-787",
    name: "Boeing 787-9 Dreamliner",
    manufacturer: "Boeing",
    type: "Keng fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "AQSH",
    tagline: "Kompozit materiallardan yasalgan yangi avlod «Orzu laynri».",
    description:
      "Dreamliner konstruksiyasining taxminan yarmi uglerod-tolali kompozitlardan iborat. Bu uni yengil, yoqilg'i jihatidan tejamkor va yo'lovchi uchun qulay — kabinadagi bosim va namlik yuqoriroq, oynalari esa kattaroq.",
    specs: {
      length: 62.8,
      wingspan: 60.1,
      speed: 903,
      speedKind: "kreyser",
      range: 14140,
      ceiling: 13100,
      capacity: 290,
      capacityUnit: "yo'lovchi",
      firstFlight: 2009,
    },
    facts: [
      "Oynalarida pardalar yo'q: yo'lovchi tugma bosib, oyna shaffofligini elektr yordamida o'zgartiradi.",
      "Kabinadagi bosim ~1 800 m balandlikka mos keladi (an'anaviy laynerlarda ~2 400 m), shuning uchun charchoq kamroq seziladi.",
      "Qanotlari parvoz paytida sezilarli darajada yuqoriga egiladi.",
      "Avvalgi shu sinfdagi samolyotlarga nisbatan taxminan 20% kam yoqilg'i sarflaydi.",
    ],
    images: img("boeing-787", "Boeing 787-9", [
      "yuqoridan ko'rinishi",
      "bulutlar ustida uchishi",
      "tong osmonida",
    ]),
    videos: PLANE_VIDEOS["boeing-787"],
  },
  {
    slug: "airbus-a320",
    name: "Airbus A320neo",
    manufacturer: "Airbus",
    type: "Tor fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "Yevropa (Airbus)",
    tagline: "Qisqa va o'rta masofalarning eng ommabop samolyoti.",
    description:
      "A320 oilasi dunyo aviatsiyasining tayanch ustunlaridan. «neo» — «new engine option» ya'ni «yangi dvigatel varianti»: yangi dvigatellar va qanot uchidagi «sharklet»lar yoqilg'ini sezilarli tejaydi.",
    specs: {
      length: 37.6,
      wingspan: 35.8,
      speed: 833,
      speedKind: "kreyser",
      range: 6300,
      ceiling: 12000,
      capacity: 180,
      capacityUnit: "yo'lovchi",
      firstFlight: 1987,
    },
    facts: [
      "A320 tijorat aviatsiyasida raqamli fly-by-wire (elektron boshqaruv) tizimini qo'llagan birinchi yo'lovchi samolyoti.",
      "Pilot odatiy joystik o'rniga yon tomondagi kichik «sayd-stik»dan foydalanadi.",
      "A320 oilasidan 10 000 dan ortiq samolyot yetkazib berilgan.",
      "Neo versiyasi avvalgi avlodga nisbatan yoqilg'ini taxminan 15–20% tejaydi.",
    ],
    images: img("airbus-a320", "Airbus A320neo", [
      "yuqoridan ko'rinishi",
      "qo'nish oldidan",
      "kechki yorug'likda",
    ]),
    videos: PLANE_VIDEOS["airbus-a320"],
  },
  {
    slug: "airbus-a350",
    name: "Airbus A350-1000",
    manufacturer: "Airbus",
    type: "Keng fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "Yevropa (Airbus)",
    tagline: "Eng uzoq reyslar uchun yaratilgan zamonaviy flagman.",
    description:
      "A350 Airbus kompaniyasining uglerod-tolali kompozitlarga asoslangan keng fyuzelyajli oilasi. A350-1000 eng uzun varianti bo'lib, kuchli Rolls-Royce Trent XWB dvigatellari bilan jihozlangan.",
    specs: {
      length: 73.8,
      wingspan: 64.8,
      speed: 903,
      speedKind: "kreyser",
      range: 16100,
      ceiling: 13100,
      capacity: 366,
      capacityUnit: "yo'lovchi",
      firstFlight: 2013,
    },
    facts: [
      "Kokpit oynalarining «niqob» shaklidagi qora ramkasi A350 ni uzoqdan ham ajratib turadi.",
      "Konstruksiyasining yarmidan ko'pi (og'irlik bo'yicha) kompozit materiallardan.",
      "A350-900ULR varianti Singapur–Nyu-York kabi dunyodagi eng uzun reyslarda uchadi.",
      "Qanot uchlari egilgan shaklda — bu qarshilikni kamaytiradi.",
    ],
    images: img("airbus-a350", "Airbus A350-1000", [
      "yuqoridan ko'rinishi",
      "yuqori balandlikda uchishi",
      "tun osmonida",
    ]),
    videos: PLANE_VIDEOS["airbus-a350"],
  },
  {
    slug: "airbus-a380",
    name: "Airbus A380-800",
    manufacturer: "Airbus",
    type: "Ikki qavatli keng fyuzelyajli yo'lovchi samolyoti",
    categories: ["passenger"],
    country: "Yevropa (Airbus)",
    tagline: "Dunyodagi eng katta yo'lovchi samolyoti.",
    description:
      "A380 — to'liq uzunligi bo'ylab ikki qavatli yagona yo'lovchi samolyoti. Maksimal sig'imi 853 yo'lovchi. Ishlab chiqarish 2021-yilda yakunlangan, ammo samolyot hamon ko'plab aviakompaniyalarning faxri.",
    specs: {
      length: 72.7,
      wingspan: 79.8,
      speed: 903,
      speedKind: "kreyser",
      range: 15200,
      ceiling: 13100,
      capacity: 555,
      capacityUnit: "yo'lovchi",
      firstFlight: 2005,
    },
    facts: [
      "Jami 251 ta A380 yetkazib berilgan; so'nggisi 2021-yilda Emirates'ga topshirilgan.",
      "Yoqilg'i baklari sig'imi taxminan 320 000 litr.",
      "Ba'zi aviakompaniyalar bortida dush, bar va hatto spa xonalari bo'lgan.",
      "Qanot yuzasi taxminan 845 m² — bu bir necha tennis kortiga teng.",
    ],
    images: img("airbus-a380", "Airbus A380-800", [
      "yuqoridan ko'rinishi",
      "bulutlar orasidan o'tishi",
      "kechqurun osmonda",
    ]),
    videos: PLANE_VIDEOS["airbus-a380"],
  },
  {
    slug: "cessna-172",
    name: "Cessna 172 Skyhawk",
    manufacturer: "Cessna",
    type: "Yengil bir dvigatelli samolyot",
    categories: ["passenger"],
    country: "AQSH",
    tagline: "Tarixdagi eng ko'p ishlab chiqarilgan samolyot.",
    description:
      "Cessna 172 minglab uchuvchilar uchun birinchi o'quv samolyoti. Sodda, ishonchli va kechirimli boshqaruvi uni dunyo bo'ylab o'quv markazlari va havaskorlar orasida eng mashhur qilgan.",
    specs: {
      length: 8.3,
      wingspan: 11,
      speed: 226,
      speedKind: "kreyser",
      range: 1185,
      ceiling: 4270,
      capacity: 4,
      capacityUnit: "yo'lovchi",
      firstFlight: 1955,
    },
    facts: [
      "Jami taxminan 44 000 dona ishlab chiqarilgan — bu boshqa har qanday samolyotdan ko'p.",
      "1958–59-yillarda Cessna 172 «Hacienda» Las-Vegas osmonida 64 sutkadan ko'proq to'xtamay havoda qolgan.",
      "Rekord parvoz davomida yoqilg'i va ovqat tezlik bilan yonida ketayotgan yuk mashinasidan uzatilgan.",
      "Parvoz tezligi pastligi tufayli yerdagi manzaralarni kuzatish uchun ajoyib.",
    ],
    images: img("cessna-172", "Cessna 172", [
      "yuqoridan ko'rinishi",
      "dalalar ustida uchishi",
      "quyosh botishida",
    ]),
    videos: PLANE_VIDEOS["cessna-172"],
  },
  {
    slug: "f-22-raptor",
    name: "Lockheed Martin F-22 Raptor",
    manufacturer: "Lockheed Martin / Boeing",
    type: "Beshinchi avlod qiruvchi samolyoti",
    categories: ["military"],
    country: "AQSH",
    tagline: "Ko'rinmas, tez va juda manevrli.",
    description:
      "F-22 Raptor — stels texnologiyasi, supercruise (forsajsiz o'ta tovush tezligi) va yuqori manevrlilikni birlashtirgan havo ustunligi qiruvchisi. U yuqori tezlikda ham dushman radarlaridan yashirinib qola oladi.",
    specs: {
      length: 18.9,
      wingspan: 13.6,
      speed: 2414,
      speedKind: "maksimal",
      range: 2960,
      ceiling: 19800,
      capacity: 1,
      capacityUnit: "ekipaj",
      firstFlight: 1997,
    },
    facts: [
      "Supercruise: forsaj (afterburner) yoqmasdan, tovush tezligidan ancha yuqori tezlikda uchadi.",
      "AQSH qonuniga ko'ra F-22 chet elga sotilmaydi.",
      "Dvigatel soplolari yuqoriga-pastga burilib, juda keskin manevrlar qilish imkonini beradi.",
      "Ishlab chiqarish 2011-yilda to'xtatilgan; jami 195 dona qurilgan.",
    ],
    images: img("f-22-raptor", "F-22 Raptor", [
      "yuqoridan ko'rinishi",
      "tez parvoz paytida",
      "quyosh botishi fonida",
    ]),
    videos: PLANE_VIDEOS["f-22-raptor"],
  },
  {
    slug: "sr-71-blackbird",
    name: "Lockheed SR-71 Blackbird",
    manufacturer: "Lockheed (Skunk Works)",
    type: "Strategik razvedka samolyoti",
    categories: ["military", "historical"],
    country: "AQSH",
    tagline: "Tovush tezligidan uch baravardan tez uchgan afsona.",
    description:
      "SR-71 «Blackbird» sovuq urush davrida yaratilgan va bugungi kunda ham reaktiv samolyotlar orasida tezlik hamda balandlik rekordlarini saqlab turadi. U shu qadar tez uchganki, unga qarshi otilgan raketalardan oddiygina «qochib» ketgan.",
    specs: {
      length: 32.7,
      wingspan: 16.9,
      speed: 3540,
      speedKind: "maksimal",
      range: 5400,
      ceiling: 25900,
      capacity: 2,
      capacityUnit: "ekipaj",
      firstFlight: 1964,
    },
    facts: [
      "1976-yilda 3 529,6 km/soat tezlik va 25 929 m balandlik bilan ikkita rasmiy rekord o'rnatgan.",
      "Korpusi asosan titandan; havoda qizib kengayadi, shuning uchun yerda yoqilg'i tomchilab turadi.",
      "Hech bir SR-71 dushman tomonidan urib tushirilmagan.",
      "1990-yil 6-martda Los-Anjeles–Vashington masofasini 64 daqiqadan sal ko'proq vaqtda bosib o'tgan.",
    ],
    images: img("sr-71-blackbird", "SR-71 Blackbird", [
      "yuqoridan ko'rinishi",
      "juda yuqori balandlikda",
      "tun osmonida",
    ]),
    videos: PLANE_VIDEOS["sr-71-blackbird"],
  },
  {
    slug: "b-2-spirit",
    name: "Northrop Grumman B-2 Spirit",
    manufacturer: "Northrop Grumman",
    type: "Stels strategik bombardimonchi",
    categories: ["military"],
    country: "AQSH",
    tagline: "Dumsiz «uchuvchi qanot» — radar uchun deyarli ko'rinmas.",
    description:
      "B-2 Spirit — «uchuvchi qanot» sxemasidagi stels bombardimonchi. Dum qismi yo'qligi va maxsus qoplamasi uni radarda juda kichik qilib ko'rsatadi. U qit'alararo masofalarga to'xtamasdan uchishga qodir.",
    specs: {
      length: 20.9,
      wingspan: 52.4,
      speed: 1010,
      speedKind: "maksimal",
      range: 11100,
      ceiling: 15200,
      capacity: 2,
      capacityUnit: "ekipaj",
      firstFlight: 1989,
    },
    facts: [
      "Jami atigi 21 ta B-2 qurilgan.",
      "Havoda yonilg'i quyib olish bilan bir parvozda 40 soatdan ortiq uchishi mumkin.",
      "Vertikal dumi yo'q: boshqaruv qanot orqa qirrasidagi maxsus yuzalar orqali amalga oshadi.",
      "Dastur xarajatlari hisobida bitta samolyot taxminan 2 mlrd dollarga baholanadi.",
    ],
    images: img("b-2-spirit", "B-2 Spirit", [
      "yuqoridan ko'rinishi",
      "yuqori balandlikda parvozi",
      "kechqurun osmonda",
    ]),
    videos: PLANE_VIDEOS["b-2-spirit"],
  },
  {
    slug: "an-225-mriya",
    name: "Antonov An-225 Mriya",
    manufacturer: "Antonov",
    type: "Strategik yuk samolyoti",
    categories: ["cargo", "historical"],
    country: "Ukraina (SSSR)",
    tagline: "Hozirgacha qurilgan eng og'ir samolyot.",
    description:
      "«Mriya» — ukraincha «Orzu». An-225 dastlab «Buran» kosmik kemasini tashish uchun yaratilgan. Olti dvigatelli bu gigant dunyoning eng katta yuklarini havo orqali tashigan. 2022-yil fevralida Gostomel aeroportida urush paytida vayron bo'ldi.",
    specs: {
      length: 84,
      wingspan: 88.4,
      speed: 800,
      speedKind: "kreyser",
      range: 15400,
      ceiling: 11000,
      capacity: 250,
      capacityUnit: "tonna yuk",
      firstFlight: 1988,
    },
    facts: [
      "Maksimal uchish og'irligi 640 tonna — hozirgacha bironta samolyot bundan og'irroq bo'lmagan.",
      "Faqat bitta tugallangan nusxa qurilgan; ikkinchisi tugallanmay qolgan.",
      "2009-yilda 189 tonnalik generatorni tashib, yagona yuk bo'yicha rekord o'rnatgan.",
      "Shassisida jami 32 ta g'ildirak bor.",
    ],
    images: img("an-225-mriya", "An-225 Mriya", [
      "yuqoridan ko'rinishi",
      "yer ustida ko'tarilishi",
      "tong yorug'ida",
    ]),
    videos: PLANE_VIDEOS["an-225-mriya"],
  },
  {
    slug: "il-76",
    name: "Ilyushin Il-76MD",
    manufacturer: "Ilyushin",
    type: "Og'ir harbiy-transport samolyoti",
    categories: ["cargo", "military"],
    country: "SSSR (Rossiya)",
    tagline: "Toshkentda ham qurilgan sovet transport «ishchi oti».",
    description:
      "Il-76 — to'rt dvigatelli reaktiv transport samolyoti, qisqa va tayyorlanmagan yo'llarga ham qo'nishi mumkin. U dunyoning ko'plab mamlakatlarida yuk tashish, qutqaruv va yong'in o'chirish ishlarida qo'llanilgan.",
    specs: {
      length: 46.6,
      wingspan: 50.5,
      speed: 780,
      speedKind: "kreyser",
      range: 4200,
      ceiling: 12000,
      capacity: 48,
      capacityUnit: "tonna yuk",
      firstFlight: 1971,
    },
    facts: [
      "Il-76 Toshkent aviatsiya ishlab chiqarish birlashmasida (Chkalov nomidagi zavod) ommaviy ishlab chiqarilgan.",
      "Il-76MDK varianti kosmonavtlarni vaznsizlikka o'rgatish uchun maxsus parabolik parvozlar qiladi.",
      "Yong'in o'chiruvchi variantlari bir martada o'nlab tonna suv yoki eritma tashlay oladi.",
      "Yuk bo'limining orqa rampasi og'ir texnikani to'g'ridan-to'g'ri yuklash imkonini beradi.",
    ],
    images: img("il-76", "Il-76", [
      "yuqoridan ko'rinishi",
      "qo'nish paytida",
      "shom osmonida",
    ]),
    videos: PLANE_VIDEOS["il-76"],
  },
  {
    slug: "c-17-globemaster",
    name: "Boeing C-17 Globemaster III",
    manufacturer: "McDonnell Douglas / Boeing",
    type: "Strategik harbiy-transport samolyoti",
    categories: ["cargo", "military"],
    country: "AQSH",
    tagline: "Tank ham, vertolyot ham bitta reysda.",
    description:
      "C-17 og'ir texnikani — jumladan Abrams tankini — qit'alararo masofaga tashiy oladi va qisqa, tayyorlanmagan aerodromlarga qo'na oladi. Bu uni dunyodagi eng ko'p qirrali transport samolyotlaridan biriga aylantirgan.",
    specs: {
      length: 53,
      wingspan: 51.7,
      speed: 830,
      speedKind: "kreyser",
      range: 4480,
      ceiling: 13700,
      capacity: 77,
      capacityUnit: "tonna yuk",
      firstFlight: 1991,
    },
    facts: [
      "Jami 279 ta C-17 qurilgan; ishlab chiqarish 2015-yilda tugagan.",
      "Taxminan 900 metrli yo'lakka qo'na oladi va yerda orqaga ham yura oladi.",
      "Yuk bo'limi balandligi va kengligi katta vertolyot yoki tankni sig'dirishga yetadi.",
      "Havoda yonilg'i olishga moslashgan, bu esa masofani yanada uzaytiradi.",
    ],
    images: img("c-17-globemaster", "C-17 Globemaster III", [
      "yuqoridan ko'rinishi",
      "uchib borayotgan holati",
      "tong osmonida",
    ]),
    videos: PLANE_VIDEOS["c-17-globemaster"],
  },
  {
    slug: "concorde",
    name: "Aérospatiale/BAC Concorde",
    manufacturer: "Aérospatiale / BAC",
    type: "O'ta tovushli yo'lovchi samolyoti",
    categories: ["historical", "passenger"],
    country: "Frantsiya – Buyuk Britaniya",
    tagline: "Tovushdan ikki barobar tez uchgan yo'lovchi laynri.",
    description:
      "Concorde Atlantikani 3 soatdan kam vaqtda kesib o'tgan. 1976-yildan 2003-yilgacha xizmat qilgan va hamon texnologik go'zallik hamda jasorat ramzi hisoblanadi.",
    specs: {
      length: 61.7,
      wingspan: 25.6,
      speed: 2179,
      speedKind: "maksimal",
      range: 7220,
      ceiling: 18300,
      capacity: 100,
      capacityUnit: "yo'lovchi",
      firstFlight: 1969,
    },
    facts: [
      "Nyu-York–London reysi rekordi: 2 soat 52 daqiqa 59 soniya (1996-yil).",
      "O'ta tovushli tezlikda qizib, fyuzelyaji taxminan 20 sm uzayadi.",
      "Uchishda va qo'nishda burni pastga «egiladi» — uchuvchiga yo'lni ko'rish uchun.",
      "Sovet Tu-144 Concorde'dan oldin (1968-yil 31-dekabr) birinchi marta havoga ko'tarilgan.",
    ],
    images: img("concorde", "Concorde", [
      "yuqoridan ko'rinishi",
      "yuqori balandlikda parvozi",
      "quyosh botishida",
    ]),
    videos: PLANE_VIDEOS["concorde"],
  },
  {
    slug: "wright-flyer",
    name: "Wright Flyer",
    manufacturer: "Wright aka-ukalar",
    type: "Birinchi motorli samolyot",
    categories: ["historical"],
    country: "AQSH",
    tagline: "1903-yil 17-dekabr: insoniyat uchdi.",
    description:
      "Orvill va Uilbur Rayt yaratgan «Flyer» — havodan og'ir, o'zi harakatlanuvchi va boshqariladigan apparatda barqaror parvozni birinchi bo'lib amalga oshirgan samolyot. Bu parvozlar zamonaviy aviatsiya davrini boshlab berdi.",
    specs: {
      length: 6.4,
      wingspan: 12.3,
      speed: 48,
      speedKind: "maksimal",
      range: 0.26,
      ceiling: 3,
      capacity: 1,
      capacityUnit: "ekipaj",
      firstFlight: 1903,
    },
    facts: [
      "Birinchi parvoz atigi 12 soniya davom etib, 36,6 metrni bosib o'tdi.",
      "O'sha kunning eng uzun parvozi 59 soniya va taxminan 260 metr bo'lgan.",
      "Dvigateli o'zlari yasagan, quvvati atigi ~12 ot kuchi bo'lgan benzin motori edi.",
      "Flyer qanotining bir parchasi Apollo 11 bilan Oyga, yana bir parchasi Ingenuity vertolyoti bilan Marsga uchgan.",
    ],
    images: img("wright-flyer", "Wright Flyer", [
      "yuqoridan ko'rinishi",
      "past balandlikdagi parvozi",
      "tong chog'ida",
    ]),
    videos: PLANE_VIDEOS["wright-flyer"],
  },
  {
    slug: "douglas-dc-3",
    name: "Douglas DC-3",
    manufacturer: "Douglas",
    type: "Porshenli yo'lovchi va transport samolyoti",
    categories: ["historical", "passenger"],
    country: "AQSH",
    tagline: "Havo transportini ommaviy qilgan afsonaviy samolyot.",
    description:
      "DC-3 1930-yillarda havo yo'lovchi tashishini iqtisodiy jihatdan foydali qildi. Harbiy varianti C-47 Ikkinchi jahon urushida asosiy transport samolyotlaridan bo'ldi. Ba'zi nusxalar hozir ham uchmoqda.",
    specs: {
      length: 19.7,
      wingspan: 29,
      speed: 333,
      speedKind: "kreyser",
      range: 2400,
      ceiling: 7100,
      capacity: 32,
      capacityUnit: "yo'lovchi",
      firstFlight: 1935,
    },
    facts: [
      "C-47 variantlari bilan birga 16 000 ga yaqin dona ishlab chiqarilgan.",
      "Normandiyaga desant tushirishda (D-Day, 1944) minglab C-47 qatnashgan.",
      "Sovetda litsenziya asosida Li-2 nomi bilan ishlab chiqarilgan; Ikkinchi jahon urushi yillarida bu ishlar Toshkent zavodida ham olib borilgan.",
      "Konstruksiyasi shunchalik pishiq ediki, ba'zi nusxalar 80 yildan ortiq uchib kelmoqda.",
    ],
    images: img("douglas-dc-3", "Douglas DC-3", [
      "yuqoridan ko'rinishi",
      "bulutlar orasida uchishi",
      "kechqurun osmonda",
    ]),
    videos: PLANE_VIDEOS["douglas-dc-3"],
  },
];

export const getPlane = (slug: string): Plane | undefined => planes.find((p) => p.slug === slug);

export const getRelatedPlanes = (plane: Plane, count = 3): Plane[] => {
  const primary = plane.categories[0];
  const same = planes.filter((p) => p.slug !== plane.slug && p.categories.includes(primary));
  const rest = planes.filter((p) => p.slug !== plane.slug && !p.categories.includes(primary));
  return [...same, ...rest].slice(0, count);
};

export const getAdjacentPlanes = (slug: string): { prev: Plane; next: Plane } => {
  const i = planes.findIndex((p) => p.slug === slug);
  return {
    prev: planes[(i - 1 + planes.length) % planes.length],
    next: planes[(i + 1) % planes.length],
  };
};
