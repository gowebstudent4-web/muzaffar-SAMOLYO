"use client";

import Link from "next/link";
import { Clouds } from "@/components/ui/Clouds";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { records } from "@/data/records";
import { RECORDS_RU } from "@/data/content-ru";
import { UI } from "@/data/i18n";
import { useLang } from "@/lib/i18n";

export function Records() {
  const { lang } = useLang();
  const u = UI[lang].records;
  return (
    <section id="rekordlar" aria-labelledby="rekordlar-title" className="relative scroll-mt-16 overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-b from-transparent via-[#d6e4f2] to-transparent" />
      <Clouds count={5} opacity={0.45} className="-z-10" />
      <div className="container-x">
        <SectionHeading
          id="rekordlar-title"
          eyebrow={u.eyebrow}
          title={
            <>
              {u.titleA} <span className="text-sky-gradient">{u.titleB}</span>
            </>
          }
          description={u.desc}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {records.map((r, i) => (
            <li key={r.id}>
              <Reveal delay={(i % 3) * 0.1} className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition-colors duration-300 hover:border-accent/40 sm:p-8">
                <span aria-hidden="true" className="absolute -right-3 -top-6 text-[8rem] font-extrabold leading-none text-[#5b8fc7]/[0.12]">
                  {i + 1}
                </span>
                <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-slate-300">{lang === "ru" ? RECORDS_RU[r.id].label : r.label}</p>
                <p className="relative mt-6 flex flex-wrap items-baseline gap-x-3">
                  <CountUp value={r.value} decimals={0} className="text-5xl font-extrabold tabular-nums tracking-tight text-sky-gradient sm:text-6xl" />
                  <span className="text-lg font-bold text-accent">{lang === "ru" ? RECORDS_RU[r.id].unit : r.unit}</span>
                </p>
                <p className="relative mt-5 text-lg font-extrabold">{r.holder}</p>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-300">{lang === "ru" ? RECORDS_RU[r.id].note : r.note}</p>
                {r.planeSlug && (
                  <Link href={`/planes/${r.planeSlug}`} className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-transform group-hover:translate-x-1">
                    {u.page} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
