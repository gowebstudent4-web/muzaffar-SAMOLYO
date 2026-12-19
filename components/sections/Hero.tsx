"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Clouds } from "@/components/ui/Clouds";
import { VideoModal } from "@/components/ui/VideoModal";
import { HERO_EDIT } from "@/data/videos";
import { BLUR_DATA_URL } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

/**
 * Fon video: YouTube'dagi "samolyotlar edit"i — ovozsiz, takrorlanuvchi, boshqaruvsiz.
 * Poster rasm (LCP) ustida yuklanadi; ekrandan chiqsa o'chiriladi (resurs tejash).
 */
function HeroBackdropVideo({ visible }: { visible: boolean }) {
  const [ready, setReady] = useState(false);
  const id = HERO_EDIT.id;
  const params = new URLSearchParams({
    autoplay: "1", mute: "1", controls: "0", loop: "1", playlist: id, playsinline: "1",
    modestbranding: "1", rel: "0", iv_load_policy: "3", disablekb: "1", fs: "0", start: "4",
  });
  const [mounted, setMounted] = useState(false);
  // iframe faqat brauzerda yaratiladi (SSR'da onLoad yo'qolmasligi uchun) + zaxira taymer
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!visible || !mounted) {
      setReady(false);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 3500);
    return () => window.clearTimeout(t);
  }, [visible, mounted]);
  if (!visible || !mounted) return null;
  return (
    <iframe
      // 16:9 videoni butun fonga "cover" qilib yoyish
      className={`pointer-events-none absolute left-1/2 top-1/2 h-[max(100%,56.25vw)] w-[max(100%,177.78vh)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
      src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
      title=""
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

export function Hero({ planeCount }: { planeCount: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [film, setFilm] = useState(false);
  const closeFilm = useCallback(() => setFilm(false), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Parallax qatlamlari
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.22]);
  const cloudsY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* Fon: poster rasm (LCP) + video ustiga */}
      <motion.div className="absolute inset-0 -z-30" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
        <Image
          src="/images/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover"
        />
        {!reduce && <HeroBackdropVideo visible={inView} />}
      </motion.div>

      {/* Qorong'ilashtirish gradientlari — matn kontrasti uchun */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-r from-ink-950/85 via-ink-900/40 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-t from-ink-900 via-transparent to-ink-950/50" />

      {/* Bulutlar */}
      <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { y: cloudsY }}>
        <Clouds count={8} tone="front" opacity={0.9} />
      </motion.div>

      <motion.div
        className="container-x relative pb-24 pt-32"
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-accent" />
          Aviatsiya olami
        </motion.p>
        <motion.h1
          id="hero-title"
          variants={item}
          className="mt-6 max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          Osmonni zabt etgan <span className="text-sky-gradient">temir qushlar</span>
        </motion.h1>
        <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
          Yo'lovchi laynerlaridan tovushdan tez qiruvchilargacha — {planeCount} ta afsonaviy samolyotning texnik sirlari, tarixi va rekordlari bir joyda.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#katalog" className="btn-primary">
            Kashf qilish
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
          <button type="button" onClick={() => setFilm(true)} className="btn-ghost" aria-haspopup="dialog">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Edit'ni ovoz bilan ko'rish
          </button>
        </motion.div>
      </motion.div>

      <div aria-hidden="true" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-slate-300 sm:flex">
        Pastga
        <span className="relative block h-9 w-5 rounded-full border border-white/40">
          <span className="absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-accent" style={{ animation: "scroll-hint 1.8s ease-out infinite" }} />
        </span>
      </div>
      <AnimatePresence>{film && <VideoModal video={HERO_EDIT} onClose={closeFilm} />}</AnimatePresence>
    </section>
  );
}
