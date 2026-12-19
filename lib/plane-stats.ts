import type { Plane } from "@/data/planes";
import { formatNumber } from "./utils";

export interface Stat {
  key: string;
  label: string;
  value: number;
  unit: string;
  decimals?: number;
  hint?: string;
}

/** Animatsiyali (count-up) ko'rsatkichlar. Kichik qiymatlar (masalan 0,26 km) metrga o'tkaziladi. */
export function getStats(plane: Plane): Stat[] {
  const s = plane.specs;
  const range =
    s.range < 1
      ? { value: Math.round(s.range * 1000), unit: "m", decimals: 0 }
      : { value: s.range, unit: "km", decimals: Number.isInteger(s.range) ? 0 : 0 };
  return [
    { key: "speed", label: s.speedKind === "kreyser" ? "Kreyser tezligi" : "Maksimal tezlik", value: s.speed, unit: "km/soat", decimals: 0 },
    { key: "range", label: "Parvoz masofasi", value: range.value, unit: range.unit, decimals: 0 },
    { key: "ceiling", label: "Parvoz balandligi", value: s.ceiling, unit: "m", decimals: 0 },
    { key: "capacity", label: s.capacityUnit === "ekipaj" ? "Ekipaj" : "Sig'imi", value: s.capacity, unit: s.capacityUnit === "ekipaj" ? "kishi" : s.capacityUnit, decimals: 0 },
  ];
}

export interface SpecRow {
  label: string;
  value: string;
}

export function getSpecRows(plane: Plane): SpecRow[] {
  const s = plane.specs;
  const range = s.range < 1 ? `${formatNumber(s.range * 1000, 0)} m` : `${formatNumber(s.range, 0)} km`;
  return [
    { label: "Uzunligi", value: `${formatNumber(s.length)} m` },
    { label: "Qanot kengligi", value: `${formatNumber(s.wingspan)} m` },
    { label: s.speedKind === "kreyser" ? "Kreyser tezligi" : "Maksimal tezlik", value: `${formatNumber(s.speed, 0)} km/soat` },
    { label: "Parvoz masofasi", value: range },
    { label: "Maksimal balandlik", value: `${formatNumber(s.ceiling, 0)} m` },
    { label: s.capacityUnit === "ekipaj" ? "Ekipaj" : "Sig'imi", value: `${formatNumber(s.capacity, 0)} ${s.capacityUnit === "ekipaj" ? "kishi" : s.capacityUnit}` },
    { label: "Birinchi parvoz", value: `${s.firstFlight}-yil` },
    { label: "Ishlab chiqaruvchi", value: plane.manufacturer },
    { label: "Mamlakat", value: plane.country },
  ];
}
