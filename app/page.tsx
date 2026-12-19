import dynamic from "next/dynamic";
import { Catalog } from "@/components/sections/Catalog";
import { PlaneShowcase } from "@/components/sections/PlaneShowcase";
import { Records } from "@/components/sections/Records";
import { CabinToSkyFilmHero } from "@/components/ui/cabin-to-sky-film-hero";
import { SITE_NAME, SITE_URL } from "@/lib/utils";

// GSAP ishlatiladigan og'ir bo'limlar alohida chunk sifatida yuklanadi (SSR saqlanadi)
const HowItFlies = dynamic(() => import("@/components/sections/HowItFlies").then((m) => m.HowItFlies));
const Timeline = dynamic(() => import("@/components/sections/Timeline").then((m) => m.Timeline));
const VideoGallery = dynamic(() => import("@/components/sections/VideoGallery").then((m) => m.VideoGallery));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "uz",
  description: "Samolyotlar haqida o'zbek tilidagi ma'lumot sayti: katalog, tarix, rekordlar va video.",
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="film-hero">
        <CabinToSkyFilmHero />
      </div>
      <PlaneShowcase />
      <Catalog />
      <HowItFlies />
      <Timeline />
      <Records />
      <VideoGallery />
    </>
  );
}
