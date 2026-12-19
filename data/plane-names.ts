/** O'zbekcha talaffuz bo'yicha nomlar (kartalar va sarlavhada). Rus tilida asl nom qoladi. */
export const UZ_NAMES: Record<string, string> = {
  "boeing-747": "Boing 747-8",
  "boeing-777": "Boing 777-300ER",
  "boeing-787": "Boing 787-9 Drimlayner",
  "airbus-a320": "Ayrbas A320neo",
  "airbus-a350": "Ayrbas A350-1000",
  "airbus-a380": "Ayrbas A380-800",
  "cessna-172": "Sesna 172 Skayxok",
  "f-22-raptor": "Lokxid Martin F-22 Reptor",
  "sr-71-blackbird": "Lokxid SR-71 «Qora qush»",
  "b-2-spirit": "Nortrop Grumman B-2 «Ruh»",
  "an-225-mriya": "Antonov An-225 «Orzu»",
  "il-76": "Ilyushin Il-76MD",
  "c-17-globemaster": "Boing C-17 Globmaster III",
  concorde: "Aerospasyal/BAC Konkord",
  "wright-flyer": "Rayt Flayer",
  "douglas-dc-3": "Duglas DC-3",
};

const MAKER_UZ: [string, string][] = [
  ["Boeing", "Boing"], ["Airbus", "Ayrbas"], ["Cessna", "Sesna"], ["Lockheed", "Lokxid"], ["Northrop", "Nortrop"],
  ["Douglas", "Duglas"], ["Wright", "Rayt"], ["Aérospatiale", "Aerospasyal"], ["Skunk Works", "Skank Vorks"], ["Brothers", "aka-ukalar"],
];
export const uzMaker = (m: string) => MAKER_UZ.reduce((acc, [a, b]) => acc.replaceAll(a, b), m);

export const RU_NAMES: Record<string, string> = {
  "boeing-747": "Боинг 747-8",
  "boeing-777": "Боинг 777-300ER",
  "boeing-787": "Боинг 787-9 Дримлайнер",
  "airbus-a320": "Эйрбас A320neo",
  "airbus-a350": "Эйрбас A350-1000",
  "airbus-a380": "Эйрбас A380-800",
  "cessna-172": "Сессна 172 Скайхок",
  "f-22-raptor": "Локхид Мартин F-22 Раптор",
  "sr-71-blackbird": "Локхид SR-71 «Блэкберд»",
  "b-2-spirit": "Нортроп Грумман B-2 «Спирит»",
  "an-225-mriya": "Антонов Ан-225 «Мрия»",
  "il-76": "Ильюшин Ил-76МД",
  "c-17-globemaster": "Боинг C-17 Глобмастер III",
  concorde: "Аэроспасьяль/BAC Конкорд",
  "wright-flyer": "Флайер братьев Райт",
  "douglas-dc-3": "Дуглас DC-3",
};

export const planeName = (slug: string, lang: "uz" | "ru", fallback: string) =>
  (lang === "uz" ? UZ_NAMES[slug] : RU_NAMES[slug]) ?? fallback;
