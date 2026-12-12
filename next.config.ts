import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  images: { formats: ["image/avif", "image/webp"] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  outputFileTracingIncludes: {
    "/**": ["./outstatic/content/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/chi-siamo/dirigenza-e-allenatori",
        destination: "/dirigenza-e-allenatori",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
