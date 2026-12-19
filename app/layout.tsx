import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Providers } from "@/components/providers";
import { SITE_NAME, SITE_URL } from "@/lib/utils";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
});

const DESCRIPTION =
  "Samolyotlar olami: Boeing, Airbus, Concorde, SR-71, An-225 Mriya va boshqalar. Katalog, texnik ma'lumotlar, aviatsiya tarixi, rekordlar va video galereya — o'zbek tilida.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — samolyotlar olami`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: ["samolyotlar", "aviatsiya", "Boeing", "Airbus", "Concorde", "SR-71", "An-225", "samolyot katalogi", "aviatsiya tarixi"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — samolyotlar olami`,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${SITE_NAME}: samolyotlar olami` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — samolyotlar olami`,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#eef0f2",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

// Preloader sessiyada allaqachon ko'rsatilgan bo'lsa, birinchi paintdan oldin yashirish (miltillashsiz)
const preloadGuard = `try{if(sessionStorage.getItem('osmon-preloaded')==='1')document.documentElement.setAttribute('data-preloaded','')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadGuard }} />
        {/* Film hero shriftlari: Hanken Grotesk + Instrument Serif (italic) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
        />
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-accent px-5 py-3 text-sm font-bold text-ink-950 transition focus:translate-y-0"
          >
            Asosiy mazmunga o'tish
          </a>
          <Preloader />
          <Navbar />
          <ScrollRail />
          <main id="main">{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
