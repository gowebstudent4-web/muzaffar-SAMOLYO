import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FactsStory } from "@/components/cinema/FactsStory";
import { FilmStrip } from "@/components/cinema/FilmStrip";
import { NextPlane } from "@/components/cinema/NextPlane";
import { ParallaxImage } from "@/components/cinema/ParallaxImage";
import { PlaneHero } from "@/components/cinema/PlaneHero";
import { VideoReel } from "@/components/cinema/VideoReel";
import { SpecList, StatsBand } from "@/components/cinema/SpecsAndStats";
import { WordReveal } from "@/components/cinema/WordReveal";
import { PlaneCard } from "@/components/planes/PlaneCard";
import { Reveal } from "@/components/ui/Reveal";
import { getAdjacentPlanes, getPlane, getRelatedPlanes, planes } from "@/data/planes";
import { SITE_NAME, SITE_URL } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return planes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plane = getPlane(slug);
  if (!plane) return { title: "Topilmadi" };
  const title = `${plane.name} — ${plane.tagline.replace(/\.$/, "")}`;
  const description = `${plane.description.slice(0, 150).trim()}… Texnik ma'lumotlar, galereya, video va qiziqarli faktlar.`;
  const image = plane.images[0].src;
  return {
    title: plane.name,
    description,
    alternates: { canonical: `/planes/${plane.slug}` },
    openGraph: {
      type: "article",
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `/planes/${plane.slug}`,
      images: [{ url: image, width: 1600, height: 1000, alt: plane.images[0].alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function PlanePage({ params }: Props) {
  const { slug } = await params;
  const plane = getPlane(slug);
  if (!plane) notFound();

  const related = getRelatedPlanes(plane, 3);
  const { next } = getAdjacentPlanes(plane.slug);
  const feature = plane.images[1] ?? plane.images[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Bosh sahifa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Katalog", item: `${SITE_URL}/#katalog` },
      { "@type": "ListItem", position: 3, name: plane.name, item: `${SITE_URL}/planes/${plane.slug}` },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PlaneHero plane={plane} />

      {/* Statement */}
      <section id="tafsilot" aria-label="Samolyot haqida" className="scroll-mt-20 py-28 md:py-44">
        <div className="container-x">
          <p className="eyebrow">{plane.type}</p>
          <WordReveal text={plane.description} className="mt-8 max-w-5xl text-[clamp(1.6rem,3.6vw,3.2rem)] font-bold leading-[1.2] tracking-tight" />
        </div>
      </section>

      <ParallaxImage src={feature.src} alt={feature.alt} caption={`${plane.name} — ${plane.country}`} />

      {/* Raqamlar */}
      <section aria-label="Asosiy ko'rsatkichlar" className="py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Raqamlarda</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-extrabold uppercase leading-[1] tracking-tighter sm:text-6xl">Ko'rsatkichlar</h2>
          </Reveal>
          <div className="mt-14">
            <StatsBand plane={plane} />
          </div>
        </div>
      </section>

      {/* Videolar */}
      {plane.videos.length > 0 && (
        <section id="videolar" aria-label={`${plane.name} videolari`} className="scroll-mt-20 border-y border-white/10 bg-ink-950/40 py-24 md:py-32">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow">Video</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-extrabold uppercase leading-[1] tracking-tighter sm:text-6xl">
                {plane.name} <span className="text-sky-gradient">harakatda</span>
              </h2>
              <p className="mt-5 max-w-2xl text-slate-300">Videolar YouTube'dan rasmiy pleyer orqali ko'rsatiladi. Ro'yxatdan boshqa videoni tanlang.</p>
            </Reveal>
            <div className="mt-12">
              <VideoReel videos={plane.videos} planeName={plane.name} />
            </div>
          </div>
        </section>
      )}

      {/* Faktlar (sticky scroll-hikoya) */}
      <FactsStory facts={plane.facts} images={plane.images} name={plane.name} />

      {/* Galereya */}
      <section aria-label="Galereya" className="py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Galereya</p>
            <h2 className="mt-4 text-4xl font-extrabold uppercase leading-[1] tracking-tighter sm:text-6xl">Kadrlar</h2>
          </Reveal>
        </div>
        <div className="mt-12">
          <FilmStrip images={plane.images} />
        </div>
      </section>

      {/* Texnik ma'lumotlar */}
      <section aria-label="Texnik ma'lumotlar" className="pb-24 md:pb-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Texnik ma'lumotlar</p>
            <h2 className="mt-4 text-4xl font-extrabold uppercase leading-[1] tracking-tighter sm:text-6xl">Xususiyatlar</h2>
          </Reveal>
          <div className="mt-12">
            <SpecList plane={plane} />
          </div>
        </div>
      </section>

      {/* Boshqa samolyotlar */}
      <section aria-labelledby="boshqalar" className="border-t border-white/10 py-24 md:py-32">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Davom eting</p>
            <h2 id="boshqalar" className="mt-4 text-4xl font-extrabold uppercase leading-[1] tracking-tighter sm:text-5xl">O'xshash samolyotlar</h2>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PlaneCard plane={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextPlane plane={next} />
    </article>
  );
}
