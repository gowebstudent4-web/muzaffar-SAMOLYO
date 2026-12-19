"use client";

import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/ui/TiltCard";
import { CATEGORY_LABELS, type Plane } from "@/data/planes";
import { BLUR_DATA_URL } from "@/lib/utils";
import { UI } from "@/data/i18n";
import { planeName } from "@/data/plane-names";
import { CATEGORY_LABELS_RU, PLANES_RU } from "@/data/planes-ru";
import { useLang } from "@/lib/i18n";

export function PlaneCard({ plane, priority = false }: { plane: Plane; priority?: boolean }) {
  const { lang } = useLang();
  const c18 = UI[lang].catalog;
  const ru = lang === "ru" ? PLANES_RU[plane.slug] : undefined;
  const name = planeName(plane.slug, lang, plane.name);
  const cover = plane.images[0];
  return (
    <TiltCard className="h-full rounded-3xl">
      <Link
        href={`/planes/${plane.slug}`}
        className="glass group block h-full overflow-hidden rounded-3xl transition-colors duration-300 hover:border-accent/40 hover:shadow-[0_30px_70px_-30px_rgba(204,90,44,0.45)]"
        aria-label={c18.cardAria(name)}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 92vw"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
          <ul className="absolute left-4 top-4 flex flex-wrap gap-2" aria-label={c18.categories}>
            {plane.categories.map((c, i) => (
              <li
                key={c}
                className={`rounded-full px-3 py-1 text-xs font-bold backdrop-blur-md ${
                  i === 0 ? "bg-gradient-to-r from-[#f08a5d] to-accent text-[#fff] shadow-glow" : "border border-white/25 bg-ink-900/50 text-white"
                }`}
              >
                {lang === "ru" ? CATEGORY_LABELS_RU[c] : CATEGORY_LABELS[c]}
              </li>
            ))}
          </ul>
          <span className="absolute bottom-3 right-4 rounded-full bg-ink-900/60 px-3 py-1 text-xs font-semibold text-slate-100 backdrop-blur-md">
            {plane.specs.firstFlight}
          </span>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-extrabold leading-snug tracking-tight">{name}</h3>
          <p className="mt-1.5 text-sm text-slate-300">{ru?.type ?? plane.type}</p>
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
            <span className="flex items-center gap-2 text-slate-300">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-accent">
                <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {ru?.country ?? plane.country}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-accent transition-transform duration-300 group-hover:translate-x-1">
              {c18.more}
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
