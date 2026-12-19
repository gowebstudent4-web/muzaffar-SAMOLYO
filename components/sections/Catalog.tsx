"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { PlaneCard } from "@/components/planes/PlaneCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CATEGORY_LABELS, planes, type PlaneCategory } from "@/data/planes";
import { cn } from "@/lib/utils";
import { UI } from "@/data/i18n";
import { CATEGORY_LABELS_RU } from "@/data/planes-ru";
import { useLang } from "@/lib/i18n";

type Filter = "all" | PlaneCategory;

const FILTER_IDS: Filter[] = ["all", "passenger", "military", "cargo", "historical"];

/** Apostrof variantlarini (ʻ ’ ‘ `) bitta ko'rinishga keltiradi va kichik harfga o'tkazadi. */
const normalize = (s: string) => s.toLowerCase().replace(/[ʻʼ’‘`´]/g, "'").trim();

/** URL'dagi ?toifa=... ni filtr bilan sinxronlaydi (Suspense ichida, shunda katalog statik qoladi). */
function UrlSync({ onFilter }: { onFilter: (f: Filter) => void }) {
  const params = useSearchParams();
  const toifa = params.get("toifa");
  useEffect(() => {
    if (toifa && toifa in CATEGORY_LABELS) onFilter(toifa as PlaneCategory);
  }, [toifa, onFilter]);
  return null;
}

export function Catalog() {
  const { lang } = useLang();
  const u = UI[lang].catalog;
  const FILTERS = FILTER_IDS.map((id) => ({ id, label: id === "all" ? u.all : lang === "ru" ? CATEGORY_LABELS_RU[id] : CATEGORY_LABELS[id] }));
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: planes.length, passenger: 0, military: 0, cargo: 0, historical: 0 };
    for (const p of planes) for (const cat of p.categories) c[cat]++;
    return c;
  }, []);

  const results = useMemo(() => {
    const q = normalize(query);
    return planes.filter((p) => {
      if (filter !== "all" && !p.categories.includes(filter)) return false;
      if (!q) return true;
      return normalize([p.name, p.manufacturer, p.type, p.country, p.tagline, ...p.categories.map((c) => CATEGORY_LABELS[c])].join(" ")).includes(q);
    });
  }, [filter, query]);

  return (
    <section id="katalog" aria-labelledby="katalog-title" className="relative scroll-mt-16 py-24 md:py-32">
      <Suspense fallback={null}>
        <UrlSync onFilter={setFilter} />
      </Suspense>
      <div className="container-x">
        <SectionHeading
          id="katalog-title"
          eyebrow={u.eyebrow}
          title={
            <>
              {u.titleA} <span className="text-sky-gradient">{u.titleB}</span>
            </>
          }
          description={u.desc}
        />

        <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={u.filterAria} className="flex flex-wrap gap-2.5">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-sm font-bold transition duration-300",
                    active
                      ? "border-transparent bg-gradient-to-r from-[#f08a5d] via-accent to-[#b84a6a] text-[#fff] shadow-glow"
                      : "border-white/15 bg-white/5 text-slate-100 hover:border-white/40 hover:bg-white/10",
                  )}
                >
                  {f.label}
                  <span className={cn("ml-2 text-xs font-semibold", active ? "text-[#fff]/80" : "text-slate-400")}>{counts[f.id]}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="plane-search" className="sr-only">
              {u.searchLabel}
            </label>
            <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="plane-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={u.placeholder}
              autoComplete="off"
              className="glass w-full rounded-full py-3.5 pl-12 pr-5 text-sm text-white placeholder:text-slate-400 focus:border-accent/60"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-300" role="status" aria-live="polite">
          {results.length > 0 ? u.found(results.length) : u.none}
        </p>

        <motion.ul layout className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {results.map((plane, i) => (
              <motion.li
                key={plane.slug}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, delay: Math.min(i % 3, 2) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <PlaneCard plane={plane} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {results.length === 0 && (
          <div className="glass mx-auto mt-6 max-w-lg rounded-3xl p-10 text-center">
            <p className="text-lg font-bold">{u.emptyTitle}</p>
            <p className="mt-2 text-sm text-slate-300">{u.emptyText}</p>
            <button
              type="button"
              className="btn-ghost mt-6"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              {u.clear}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
