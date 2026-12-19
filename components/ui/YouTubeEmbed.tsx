"use client";

import { useState } from "react";
import { type YouTubeVideo, ytThumb, ytWatchUrl } from "@/data/videos";
import { cn } from "@/lib/utils";

/** Rasmiy YouTube pleyeri (youtube-nocookie) — iframe. */
export function YouTubeFrame({
  video,
  autoplay = true,
  className,
}: {
  video: YouTubeVideo;
  autoplay?: boolean;
  className?: string;
}) {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1", playsinline: "1", ...(autoplay ? { autoplay: "1" } : {}) });
  return (
    <iframe
      className={cn("h-full w-full", className)}
      src={`https://www.youtube-nocookie.com/embed/${video.id}?${params}`}
      title={video.title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

/** YouTube'ning muqovasi (maxres bo'lmasa hqdefault'ga tushadi). */
export function YouTubeThumb({ id, className }: { id: string; className?: string }) {
  const [src, setSrc] = useState(ytThumb(id, "maxresdefault"));
  return (
    // Tashqi YouTube rasmi: next/image optimizatsiyasi shart emas.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={cn("h-full w-full object-cover", className)}
      onLoad={(e) => {
        // maxresdefault yo'q bo'lsa YouTube 120px kenglikdagi kulrang rasm qaytaradi
        if (e.currentTarget.naturalWidth <= 120) setSrc(ytThumb(id, "hqdefault"));
      }}
      onError={() => setSrc(ytThumb(id, "hqdefault"))}
    />
  );
}

export function PlayBadge({ size = "lg" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-20 w-20" : "h-14 w-14";
  return (
    <span aria-hidden="true" className={cn("relative grid place-items-center rounded-full bg-gradient-to-br from-[#f08a5d] to-[#cc5a2c] text-[#fff] shadow-glow transition-transform duration-300 group-hover:scale-110", box)}>
      <span className="absolute inset-0 rounded-full bg-accent" style={{ animation: "pulse-ring 2.2s ease-out infinite" }} />
      <svg className="relative" width={size === "lg" ? 26 : 20} height={size === "lg" ? 26 : 20} viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

/**
 * "Lite" YouTube: boshida faqat muqova rasmi (tez yuklanadi), bosilganda pleyer ochiladi.
 */
export function YouTubeLite({
  video,
  autoplay = false,
  className,
}: {
  video: YouTubeVideo;
  /** true bo'lsa — darhol pleyer ochiladi (masalan, ro'yxatdan boshqa video tanlanganda) */
  autoplay?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState(autoplay);
  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-3xl bg-black", className)}>
      {active ? (
        <YouTubeFrame video={video} />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`${video.title} — videoni ijro etish`}
          className="group absolute inset-0 block w-full"
        >
          <YouTubeThumb id={video.id} className="transition-transform duration-700 group-hover:scale-105" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-ink-950/30" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <PlayBadge />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5 text-left text-sm font-semibold text-white sm:p-7 sm:text-lg">{video.title}</span>
        </button>
      )}
    </div>
  );
}

export function VideoCredit({ video, className }: { video: YouTubeVideo; className?: string }) {
  return (
    <p className={cn("text-xs text-slate-400", className)}>
      Muallif: <span className="text-slate-200">{video.channel}</span> ·{" "}
      <a href={ytWatchUrl(video.id)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
        YouTube'da ochish
      </a>
    </p>
  );
}
