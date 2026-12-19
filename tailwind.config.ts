import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /*
         * "Tong osmoni" palitrasi — bosh sahifadagi film hero ranglaridan olingan.
         * Eski token nomlari saqlangan, shuning uchun komponentlar o'zgarishsiz yangi rangga o'tadi:
         *   ink-*   → yorug' sirtlar (bulut, marvarid, och osmon)
         *   white   → grafit (asosiy matn va chiziqlar rangi)
         *   slate-* → grafitning yumshoq tuslari (ikkinchi darajali matn)
         */
        ink: {
          950: "#dfe7f0", // osmon-kulrang (footer, eng chuqur fon)
          900: "#eef0f2", // salqin qog'oz — asosiy fon
          800: "#f7f8f9", // marvarid oq — kartalar
          700: "#dbe6f1", // och osmon
          600: "#c9d6e1", // xira ko'k
        },
        white: "rgb(28 34 40 / <alpha-value>)",
        slate: {
          50: "#1c2228",
          100: "#232a32",
          200: "#2f3842",
          300: "#46515d",
          400: "#66717e",
          500: "#88929d",
          600: "#a8afb5",
        },
        sky: {
          glow: "#5b8fc7",
          deep: "#2b5f9e",
          soft: "#c9d6e1",
        },
        // Quyosh botishi: mis-shaftoli (matn uchun yetarli kontrast)
        accent: {
          DEFAULT: "#cc5a2c",
          soft: "#f2a37a",
          deep: "#a5441d",
        },
        dusk: {
          peach: "#f6c9a8",
          rose: "#e9a3b4",
          lilac: "#b9b3e6",
          coral: "#e8795a",
        },
        pearl: "#ffffff",
        // shadcn-uslubidagi semantik tokenlar (perspective-gallery va shunga o'xshash komponentlar uchun)
        background: "transparent",
        foreground: "#1c2228",
        muted: { DEFAULT: "#e3edf6", foreground: "#66717e" },
        ring: "#cc5a2c",
      },
      boxShadow: {
        glass: "0 24px 60px -28px rgba(43, 74, 112, 0.35), 0 2px 6px -2px rgba(43, 74, 112, 0.08)",
        glow: "0 12px 34px -8px rgba(232, 121, 90, 0.55)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate3d(-15%, 0, 0)" },
          "100%": { transform: "translate3d(115%, 0, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
