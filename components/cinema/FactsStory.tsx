"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { PlaneImage } from "@/data/planes";
import { BLUR_DATA_URL } from "@/lib/utils";

/**
 * Scroll-hikoya: fon rasmi (sticky) almashadi, har bir fakt katta raqam bilan ketma-ket chiqadi.
 * Kontent faktlar soniga teng balandlikda (har biri ~100vh).
 */
export function FactsStory({ facts, images, name }: { facts: string[]; images: PlaneImage[]; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(facts.length - 1, Math.max(0, Math.floor(v * facts.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  return (
    <section ref={ref} aria-label={`${name} haqida faktlar`} className="relative" style={{ height: `${facts.length * 90 + 30}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {images.map((img, i) => (
          <div
            key={img.src}
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-out"
            style={{ opacity: i === active % images.length ? 1 : 0 }}
          >
            <Image src={img.src} alt="" fill sizes="100vw" placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover" />
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/55 to-ink-950/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/60" />

        <div className="container-x relative flex h-full flex-col justify-center">
          <p className="eyebrow">Bilasizmi?</p>
          <div className="mt-8 min-h-[16rem] max-w-2xl sm:min-h-[18rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[clamp(5rem,16vw,11rem)] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgba(204,90,44,0.85)]">
                  {String(active + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-xl font-semibold leading-snug sm:text-2xl md:text-3xl">{facts[active]}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ol aria-hidden="true" className="absolute right-5 top-1/2 flex -translate-y-1/2 flex-col gap-3 sm:right-10">
          {facts.map((_, i) => (
            <li key={i} className={`h-8 w-[3px] rounded-full transition-all duration-500 ${i === active ? "bg-accent" : "bg-white/25"}`} />
          ))}
        </ol>
      </div>
    </section>
  );
}
