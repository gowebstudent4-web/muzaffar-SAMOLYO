"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { PlaneIcon } from "@/components/ui/PlaneIcon";

/**
 * O'ng chetdagi vertikal "parvoz yo'li": sahifa scroll bo'lgani sayin samolyot pastga siljiydi
 * va orqasida iz (contrail) qoladi.
 */
export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const top = useTransform(p, (v) => `${v * 100}%`);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-4 top-[22vh] z-30 hidden h-[52vh] w-6 lg:block xl:right-7">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/15" />
      <motion.div className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-transparent to-accent" style={{ height: top }} />
      <motion.div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top }}>
        <PlaneIcon className="h-4 w-12 rotate-90 text-accent drop-shadow-[0_3px_8px_rgba(204,90,44,0.45)]" />
      </motion.div>
    </div>
  );
}
