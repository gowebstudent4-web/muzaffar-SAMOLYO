"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LangProvider } from "@/lib/i18n";

/** Foydalanuvchi "harakatni kamaytirish" ni yoqqan bo'lsa, Framer Motion transform animatsiyalarini o'chiradi. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>{children}</LangProvider>
    </MotionConfig>
  );
}
