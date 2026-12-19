import Image from "next/image";
import Link from "next/link";
import type { Plane } from "@/data/planes";
import { BLUR_DATA_URL } from "@/lib/utils";

/** Sahifa oxirida: keyingi samolyotga katta kinematografik taklif. */
export function NextPlane({ plane }: { plane: Plane }) {
  const img = plane.images[1] ?? plane.images[0];
  return (
    <Link href={`/planes/${plane.slug}`} className="group relative flex min-h-[75svh] items-end overflow-hidden" aria-label={`Keyingi samolyot: ${plane.name}`}>
      <Image src={img.src} alt="" fill sizes="100vw" placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/30" />
      <div className="container-x relative pb-16 md:pb-24">
        <p className="eyebrow">Keyingi samolyot</p>
        <p className="mt-4 max-w-5xl text-balance text-[clamp(2.4rem,8vw,7rem)] font-extrabold uppercase leading-[0.95] tracking-tighter transition-transform duration-700 group-hover:translate-x-3">
          {plane.name}
        </p>
        <span className="mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-accent">
          Kashf qilish
          <span aria-hidden="true" className="block h-px w-12 bg-accent transition-all duration-500 group-hover:w-24" />
        </span>
      </div>
    </Link>
  );
}
