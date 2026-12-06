import Link from "next/link";
import { getHomeData, markdownToHtml } from "@/lib/outstatic";

export default async function HomePage() {
  const { homePage, latestPosts } = await getHomeData();
  const homeHtml = homePage?.content
    ? await markdownToHtml(homePage.content)
    : "";

  return (
    <div className="space-y-16">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden rounded-2xl bg-blue-950 px-6 py-16 text-white shadow-xl md:px-12 md:py-24">
        {homePage?.coverImage && (
          <img
            src={homePage.coverImage}
            alt="Atletica Cairo"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <div className="relative z-10 max-w-3xl space-y-6">
          <span className="inline-block rounded-full bg-blue-800/90 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-100">
            Cairo Montenotte (SV) • Dal 1980
          </span>
          <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Associazione Sportiva Dilettantistica ATLETICA CAIRO
          </h1>
          <p className="text-lg text-blue-100">
            Corsa, pista, preparazione atletica e passione sportiva per giovani
            e adulti allo Stadio Comunale &ldquo;Cesare Brin&rdquo;.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/contatti"
              className="rounded-lg bg-amber-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Contattaci
            </Link>
            <Link
              href="/chi-siamo"
              className="rounded-lg border border-white/40 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              La nostra storia
            </Link>
          </div>
        </div>
      </section>

      {/* 2. NEWS & EVENTI */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
          News ed Eventi
        </h2>
        {latestPosts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                {post.coverImage ? (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-blue-100 text-sm font-medium text-blue-800">
                    Atletica Cairo
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-blue-950">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm text-slate-600">
                    {post.description || post.content.slice(0, 140) + "..."}
                  </p>
                  <Link
                    href={`/news/${post.slug}`}
                    className="mt-4 inline-flex items-center text-sm font-bold text-blue-700 hover:text-blue-900"
                  >
                    Continua a leggere →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            Nessuna news pubblicata al momento. Crea il primo articolo su
            Outstatic nella collection <strong>posts</strong>!
          </p>
        )}
      </section>

      {/* 3. SEZIONE PASSIONE */}
      <section className="grid items-center gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-950 md:text-3xl">
            {homePage?.title || "Lo Sport la nostra Passione"}
          </h2>
          {homeHtml ? (
            <div
              className="prose prose-slate max-w-none text-slate-700"
              dangerouslySetInnerHTML={{ __html: homeHtml }}
            />
          ) : (
            <p className="leading-relaxed text-slate-700">
              L&apos;Associazione Sportiva Dilettantistica &ldquo;Atletica
              Cairo&rdquo; nasce nel marzo 1980 per aggregazione spontanea di
              amanti dell&apos;atletica leggera.
            </p>
          )}
          <Link
            href="/chi-siamo"
            className="inline-block rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Scopri chi siamo
          </Link>
        </div>
        <div className="overflow-hidden rounded-xl bg-slate-100">
          <img
            src={homePage?.coverImage || "/images/bg_group.webp"}
            alt="Gruppo Atletica Cairo"
            className="h-full max-h-80 w-full object-cover"
          />
        </div>
      </section>

      {/* 4. PUNTI DI FORZA & 5XMILLE */}
      <section className="space-y-8">
        <h2 className="text-center text-2xl font-bold text-blue-950 md:text-3xl">
          Vieni a far parte della squadra
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Condividi la Passione",
            "Iscrizione FIDAL",
            "Strutture attrezzate",
            "Materiale tecnico",
          ].map((title, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-blue-900">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-amber-500 px-6 py-10 text-center text-slate-950 shadow-md md:px-12">
        <h2 className="text-2xl font-extrabold uppercase tracking-wide md:text-3xl">
          Dona il tuo 5 x Mille all&apos;Atletica Cairo
        </h2>
        <div className="mt-4 inline-block rounded-lg bg-slate-950 px-6 py-3 font-mono text-xl font-bold tracking-widest text-amber-400">
          92001060091
        </div>
      </section>
    </div>
  );
}
