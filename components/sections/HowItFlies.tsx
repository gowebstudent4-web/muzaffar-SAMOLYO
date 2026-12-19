"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getGsap } from "@/lib/gsap";
import { UI } from "@/data/i18n";
import { useLang } from "@/lib/i18n";

interface Step {
  id: "lift" | "weight" | "thrust" | "drag" | "all";
  name: string;
  tag: string;
  text: string;
  color: string;
  /** Strelka yo'nalishi (gradus, 0 = yuqoriga) */
  angle?: number;
}

const STEPS: Step[] = [
  {
    id: "lift",
    name: "Ko'tarish kuchi",
    tag: "Lift",
    color: "#d9622f",
    angle: 0,
    text: "Qanotning ustki yuzasi egilgan, havo uning ustidan tezroq oqadi. Hosil bo'lgan bosim farqi va qanot havoni pastga burishi (Nyutonning 3-qonuni) samolyotni yuqoriga itaradi.",
  },
  {
    id: "weight",
    name: "Og'irlik",
    tag: "Weight",
    color: "#1c2228",
    angle: 180,
    text: "Yerning tortishish kuchi samolyotni doim pastga tortadi. Yoqilg'i, yo'lovchi va yuk qo'shilgan sari og'irlik ortadi — uchish uchun ko'tarish kuchi undan oshishi kerak.",
  },
  {
    id: "thrust",
    name: "Tortish kuchi",
    tag: "Thrust",
    color: "#2b63a8",
    angle: 90,
    text: "Dvigatellar havoni orqaga otib, samolyotni oldinga suradi. Tortish kuchi tezlik beradi, tezlik esa qanot atrofida ko'tarish kuchini hosil qiladi.",
  },
  {
    id: "drag",
    name: "Qarshilik",
    tag: "Drag",
    color: "#c2405f",
    angle: -90,
    text: "Havo ishqalanishi va qanot ortidagi girdoblar samolyotni sekinlashtiradi. Silliq shakl, qanot uchidagi vinglet va kuchli dvigatellar qarshilikni yengadi.",
  },
  {
    id: "all",
    name: "Hammasi birga",
    tag: "Muvozanat",
    color: "#6d64c4",
    text: "Gorizontal barqaror parvozda ko'tarish og'irlikka, tortish esa qarshilikka teng. Pastdagi sozlagichlar bilan muvozanatni buzib ko'ring: dvigatel quvvatini va hujum burchagini o'zgartiring.",
  },
];

const CX = 400;
const CY = 232;

/** Soddalashtirilgan o'quv modeli (haqiqiy aerodinamika emas, tendensiyani ko'rsatadi). */
function useForces(power: number, alpha: number) {
  return useMemo(() => {
    const stall = alpha > 13;
    let lift = 0.75 * power + 6.25 * alpha;
    if (stall) lift *= 0.55;
    const weight = 70;
    const thrust = power;
    const drag = 0.8 * power + 3 * alpha;
    const dv = lift - weight;
    const dh = thrust - drag;
    return {
      stall,
      lift,
      weight,
      thrust,
      drag,
      vertical: (dv > 6 ? "up" : dv < -6 ? "down" : "hold") as "up" | "down" | "hold",
      horizontal: (dh > 4 ? "up" : dh < -4 ? "down" : "hold") as "up" | "down" | "hold",
      pitch: dv > 6 ? -1 : dv < -6 ? 1 : 0,
    };
  }, [power, alpha]);
}

function Arrow({ len, color, angle, active, label }: { len: number; color: string; angle: number; active: boolean; label: string }) {
  const rad = (angle * Math.PI) / 180;
  const dx = Math.sin(rad);
  const dy = -Math.cos(rad);
  const tipDist = len + 52;
  const tx = CX + dx * tipDist;
  const ty = CY + dy * tipDist + (angle === 0 ? 0 : 5);
  const ease = "transform .7s cubic-bezier(.22,1,.36,1)";
  return (
    <g style={{ opacity: active ? 1 : 0.18, transition: "opacity .5s ease" }}>
      <g transform={`translate(${CX} ${CY}) rotate(${angle})`}>
        <rect x={-4} y={-1} width={8} height={1} rx={0.4} fill={color} style={{ transform: `scaleY(${len})`, transformOrigin: "0 0", transition: ease }} />
        <polygon points="-15,0 15,0 0,-28" fill={color} style={{ transform: `translateY(${-len}px)`, transition: ease }} />
      </g>
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fill={color}
        fontSize={19}
        fontWeight={800}
        style={{ transform: `translate(${tx}px, ${ty}px)`, transition: ease, paintOrder: "stroke", stroke: "#f4f8fc", strokeWidth: 6 }}
      >
        {label}
      </text>
    </g>
  );
}

