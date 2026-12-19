import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import type { Plane } from "@/data/planes";
import { getSpecRows, getStats } from "@/lib/plane-stats";

/** Katta raqamlar: yupqa chiziqlar bilan ajratilgan, count-up animatsiyali. */
export function StatsBand({ plane }: { plane: Plane }) {
  const stats = getStats(plane);
  return (
    <dl className="grid grid-cols-1 border-y border-white/15 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.key} delay={i * 0.1} className="border-b border-white/15 px-2 py-10 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-300">{s.label}</dt>
          <dd className="mt-5">
            <CountUp value={s.value} decimals={s.decimals} className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-none tracking-tight tabular-nums" />
            <span className="ml-2 text-base font-bold text-accent">{s.unit}</span>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

/** Texnik ma'lumotlar: minimal, ikki ustunli ro'yxat (semantik <dl>). */
export function SpecList({ plane }: { plane: Plane }) {
  const rows = getSpecRows(plane);
  return (
    <dl className="grid gap-x-16 md:grid-cols-2">
      {rows.map((r, i) => (
        <Reveal key={r.label} delay={(i % 2) * 0.06} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-5">
          <dt className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">{r.label}</dt>
          <dd className="text-right text-lg font-bold sm:text-xl">{r.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
