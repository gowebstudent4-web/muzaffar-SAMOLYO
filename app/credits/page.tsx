import type { Metadata } from "next";
import Link from "next/link";
import credits from "@/data/credits.json";
import { planes } from "@/data/planes";
import { HERO_EDIT, PLANE_VIDEOS, galleryVideos, ytWatchUrl } from "@/data/videos";

export const metadata: Metadata = {
  title: "Kreditlar — rasm va video mualliflari",
  description: "Saytda ishlatilgan fotosuratlar (Wikimedia Commons) va YouTube videolarning mualliflari, litsenziyalari va manbalari.",
  alternates: { canonical: "/credits" },
};

type Entry = { file: string; title: string; author: string; license: string; source: string };
const data = credits as Record<string, Entry[]>;

export default function CreditsPage() {
  return (
    <section className="container-x pb-28 pt-36">
      <p className="eyebrow">Kreditlar</p>
      <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-tighter sm:text-6xl">Rasm va video mualliflari</h1>
      <p className="mt-6 max-w-2xl text-slate-300">
        Fotosuratlar — Wikimedia Commons dagi ochiq litsenziyali (CC BY, CC BY-SA, CC0, Public domain) fayllar. Videolar — YouTube'dagi mualliflarga tegishli bo'lib,
        saytda faqat rasmiy YouTube pleyeri orqali ko'rsatiladi (yuklab olinmagan). Mualliflarga minnatdormiz — nomini bosib, asl sahifaga o'tishingiz mumkin.
      </p>

      <h2 className="mt-14 text-2xl font-extrabold">Fotosuratlar</h2>
      <div className="mt-6 space-y-12">
        {planes.map((p) =>
          data[p.slug]?.length ? (
            <div key={p.slug}>
              <h2 className="text-xl font-extrabold">
                <Link href={`/planes/${p.slug}`} className="hover:text-accent">
                  {p.name}
                </Link>
              </h2>
              <ul className="mt-4 divide-y divide-white/10 border-y border-white/10 text-sm">
                {data[p.slug].map((c) => (
                  <li key={c.file} className="grid gap-1 py-3 sm:grid-cols-[1.6fr_1fr_auto] sm:gap-6">
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="break-words text-slate-100 underline-offset-4 hover:text-accent hover:underline">
                      {c.title}
                    </a>
                    <span className="text-slate-300">{c.author}</span>
                    <span className="font-semibold text-accent">{c.license}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </div>

      <h2 className="mt-20 text-2xl font-extrabold">Videolar</h2>
      <div className="mt-6 space-y-12">
        <div>
          <h3 className="text-xl font-extrabold">Bosh sahifa va galereya</h3>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10 text-sm">
            {[HERO_EDIT, ...galleryVideos].map((v) => (
              <li key={v.id} className="grid gap-1 py-3 sm:grid-cols-[1.6fr_1fr] sm:gap-6">
                <a href={ytWatchUrl(v.id)} target="_blank" rel="noopener noreferrer" className="break-words text-slate-100 underline-offset-4 hover:text-accent hover:underline">
                  {v.title}
                </a>
                <span className="text-slate-300">{v.channel}</span>
              </li>
            ))}
          </ul>
        </div>
        {planes.map((p) =>
          PLANE_VIDEOS[p.slug]?.length ? (
            <div key={p.slug}>
              <h3 className="text-xl font-extrabold">
                <Link href={`/planes/${p.slug}`} className="hover:text-accent">
                  {p.name}
                </Link>
              </h3>
              <ul className="mt-4 divide-y divide-white/10 border-y border-white/10 text-sm">
                {PLANE_VIDEOS[p.slug].map((v) => (
                  <li key={v.id} className="grid gap-1 py-3 sm:grid-cols-[1.6fr_1fr] sm:gap-6">
                    <a href={ytWatchUrl(v.id)} target="_blank" rel="noopener noreferrer" className="break-words text-slate-100 underline-offset-4 hover:text-accent hover:underline">
                      {v.title}
                    </a>
                    <span className="text-slate-300">{v.channel}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </div>
    </section>
  );
}
