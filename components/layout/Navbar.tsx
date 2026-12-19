"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { PlaneIcon } from "@/components/ui/PlaneIcon";
import { NAV_LINKS } from "@/data/nav";
import { UI, type Lang } from "@/data/i18n";
import { useLang } from "@/lib/i18n";
import { cn, SITE_NAME } from "@/lib/utils";

const NAV_KEYS = ["galereya", "katalog", "uchish", "tarix", "rekordlar", "video"] as const;

function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label={UI[lang].langSwitch} className={cn("inline-flex shrink-0 rounded-full border border-pearl/80 bg-pearl/70 p-0.5", className)}>
      {(["uz", "ru"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider transition",
            lang === l ? "bg-gradient-to-r from-[#f08a5d] to-[#b84a6a] text-pearl shadow-glow" : "text-slate-300 hover:text-accent",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { lang } = useLang();
  const links = NAV_LINKS.map((l, i) => ({ ...l, label: UI[lang].nav[NAV_KEYS[i]] }));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Menyu ochiq: ESC bilan yopish, scrollni qulflash, fokusni ichkariga olish
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open, close]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-500 sm:px-6 sm:pt-4",
        scrolled || open ? "[&>nav]:shadow-glass" : "",
      )}
    >
      <nav
        aria-label={UI[lang].navLabel}
        className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-full border border-pearl/80 bg-pearl/70 px-3 backdrop-blur-xl transition-shadow duration-500 sm:h-16 sm:px-4"
        style={{ boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.9)" }}
      >
        <Link href="/" className="group flex items-center gap-3 rounded-lg" aria-label={`${SITE_NAME} — bosh sahifa`} onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#f6c9a8] to-[#e9a3b4] text-[#fff] shadow-glow transition group-hover:scale-105">
            <PlaneIcon className="h-5 w-7" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">{SITE_NAME}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-pearl hover:text-accent"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
        <LangSwitch />
        <button
          ref={toggleRef}
          type="button"
          className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-pearl/80 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? (lang === "ru" ? "Закрыть меню" : "Menyuni yopish") : lang === "ru" ? "Открыть меню" : "Menyuni ochish"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? (lang === "ru" ? "Закрыть" : "Yopish") : lang === "ru" ? "Меню" : "Menyu"}</span>
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-white transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 top-1.5 h-0.5 w-5 rounded bg-white transition-opacity duration-200", open && "opacity-0")} />
            <span className={cn("absolute left-0 h-0.5 w-5 rounded bg-white transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
        </div>
      </nav>
    </header>

    {/* Header dan tashqarida: backdrop-filter `fixed` elementlar uchun yangi containing block yaratadi */}
    <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[4.75rem] z-40 overflow-y-auto bg-ink-900/95 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <ul className="container-x flex flex-col gap-2 py-8">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.08 }}
                >
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    onClick={() => close(false)}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-pearl/70 px-5 py-4 text-lg font-bold"
                  >
                    {l.label}
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
    </AnimatePresence>
    </>
  );
}
