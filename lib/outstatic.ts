import { OstDocument } from "outstatic";
import { load } from "outstatic/server";
import { remark } from "remark";
import html from "remark-html";

export type PaginaCustom = OstDocument & {
  ordine?: number | string;
  mostraInMenu?: string;
  linkEsterno?: string;
};

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(html, { sanitize: false })
    .process(markdown);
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

export async function getMenuPages(): Promise<PaginaCustom[]> {
  "use cache";
  const db = await load();

  const pages = (await db
    .find({ collection: "pagine", status: "published" }, [
      "title",
      "slug",
      "ordine",
      "mostraInMenu",
      "linkEsterno",
    ])
    .toArray()) as PaginaCustom[];

  return pages
    .filter((p) => p.mostraInMenu?.toLowerCase() === "si")
    .sort((a, b) => (Number(a.ordine) || 99) - (Number(b.ordine) || 99));
}

export async function getPageBySlug(
  slug: string,
): Promise<PaginaCustom | null> {
  "use cache";
  const db = await load();

  const page = (await db
    .find({ collection: "pagine", slug, status: "published" }, [
      "title",
      "slug",
      "content",
      "coverImage",
      "publishedAt",
    ])
    .first()) as PaginaCustom | null;

  return page;
}

export async function getPostBySlug(slug: string) {
  "use cache";
  const db = await load();

  const post = await db
    .find({ collection: "posts", slug, status: "published" }, [
      "title",
      "slug",
      "content",
      "coverImage",
      "publishedAt",
    ])
    .first();

  return post;
}

export type TeamMember = OstDocument & {
  gruppo?: string;
  ruolo?: string;
  ordine?: number | string;
};

export async function getTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  const db = await load();

  const members = (await db
    .find({ collection: "team", status: "published" }, [
      "title",
      "slug",
      "coverImage",
      "gruppo",
      "ruolo",
      "ordine",
    ])
    .toArray()) as TeamMember[];

  return members.sort(
    (a, b) => (Number(a.ordine) || 99) - (Number(b.ordine) || 99),
  );
}

export async function getAllPagesSlugs() {
  "use cache";
  const db = await load();
  const pages = await db
    .find({ collection: "pagine", status: "published" }, ["slug"])
    .toArray();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function getAllPostsSlugs() {
  "use cache";
  const db = await load();
  const posts = await db
    .find({ collection: "posts", status: "published" }, ["slug"])
    .toArray();
  return posts.map((p) => ({ slug: p.slug }));
}
