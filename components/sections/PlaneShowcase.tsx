"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { planeName, uzMaker } from "@/data/plane-names";
import { PerspectiveGallery, type GalleryItem } from "@/components/ui/perspective-gallery";
import { Reveal } from "@/components/ui/Reveal";
import { CATEGORY_LABELS, planes } from "@/data/planes";
import { PLANE_PRICES, USD_TO_UZS, formatUzs } from "@/data/planes-price";
import { CATEGORY_LABELS_RU, PLANES_RU } from "@/data/planes-ru";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Lang = "uz" | "ru";


const T = {
  uz: {
    eyebrow: "Galereya",
    title: "Barcha samolyotlar",
    desc: "Sichqonchani lenta bo'ylab yurgizing, o'q tugmalaridan foydalaning yoki kartani bosing — pastda ma'lumot almashadi.",
    prev: "Oldingi samolyot",
    next: "Keyingi samolyot",
    more: "Batafsil sahifa",
    lang: "Til",
    distance: "Parvoz masofasi",
    price: "Narxi (taxminan)",
    priceKind: { list: "yangi samolyot, ro'yxat narxi", unit: "bitta nusxaning qiymati", historic: "o'sha davrdagi narx" },
    rate: `Hisob: 1 AQSH dollari ≈ ${USD_TO_UZS.toLocaleString("ru-RU")} so'm. Raqamlar yaxlitlangan, aniq shartnoma narxi boshqacha bo'lishi mumkin.`,
    specs: {
      length: "Uzunligi",
      wingspan: "Qanot kengligi",
      speed: ["Kreyser tezligi", "Maksimal tezlik"],
      range: "Parvoz masofasi",
      ceiling: "Maksimal balandlik",
      capacity: "Sig'imi",
      crew: "Ekipaj",
      first: "Birinchi parvoz",
      maker: "Ishlab chiqaruvchi",
      country: "Mamlakat",
    },
    units: { m: "m", km: "km", speed: "km/soat", year: "-yil", person: "kishi", pax: "yo'lovchi", cargo: "tonna yuk", crew: "kishi" },
  },
  ru: {
    eyebrow: "Галерея",
    title: "Все самолёты",
    desc: "Проведите мышью по ленте, используйте стрелки или нажмите на карточку — информация ниже сменится.",
    prev: "Предыдущий самолёт",
    next: "Следующий самолёт",
    more: "Подробная страница",
    lang: "Язык",
    distance: "Дальность полёта",
    price: "Цена (примерно)",
    priceKind: { list: "новый самолёт, прайс-лист", unit: "стоимость одного экземпляра", historic: "цена того времени" },
    rate: `Расчёт: 1 доллар США ≈ ${USD_TO_UZS.toLocaleString("ru-RU")} сум. Цифры округлены, реальная цена контракта может отличаться.`,
    specs: {
      length: "Длина",
      wingspan: "Размах крыла",
      speed: ["Крейсерская скорость", "Максимальная скорость"],
      range: "Дальность полёта",
      ceiling: "Потолок",
      capacity: "Вместимость",
      crew: "Экипаж",
      first: "Первый полёт",
      maker: "Производитель",
      country: "Страна",
    },
    units: { m: "м", km: "км", speed: "км/ч", year: " год", person: "чел.", pax: "пассажиров", cargo: "т груза", crew: "чел." },
  },
} as const;


