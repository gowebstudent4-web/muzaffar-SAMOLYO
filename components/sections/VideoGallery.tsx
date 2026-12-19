"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoModal } from "@/components/ui/VideoModal";
import { PlayBadge, YouTubeThumb } from "@/components/ui/YouTubeEmbed";
import { galleryVideos as baseVideos } from "@/data/videos";
import { VIDEOS_RU } from "@/data/content-ru";
import { UI } from "@/data/i18n";
import { useLang } from "@/lib/i18n";

export function VideoGallery() {
  const { lang } = useLang();
  const u = UI[lang].video;
  const videos = baseVideos.map((x) => (lang === "ru" && VIDEOS_RU[x.id] ? { ...x, ...VIDEOS_RU[x.id] } : x));
  const [active, setActive] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    window.setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);
  const prev = useCallback(() => setActive((i) => (i === null ? i : (i - 1 + videos.length) % videos.length)), []);
  const next = useCallback(() => setActive((i) => (i === null ? i : (i + 1) % videos.length)), []);

  return (
    <section id="video" aria-labelledby="video-title" className="relative scroll-mt-16 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          id="video-title"
          eyebrow={u.eyebrow}
          title={
            <>
              {u.titleA} <span className="text-sky-gradient">{u.titleB}</span>
            </>
          }
          description={u.desc}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <motion.li
              key={v.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -60px 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                aria-haspopup="dialog"
                aria-label={u.open(v.title)}
                className="glass group block w-full overflow-hidden rounded-3xl text-left transition-colors duration-300 hover:border-accent/40"
              >
                <span className="relative block aspect-video overflow-hidden">
                  <YouTubeThumb id={v.id} className="transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 bg-ink-900/25 transition-colors duration-300 group-hover:bg-ink-900/5" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <PlayBadge size="md" />
                  </span>
                </span>
                <span className="block p-5">
                  <span className="block text-lg font-extrabold">{v.title}</span>
                  <span className="mt-1 block text-sm text-slate-300">{v.description}</span>
                  <span className="mt-3 block text-xs text-slate-400">{v.channel}</span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active !== null && (
          <VideoModal
            key="video-modal"
            video={videos[active]}
            description={videos[active].description}
            counter={`${active + 1} / ${videos.length}`}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
