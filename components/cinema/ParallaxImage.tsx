"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BLUR_DATA_URL } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}

/** To'liq kenglikdagi rasm: scroll bilan sekin siljiydi va zoom bo'ladi. */
export function ParallaxImage({ src, alt, caption, className = "h-[70svh] md:h-[90svh]", priority }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1.1, 1.05]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-10%]" style={reduce ? undefined : { y, scale }}>
        <Image src={src} alt={alt} fill sizes="100vw" priority={priority} placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-ink-900/30" />
      {caption && (
        <p className="absolute bottom-6 left-5 max-w-md text-xs font-semibold uppercase tracking-[0.3em] text-white/80 sm:bottom-10 sm:left-10">{caption}</p>
      )}
    </div>
  );
}
