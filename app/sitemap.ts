import type { MetadataRoute } from "next";
import { getAllPagesSlugs, getAllPostsSlugs } from "@/lib/outstatic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.atleticacairo.it";

  const pages = await getAllPagesSlugs();
  const posts = await getAllPostsSlugs();

  const pageUrls = pages
    .filter((p) => p.slug !== "home")
    .map((p) => ({
      url: `${baseUrl}/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const postUrls = posts.map((post) => ({
    url: `${baseUrl}/news/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...pageUrls,
    ...postUrls,
  ];
}