function Diagram({ focus, power, alpha }: { focus: number; power: number; alpha: number }) {
  const f = useForces(power, alpha);
  const { lang } = useLang();
  const u = UI[lang].physics;
  const all = focus === 4;
  const cap = (v: number, max: number) => Math.max(24, Math.min(v, max));
  const lens = {
    lift: cap(f.lift * 1.3, 175),
    weight: cap(f.weight * 1.3, 175),
    thrust: cap(f.thrust * 2.1, 260),
    drag: cap(f.drag * 2.1, 260),
  };
  return (
    <svg viewBox="0 0 800 440" role="img" aria-label={u.diagramAria} className="h-auto w-full">
      <defs>
        <linearGradient id="hif-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe0f1" />
          <stop offset="0.65" stopColor="#eaf1f8" />
          <stop offset="1" stopColor="#f8e6da" />
        </linearGradient>
      </defs>
      <rect width="800" height="440" rx="28" fill="url(#hif-bg)" />
      <g stroke="#2b5f9e" strokeOpacity="0.08">
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`v${i}`} x1={i * 57} y1="0" x2={i * 57} y2="440" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 63} x2="800" y2={i * 63} />
        ))}
      </g>
      <line x1="30" y1={CY} x2="770" y2={CY} stroke="#2b5f9e" strokeOpacity="0.28" strokeDasharray="6 8" />

      {/* Samolyot (CG atrofida burilgan) */}
      <g style={{ transform: `rotate(${-alpha}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: "transform .6s cubic-bezier(.22,1,.36,1)" }}>
        <svg x={CX - 170} y={CY - 56} width={340} height={113} viewBox="0 0 240 80" overflow="visible">
          <path d="M104 40 L86 20 L106 20 L150 42 Z" fill="#a8bcd2" fillOpacity="0.7" />
          <path d="M14 40 L2 6 L30 6 L60 38 Z" fill="#ffffff" stroke="#9fb3c9" strokeWidth="1" />
          <path d="M8 45 C8 38 22 34 42 34 L192 34 C216 34 233 40 237 46 C233 52 216 56 192 56 L42 56 C22 56 8 52 8 45 Z" fill="#ffffff" stroke="#9fb3c9" strokeWidth="1" />
          <g fill="#0a1328" fillOpacity="0.5">
            {[70, 84, 98, 112, 126, 140, 154].map((x) => (
              <circle key={x} cx={x} cy={43} r={2.2} />
            ))}
          </g>
          <path d="M98 50 L68 77 L96 77 L152 52 Z" fill="#eef3f9" stroke="#9fb3c9" strokeWidth="1" />
          <rect x="112" y="55" width="36" height="12" rx="6" fill="#c9d6e1" stroke="#9fb3c9" strokeWidth="1" />
        </svg>
      </g>
      <circle cx={CX} cy={CY} r={6} fill="#1c2228" stroke="#ffffff" strokeWidth={2.5} />

      <Arrow len={lens.lift} color={STEPS[0].color} angle={0} active={all || focus === 0} label={u.arrows.lift} />
      <Arrow len={lens.weight} color={STEPS[1].color} angle={180} active={all || focus === 1} label={u.arrows.weight} />
      <Arrow len={lens.thrust} color={STEPS[2].color} angle={90} active={all || focus === 2} label={u.arrows.thrust} />
      <Arrow len={lens.drag} color={STEPS[3].color} angle={-90} active={all || focus === 3} label={u.arrows.drag} />

      {f.stall && (
        <g>
          <rect x="250" y="14" width="300" height="38" rx="19" fill="#fde2e6" fillOpacity="0.95" stroke="#c2405f" />
          <text x="400" y="39" textAnchor="middle" fill="#9b2440" fontSize="17" fontWeight="800">
            {u.stall}
          </text>
        </g>
      )}
    </svg>
  );
}

function Controls({ idPrefix, power, alpha, onPower, onAlpha }: { idPrefix: string; power: number; alpha: number; onPower: (v: number) => void; onAlpha: (v: number) => void }) {
  const u = UI[useLang().lang].physics;
  const pct = (v: number, min: number, max: number) => `${((v - min) / (max - min)) * 100}%`;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${idPrefix}-power`} className="flex items-center justify-between text-sm font-bold">
          {u.power} <span className="text-accent">{power}%</span>
        </label>
        <input
          id={`${idPrefix}-power`}
          type="range"
          min={30}
          max={100}
          value={power}
          onChange={(e) => onPower(Number(e.target.value))}
          className="range-accent mt-3"
          style={{ ["--fill" as string]: pct(power, 30, 100) }}
        />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-alpha`} className="flex items-center justify-between text-sm font-bold">
          {u.alpha} <span className="text-accent">{alpha}°</span>
        </label>
        <input
          id={`${idPrefix}-alpha`}
          type="range"
          min={0}
          max={18}
          value={alpha}
          onChange={(e) => onAlpha(Number(e.target.value))}
          className="range-accent mt-3"
          style={{ ["--fill" as string]: pct(alpha, 0, 18) }}
        />
      </div>
    </div>
  );
}

export function HowItFlies() {
  const rootRef = useRef<HTMLElement>(null);
  const [focus, setFocus] = useState(0);
  const [power, setPower] = useState(60);
  const [alpha, setAlpha] = useState(4);
  const f = useForces(power, alpha);
  const { lang } = useLang();
  const u = UI[lang].physics;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap, ScrollTrigger } = getGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-step]");
      panels.forEach((el, i) => {
        // Qaysi qadam ekran markaziga yetgan bo'lsa — o'sha kuch ajratiladi
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => {
            if (self.isActive) setFocus(i);
          },
        });
        if (!reduce) {
          gsap.fromTo(
            el.querySelectorAll("[data-anim]"),
            { opacity: 0.15, y: 40 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: true },
            },
          );
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="qanday-uchadi" aria-labelledby="uchish-title" className="relative scroll-mt-16 py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#e3edf6]/70 to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="uchish-title"
          eyebrow={u.eyebrow}
          title={
            <>
              {u.titleA} <span className="text-sky-gradient">{u.titleB}</span>
            </>
          }
          description={u.desc}
        />

        <div className="mt-14 lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Diagramma (yopishqoq): mobilda blok oqimida, desktopda grid ustuni ichida */}
          <div className="sticky top-[72px] z-20 lg:top-28 lg:col-start-2 lg:row-start-1 lg:self-start">
            <div className="glass-strong rounded-[28px] p-3 sm:p-5">
              <Diagram focus={focus} power={power} alpha={alpha} />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold sm:text-sm" role="status" aria-live="polite">
                <span className="rounded-full bg-white/10 px-3 py-1.5">{u.v[f.vertical]}</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">{u.h[f.horizontal]}</span>
              </div>
              <div className="mt-5 hidden lg:block">
                <Controls idPrefix="d" power={power} alpha={alpha} onPower={(v) => { setPower(v); setFocus(4); }} onAlpha={(v) => { setAlpha(v); setFocus(4); }} />
              </div>
            </div>
          </div>

          {/* Qadamlar */}
          <ol className="lg:col-start-1 lg:row-start-1">
            {STEPS.map((s, i) => (
              <li key={s.id} data-step className="flex min-h-[52vh] flex-col justify-center py-8 lg:min-h-[78vh]">
                <div data-anim className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold text-[#fff] shadow-glow" style={{ background: s.color }}>
                    {i + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-300">{u.steps[i].tag}</span>
                </div>
                <h3 data-anim className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {u.steps[i].name}
                </h3>
                <p data-anim className="mt-4 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
                  {u.steps[i].text}
                </p>
                {s.id === "all" && (
                  <div data-anim className="glass mt-8 rounded-3xl p-5 lg:hidden">
                    <Controls idPrefix="m" power={power} alpha={alpha} onPower={(v) => { setPower(v); setFocus(4); }} onAlpha={(v) => { setAlpha(v); setFocus(4); }} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
