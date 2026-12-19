import Link from "next/link";
import { Clouds } from "@/components/ui/Clouds";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 text-center">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-800 to-ink-700" />
      <Clouds count={6} />
      <div className="relative">
        <p className="eyebrow">404 xato</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-6xl">Samolyot yo'ldan adashdi</h1>
        <p className="mx-auto mt-5 max-w-md text-slate-300">Bu sahifa mavjud emas yoki ko'chirilgan. Katalogga qaytib, boshqa samolyotni tanlang.</p>
        <Link href="/#katalog" className="btn-primary mt-8">
          Katalogga qaytish
        </Link>
      </div>
    </section>
  );
}
