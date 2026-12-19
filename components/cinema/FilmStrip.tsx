"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PlaneImage } from "@/data/planes";
import { BLUR_DATA_URL } from "@/lib/utils";

function Lightbox({ images, index, onClose, onChange }: { images: PlaneImage[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const prev = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose, prev, next]);

  const img = images[index];
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Rasmni kattalashtirish"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 p-3 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
        <Image key={img.src} src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" priority />
      </div>
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Yopish" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-pearl/70 text-lg backdrop-blur hover:border-accent hover:text-accent">
        ✕
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Oldingi rasm" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-pearl/70 backdrop-blur hover:border-accent hover:text-accent sm:left-8">
        ←
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Keyingi rasm" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-pearl/70 backdrop-blur hover:border-accent hover:text-accent sm:right-8">
        →
      </button>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-slate-200">
        {index + 1} / {images.length}
      </p>
    </motion.div>
  );
}

/** Gorizontal kino-lenta: scroll-snap bilan, bosganda butun ekranli ko'rinish. */
export function FilmStrip({ images }: { images: PlaneImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const last = useRef<HTMLElement | null>(null);
  const close = useCallback(() => {
    setOpen(null);
    window.setTimeout(() => last.current?.focus(), 0);
  }, []);

  return (
    <>
      <ul className="thin-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:gap-6 sm:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {images.map((img, i) => (
          <li key={img.src} className="w-[84vw] shrink-0 snap-center sm:w-[58vw] lg:w-[44vw]">
            <button
              type="button"
              onClick={(e) => {
                last.current = e.currentTarget;
                setOpen(i);
              }}
              aria-haspopup="dialog"
              aria-label={`${i + 1}-rasmni kattalashtirish: ${img.alt}`}
              className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl"
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 44vw, 84vw" placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-[0.3em] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>{open !== null && <Lightbox images={images} index={open} onClose={close} onChange={setOpen} />}</AnimatePresence>
    </>
  );
}
