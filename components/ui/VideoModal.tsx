"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { YouTubeFrame, VideoCredit } from "@/components/ui/YouTubeEmbed";
import type { YouTubeVideo } from "@/data/videos";

/**
 * To'liq ekranli video oynasi. Esc — yopish, fokus oyna ichida,
 * yopilganda fokus avvalgi tugmaga qaytadi (chaqiruvchi tomonidan).
 */
export function VideoModal({
  video,
  onClose,
  onPrev,
  onNext,
  counter,
  description,
}: {
  video: YouTubeVideo;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counter?: string;
  description?: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button, iframe, [href], [tabindex]:not([tabindex='-1'])");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/95 p-3 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        className="relative w-full max-w-6xl"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold sm:text-2xl">{video.title}</h3>
            {description && <p className="mt-1 text-sm text-slate-300">{description}</p>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-pearl/70 text-lg transition hover:border-accent hover:text-accent"
          >
            ✕
          </button>
        </div>

        <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-glass sm:rounded-3xl">
          <YouTubeFrame key={video.id} video={video} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 text-sm">
          {onPrev ? (
            <button type="button" onClick={onPrev} className="btn-ghost !px-5 !py-2.5">
              ← Oldingi
            </button>
          ) : (
            <span />
          )}
          <div className="text-center">
            {counter && (
              <span className="block text-slate-300" aria-live="polite">
                {counter}
              </span>
            )}
            <VideoCredit video={video} className="mt-1" />
          </div>
          {onNext ? (
            <button type="button" onClick={onNext} className="btn-ghost !px-5 !py-2.5">
              Keyingi →
            </button>
          ) : (
            <span />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
