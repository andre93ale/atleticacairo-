import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, markdownToHtml } from "@/lib/outstatic";
import { getAllPostsSlugs } from "@/lib/outstatic";
import Image from "next/image";

async function NewsContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const contentHtml = post.content ? await markdownToHtml(post.content) : "";

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-950"
      >
        ← Torna alla Home
      </Link>

      <header className="space-y-3">
        {post.publishedAt && (
          <time className="text-sm font-medium text-slate-500">
            {new Date(post.publishedAt).toLocaleDateString("it-IT", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        )}
        <h1 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
          {post.title}
        </h1>
      </header>

      {post.coverImage && (
        <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-md md:h-96">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            preload
            className="object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none rounded-2xl bg-white p-6 text-[#0c101a] shadow-sm md:p-10 prose-headings:text-blue-950 prose-p:text-[#0c101a] prose-li:text-[#0c101a] prose-strong:text-[#0c101a] prose-a:text-blue-700"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </article>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-slate-500">
          Caricamento articolo...
        </div>
      }
    >
      <NewsContent paramsPromise={params} />
    </Suspense>
  );
}

export async function generateStaticParams() {
  return await getAllPostsSlugs();
}

// Esempio da aggiungere in app/(sito)/news/[slug]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return {};

  const description =
    post.description ||
    (post.content
      ? post.content
          .replace(/[#*`>\[\]]/g, "")
          .slice(0, 155)
          .trim() + "..."
      : `Leggi l'articolo ${post.title} sul sito ufficiale dell'A.S.D. Atletica Cairo.`);

  const imageUrl = post.coverImage || "/images/logo.webp";

  return {
    title: `${post.title} | A.S.D. Atletica Cairo`,
    description,
    openGraph: {
      title: post.title,
      description,
      url: `https://www.atleticacairo.it/news/${slug}`,
      siteName: "A.S.D. Atletica Cairo",
      locale: "it_IT",
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [imageUrl],
    },
  };
}
