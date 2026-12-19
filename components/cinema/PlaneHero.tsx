"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Clouds } from "@/components/ui/Clouds";
import { VideoModal } from "@/components/ui/VideoModal";
import { CATEGORY_LABELS, type Plane } from "@/data/planes";
import { getStats } from "@/lib/plane-stats";
import { BLUR_DATA_URL, formatNumber } from "@/lib/utils";

export function PlaneHero({ plane }: { plane: Plane }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [film, setFilm] = useState(false);
  const closeFilm = useCallback(() => setFilm(false), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const cover = plane.images[0];
  const stats = getStats(plane).slice(0, 4);

  return (
    <header ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <motion.div className="absolute inset-0 -z-30" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
        <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-ink-950/80 via-ink-950/25 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-ink-900 via-ink-900/10 to-ink-950/45" />
      <Clouds count={4} tone="front" opacity={0.35} className="-z-10" />

      <motion.div className="container-x relative pb-10 pt-40 md:pb-14" style={reduce ? undefined : { y: textY, opacity: textOpacity }}>
        <motion.nav aria-label="Joylashuv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
          <ol className="flex flex-wrap items-center gap-3">
            <li><Link href="/" className="hover:text-white">Bosh sahifa</Link></li>
            <li aria-hidden="true">·</li>
            <li><Link href="/#katalog" className="hover:text-white">Katalog</Link></li>
            <li aria-hidden="true">·</li>
            <li aria-current="page" className="text-white">{CATEGORY_LABELS[plane.categories[0]]}</li>
          </ol>
        </motion.nav>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.9 }} className="eyebrow mt-8">
          {plane.manufacturer} · {plane.country} · {plane.specs.firstFlight}
        </motion.p>
        <h1 className="mt-4 overflow-hidden">
          <motion.span
            className="block max-w-6xl text-balance text-[clamp(2.6rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.92] tracking-tighter"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {plane.name}
          </motion.span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }} className="mt-6 max-w-xl text-lg text-slate-100 sm:text-xl">
          {plane.tagline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }} className="mt-10 flex flex-wrap items-center gap-4">
          {plane.videos.length > 0 && (
            <button type="button" onClick={() => setFilm(true)} className="btn-primary" aria-haspopup="dialog">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              Filmni ko'rish
            </button>
          )}
          <a href="#tafsilot" className="btn-ghost">Tafsilotlar</a>
          {plane.videos.length > 1 && <a href="#videolar" className="btn-ghost">Barcha videolar ({plane.videos.length})</a>}
        </motion.div>

        <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.key}>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">{s.label}</dt>
              <dd className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">
                {formatNumber(s.value, s.decimals)} <span className="text-sm font-bold text-accent">{s.unit}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <AnimatePresence>{film && plane.videos[0] && <VideoModal video={plane.videos[0]} onClose={closeFilm} />}</AnimatePresence>
    </header>
  );
}
