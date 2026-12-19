/** @type {import('next').NextConfig} */
const nextConfig = {
  // Alohida papkada tekshirish uchun (ikkinchi dev server .next ni buzmasligi uchun)
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
    // Wikimedia / Unsplash / Pexels rasmlarini to'g'ridan-to'g'ri ishlatmoqchi bo'lsangiz,
    // domenini shu yerga qo'shing. Tavsiya: rasmlarni yuklab olib /public/images ga qo'ying.
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
