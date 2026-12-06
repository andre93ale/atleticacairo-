import { load } from "outstatic/server";
import { remark } from "remark";
import html from "remark-html";

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

export async function getHomeData() {
  "use cache";
  const db = await load();

  const homePage = await db
    .find({ collection: "pagine", slug: "home", status: "published" }, [
      "title",
      "content",
      "coverImage",
    ])
    .first();

  const latestPosts = await db
    .find({ collection: "posts", status: "published" }, [
      "title",
      "slug",
      "publishedAt",
      "coverImage",
      "description",
      "content",
    ])
    .sort({ publishedAt: -1 })
    .limit(3)
    .toArray();

  return { homePage, latestPosts };
}
