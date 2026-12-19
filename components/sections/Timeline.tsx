"use client";

import { useEffect, useRef } from "react";
import { PlaneIcon } from "@/components/ui/PlaneIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/data/timeline";
import { getGsap } from "@/lib/gsap";
import { TIMELINE_RU } from "@/data/content-ru";
import { UI } from "@/data/i18n";
import { useLang } from "@/lib/i18n";

export function Timeline() {
  const { lang } = useLang();
  const u = UI[lang].timeline;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    // Harakat ruxsat etilgan bo'lsa: pin + gorizontal scroll. Aks holda — oddiy gorizontal scroll (CSS).
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            if (planeRef.current) planeRef.current.style.left = `${self.progress * 100}%`;
          },
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-tl-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 92%", end: "left 58%", scrub: true },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    /* GSAP `pin` bo'limni `pin-spacer` ichiga o'raydi. React bo'limni o'zini emas, shu tashqi o'ramni
       olib tashlashi uchun (aks holda "removeChild ... not a child of this node" xatosi chiqadi) — div ichida. */
    <div>
    <section ref={sectionRef} id="tarix" aria-labelledby="tarix-title" className="relative scroll-mt-0 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#f8e4d6] to-transparent" />
      <div className="flex min-h-[100svh] flex-col justify-center py-24">
        <div className="container-x">
          <SectionHeading
            id="tarix-title"
            eyebrow={u.eyebrow}
            title={
              <>
                {u.titleA} <span className="text-sky-gradient">{u.titleB}</span>
              </>
            }
            description={u.desc}
          />
        </div>

        <div className="mt-10 w-full motion-reduce:thin-scroll motion-reduce:overflow-x-auto motion-reduce:pb-6 md:mt-14">
          <ol ref={trackRef} className="relative flex w-max items-center gap-5 pl-[6vw] pr-[18vw] will-change-transform md:gap-8">
            {/* markaziy chiziq */}
            <span aria-hidden="true" className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-accent/70 via-[#6d64c4]/40 to-transparent" />
            {timeline.map((e0, i) => {
              const r = lang === "ru" ? TIMELINE_RU[i] : undefined;
              const e = { year: r?.year ?? e0.year, title: r?.title ?? e0.title, text: r?.text ?? e0.text };
              return (
              <li
                key={e0.year}
                data-tl-card
                className={`relative w-[78vw] max-w-[360px] shrink-0 sm:w-[340px] ${i % 2 === 0 ? "md:-translate-y-8" : "md:translate-y-8"}`}
              >
                <article className="glass rounded-3xl p-6 sm:p-7">
                  <p className="text-5xl font-extrabold leading-none tracking-tight text-sky-gradient sm:text-6xl">{e.year}</p>
                  <h3 className="mt-4 text-xl font-extrabold">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{e.text}</p>
                </article>
              </li>
              );
            })}
          </ol>
        </div>

        <div className="container-x mt-10 motion-reduce:hidden md:mt-14" aria-hidden="true">
          <div className="relative h-1 rounded-full bg-white/10">
            <div ref={barRef} className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#5b8fc7] via-[#6d64c4] to-accent" />
            <div ref={planeRef} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-accent" style={{ left: "0%" }}>
              <PlaneIcon className="h-5 w-16 drop-shadow-[0_4px_10px_rgba(204,90,44,0.45)]" />
            </div>
          </div>
          <div className="mt-3 flex justify-between text-xs font-semibold uppercase tracking-widest text-slate-400">
            <span>1783</span>
            <span>{u.today}</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}

