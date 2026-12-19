"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PlaneIcon } from "@/components/ui/PlaneIcon";

const STORAGE_KEY = "osmon-preloaded";

/** Sessiyada bir marta: samolyot ekran bo'ylab uchib o'tadi. */
export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* private mode */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen) {
      setVisible(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(
      () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
        document.documentElement.style.overflow = "";
        setVisible(false);
      },
      reduce ? 450 : 1900,
    );
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          id="preloader"
          role="status"
          aria-live="polite"
          aria-label="Sahifa yuklanmoqda"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink-900"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 50% 60%, #ffffff 0%, #e7eef5 45%, #f3dccb 100%)" }}
          />
          {/* uchish chizig'i */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div
            aria-hidden="true"
            className="absolute left-0 top-1/2 -mt-[26px] text-accent will-change-transform"
            style={{ animation: "fly-across 1.7s cubic-bezier(0.55, 0.05, 0.25, 1) forwards" }}
          >
            <div className="flex items-center">
              <span className="mr-1 block h-[3px] w-40 rounded-full bg-gradient-to-r from-transparent to-white/70 blur-[1px] sm:w-72" />
              <PlaneIcon className="h-14 w-44 drop-shadow-[0_10px_24px_rgba(204,90,44,0.4)]" />
            </div>
          </div>

          <div className="relative z-10 mt-32 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-accent">Osmon Egalari</p>
            <p className="mt-3 text-sm text-slate-300">Parvozga tayyorlanmoqda…</p>
            <div className="mx-auto mt-6 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left rounded-full bg-accent"
                style={{ animation: "load-bar 1.7s cubic-bezier(0.55, 0.05, 0.25, 1) forwards" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