export function PlaneShowcase() {
  const { lang } = useLang();
  const [active, setActive] = useState(Math.floor(planes.length / 2));
  const t = T[lang];

  const items: GalleryItem[] = useMemo(
    () =>
      planes.map((p, i) => ({
        title: planeName(p.slug, lang, p.name),
        subtitle: lang === "ru" ? PLANES_RU[p.slug]?.type ?? p.type : p.type,
        hue: (i * 23) % 360,
        image: p.images[0].src,
        alt: p.images[0].alt,
      })),
    [lang],
  );

  const plane = planes[active];
  const ru = PLANES_RU[plane.slug];
  const s = plane.specs;
  const u = t.units;
  const rows: { label: string; value: string }[] = [
    { label: t.specs.length, value: `${formatNumber(s.length)} ${u.m}` },
    { label: t.specs.wingspan, value: `${formatNumber(s.wingspan)} ${u.m}` },
    { label: t.specs.speed[s.speedKind === "kreyser" ? 0 : 1], value: `${formatNumber(s.speed, 0)} ${u.speed}` },
    { label: t.specs.range, value: s.range < 1 ? `${formatNumber(s.range * 1000, 0)} ${u.m}` : `${formatNumber(s.range, 0)} ${u.km}` },
    { label: t.specs.ceiling, value: `${formatNumber(s.ceiling, 0)} ${u.m}` },
    {
      label: s.capacityUnit === "ekipaj" ? t.specs.crew : t.specs.capacity,
      value: `${formatNumber(s.capacity, 0)} ${s.capacityUnit === "ekipaj" ? u.crew : s.capacityUnit === "tonna yuk" ? u.cargo : u.pax}`,
    },
    { label: t.specs.first, value: `${s.firstFlight}${u.year}` },
    { label: t.specs.maker, value: lang === "uz" ? uzMaker(plane.manufacturer) : plane.manufacturer },
    { label: t.specs.country, value: lang === "ru" ? ru?.country ?? plane.country : plane.country },
  ];
  const price = PLANE_PRICES[plane.slug];
  const distance = s.range < 1 ? `${formatNumber(s.range * 1000, 0)} ${u.m}` : `${formatNumber(s.range, 0)} ${u.km}`;
  const tagline = lang === "ru" ? ru?.tagline ?? plane.tagline : plane.tagline;
  const description = lang === "ru" ? ru?.description ?? plane.description : plane.description;

  return (
    <section id="galereya" aria-labelledby="galereya-title" className="relative scroll-mt-16 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="galereya-title" className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              <span className="text-sky-gradient">{t.title}</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">{t.desc}</p>
          </Reveal>

        </div>

        <PerspectiveGallery
          hideHeader
          title={t.title}
          items={items}
          onActiveChange={setActive}
          previousLabel={t.prev}
          nextLabel={t.next}
          className="mt-6 !px-0"
        />

        <article key={plane.slug + lang} lang={lang} aria-live="polite" className="glass mx-auto mt-6 max-w-5xl rounded-[2rem] p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            {plane.categories.map((c, i) => (
              <span
                key={c}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold",
                  i === 0 ? "bg-gradient-to-r from-[#f08a5d] to-accent text-pearl" : "border border-accent/30 text-accent",
                )}
              >
                {lang === "ru" ? CATEGORY_LABELS_RU[c] : CATEGORY_LABELS[c]}
              </span>
            ))}
          </div>
          <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">{planeName(plane.slug, lang, plane.name)}</h3>
          <p className="mt-2 text-lg font-semibold text-sky-gradient">{tagline}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{description}</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-pearl/80 bg-gradient-to-br from-[#dbe6f1] to-pearl/70 p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{t.distance}</p>
              <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-sky-gradient sm:text-4xl">{distance}</p>
            </div>
            {price ? (
              <div className="rounded-3xl border border-pearl/80 bg-gradient-to-br from-[#f8e4d6] to-pearl/70 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">{t.price}</p>
                <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-accent sm:text-4xl">≈ {formatUzs(price.usd, lang)}</p>
                <p className="mt-1 text-xs text-slate-400">${formatNumber(price.usd, 0)} · {t.priceKind[price.kind]}</p>
              </div>
            ) : null}
          </div>
          <p className="mt-3 text-xs text-slate-400">{t.rate}</p>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-600/40 pt-6 sm:grid-cols-3">
            {rows.map((r) => (
              <div key={r.label}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{r.label}</dt>
                <dd className="mt-1 text-lg font-extrabold tabular-nums">{r.value}</dd>
              </div>
            ))}
          </dl>

          <Link href={`/planes/${plane.slug}`} className="btn-primary mt-8">
            {t.more} <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>
    </section>
  );
}
