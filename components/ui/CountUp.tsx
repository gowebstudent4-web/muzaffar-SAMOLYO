"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { formatNumber } from "@/lib/utils";

interface CountUpProps {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Raqamni 0 dan `value` gacha sanaydi (ko'rinish maydoniga kirganda).
 * Server HTML da yakuniy qiymat turadi (SEO / JS o'chiq holat uchun).
 */
export function CountUp({ value, decimals, duration = 1.9, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const started = useRef(false);

  // Mount: sanoq boshlanmaguncha 0 ko'rsatish (reduced-motion bo'lmasa)
  useEffect(() => {
    if (reduce || started.current || !ref.current) return;
    ref.current.textContent = formatNumber(0, decimals);
  }, [reduce, decimals]);

  useEffect(() => {
    if (!inView || reduce) return;
    started.current = true;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = formatNumber(v, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, duration]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {formatNumber(value, decimals)}
    </span>
  );
}
