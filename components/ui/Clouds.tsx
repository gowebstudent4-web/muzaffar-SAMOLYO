import { cn } from "@/lib/utils";

interface CloudsProps {
  count?: number;
  className?: string;
  /** 0–1 umumiy shaffoflik */
  opacity?: number;
  /** "back" — sekin va xira, "front" — tezroq va yorqinroq */
  tone?: "back" | "front";
}

/** Deterministik (SSR bilan mos) tarzda joylashgan, CSS orqali suzib yuruvchi bulutlar. */
export function Clouds({ count = 7, className, opacity = 1, tone = "back" }: CloudsProps) {
  const items = Array.from({ length: count }, (_, i) => {
    const seed = (i * 7919 + 13) % 100;
    const top = ((i * 37 + seed) % 82) + 4; // %
    const width = tone === "back" ? 340 + ((seed * 5) % 320) : 420 + ((seed * 7) % 380);
    const duration = (tone === "back" ? 120 : 75) + ((seed * 3) % 60);
    const delay = -((i * duration) / count + (seed % 17));
    const op = (0.18 + ((seed % 40) / 100)) * (tone === "front" ? 1.15 : 0.8);
    return { top, width, duration, delay, op };
  });

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} style={{ opacity }}>
      {items.map((c, i) => (
        <svg
          key={i}
          className="cloud"
          viewBox="0 0 400 140"
          width={c.width}
          height={c.width * 0.35}
          style={{ top: `${c.top}%`, left: 0, animationDuration: `${c.duration}s`, animationDelay: `${c.delay}s`, opacity: Math.min(c.op, 0.65) }}
        >
          <defs>
            <radialGradient id={`cl-${tone}-${i}`}>
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.55" stopColor="#f6d6c2" stopOpacity="0.55" />
              <stop offset="1" stopColor="#c9d6e1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="110" cy="84" rx="110" ry="46" fill={`url(#cl-${tone}-${i})`} />
          <ellipse cx="220" cy="66" rx="130" ry="56" fill={`url(#cl-${tone}-${i})`} />
          <ellipse cx="305" cy="88" rx="95" ry="40" fill={`url(#cl-${tone}-${i})`} />
        </svg>
      ))}
    </div>
  );
}
