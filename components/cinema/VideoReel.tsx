"use client";

import { useState } from "react";
import { PlayBadge, VideoCredit, YouTubeLite, YouTubeThumb } from "@/components/ui/YouTubeEmbed";
import type { YouTubeVideo } from "@/data/videos";
import { cn } from "@/lib/utils";

/**
 * Samolyot sahifasidagi video bo'limi: katta pleyer + o'ng tomonda ro'yxat.
 * Ro'yxatdan tanlansa — video darhol ijro etiladi.
 */
export function VideoReel({ videos, planeName }: { videos: YouTubeVideo[]; planeName: string }) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const current = videos[index];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        <YouTubeLite key={`${current.id}-${started}`} video={current} autoplay={started} className="border border-white/10 shadow-glass" />
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <h3 className="max-w-2xl text-lg font-extrabold sm:text-xl">{current.title}</h3>
          <VideoCredit video={current} className="pt-1" />
        </div>
      </div>

      {videos.length > 1 && (
        <ul aria-label={`${planeName} videolari`} className="thin-scroll flex gap-3 overflow-x-auto pb-2 lg:max-h-[34rem] lg:flex-col lg:overflow-y-auto lg:overflow-x-visible lg:pb-0 lg:pr-1">
          {videos.map((v, i) => (
            <li key={v.id} className="w-64 shrink-0 lg:w-auto">
              <button
                type="button"
                onClick={() => {
                  setStarted(true);
                  setIndex(i);
                }}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "group flex w-full gap-3 rounded-2xl border p-2.5 text-left transition-colors lg:items-center",
                  i === index ? "border-accent/60 bg-white/10" : "border-white/10 bg-white/[0.03] hover:border-white/30",
                )}
              >
                <span className="relative block aspect-video w-28 shrink-0 overflow-hidden rounded-xl lg:w-32">
                  <YouTubeThumb id={v.id} className="transition-transform duration-500 group-hover:scale-110" />
                  {i === index ? (
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink-950/55 text-[10px] font-bold uppercase tracking-widest text-accent">
                      Tanlangan
                    </span>
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink-950/30">
                      <PlayBadge size="md" />
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 block text-sm font-bold leading-snug">{v.title}</span>
                  <span className="mt-1 block truncate text-xs text-slate-400">{v.channel}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
