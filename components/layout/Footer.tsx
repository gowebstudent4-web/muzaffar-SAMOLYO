"use client";

import Link from "next/link";
import { PlaneIcon } from "@/components/ui/PlaneIcon";
import { CATEGORY_LABELS, type PlaneCategory } from "@/data/planes";
import { NAV_LINKS } from "@/data/nav";
import { SITE_NAME } from "@/lib/utils";
import { UI } from "@/data/i18n";
import { CATEGORY_LABELS_RU } from "@/data/planes-ru";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();
  const u = UI[lang];
  const NAV_KEYS = ["galereya", "katalog", "uchish", "tarix", "rekordlar", "video"] as const;
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/10 bg-ink-950">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/30">
              <PlaneIcon className="h-5 w-7" />
            </span>
            <span className="text-xl font-extrabold">{SITE_NAME}</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
            {u.footer.about}
          </p>
        </div>

        <nav aria-label={u.footer.sections}>
          <h2 className="eyebrow">{u.footer.sections}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-300 transition hover:text-white">
                  {u.nav[NAV_KEYS[i]]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={u.footer.categories}>
          <h2 className="eyebrow">{u.footer.categories}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {(Object.keys(CATEGORY_LABELS) as PlaneCategory[]).map((c) => (
              <li key={c}>
                <Link href={`/?toifa=${c}#katalog`} className="text-slate-300 transition hover:text-white">
                  {lang === "ru" ? CATEGORY_LABELS_RU[c] : `${CATEGORY_LABELS[c]} samolyotlar`}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {year} {SITE_NAME}. {u.footer.made}</p>
          <p>
            {u.footer.photos}{" "}
            <Link href="/credits" className="font-semibold text-slate-200 underline underline-offset-4 hover:text-accent">
              {u.footer.credits}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
