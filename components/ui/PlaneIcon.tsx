import type { SVGProps } from "react";

/**
 * Yon tomondan ko'rinadigan samolyot siluet-ikonkasi (burni o'ngga qaragan).
 * `currentColor` bilan bo'yaladi.
 */
export function PlaneIcon({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 80" fill="none" aria-hidden="true" focusable="false" className={className} {...rest}>
      {/* uzoqdagi qanot */}
      <path d="M104 40 L86 20 L106 20 L150 42 Z" fill="currentColor" fillOpacity="0.55" />
      {/* dum stabilizatori */}
      <path d="M14 40 L2 6 L30 6 L60 38 Z" fill="currentColor" fillOpacity="0.9" />
      {/* fyuzelyaj */}
      <path
        d="M8 45 C8 38 22 34 42 34 L192 34 C216 34 233 40 237 46 C233 52 216 56 192 56 L42 56 C22 56 8 52 8 45 Z"
        fill="currentColor"
      />
      {/* oynalar */}
      <g fill="#ffffff" fillOpacity="0.85">
        <circle cx="70" cy="43" r="2.2" />
        <circle cx="84" cy="43" r="2.2" />
        <circle cx="98" cy="43" r="2.2" />
        <circle cx="112" cy="43" r="2.2" />
        <circle cx="126" cy="43" r="2.2" />
        <circle cx="140" cy="43" r="2.2" />
        <circle cx="154" cy="43" r="2.2" />
        <path d="M205 39 C214 39 222 41 227 45 L205 45 Z" />
      </g>
      {/* yaqindagi qanot */}
      <path d="M98 50 L68 77 L96 77 L152 52 Z" fill="currentColor" fillOpacity="0.95" />
      {/* dvigatel */}
      <rect x="112" y="55" width="36" height="12" rx="6" fill="currentColor" fillOpacity="0.8" />
      <rect x="144" y="57" width="4" height="8" rx="2" fill="#ffffff" fillOpacity="0.7" />
    </svg>
  );
}
