export interface AviationRecord {
  id: string;
  label: string;
  value: number;
  unit: string;
  holder: string;
  note: string;
  /** Tegishli samolyot sahifasi (bo'lsa) */
  planeSlug?: string;
}

export const records: AviationRecord[] = [
  {
    id: "speed",
    label: "Eng tez (reaktiv, uchuvchili)",
    value: 3530,
    unit: "km/soat",
    holder: "SR-71 Blackbird",
    note: "1976-yilda rasmiy rekord: 3 529,6 km/soat.",
    planeSlug: "sr-71-blackbird",
  },
  {
    id: "altitude",
    label: "Eng baland (gorizontal parvoz)",
    value: 25929,
    unit: "metr",
    holder: "SR-71 Blackbird",
    note: "Gorizontal parvozda barqaror saqlangan balandlik rekordi.",
    planeSlug: "sr-71-blackbird",
  },
  {
    id: "heaviest",
    label: "Eng og'ir samolyot",
    value: 640,
    unit: "tonna",
    holder: "Antonov An-225 Mriya",
    note: "Maksimal uchish massasi.",
    planeSlug: "an-225-mriya",
  },
  {
    id: "wingspan",
    label: "Eng katta qanot kengligi",
    value: 117,
    unit: "metr",
    holder: "Stratolaunch Roc",
    note: "Havoga ko'tarilgan eng keng qanotli samolyot (2019).",
  },
  {
    id: "distance",
    label: "Eng uzoq to'xtamay parvoz (laynerda)",
    value: 21601,
    unit: "km",
    holder: "Boeing 777-200LR",
    note: "2005-yil, Gonkong–London, ~22 soat 42 daqiqa.",
    planeSlug: "boeing-777",
  },
  {
    id: "passengers",
    label: "Bir reysdagi eng ko'p yo'lovchi",
    value: 1088,
    unit: "kishi",
    holder: "Boeing 747 (El Al)",
    note: "1991-yil, bitta reysda tashilgan yo'lovchilar soni.",
    planeSlug: "boeing-747",
  },
];
