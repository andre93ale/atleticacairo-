import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/outstatic", "/api/"],
    },
    sitemap: "https://atleticacairo.it",
  };
}
