import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPageBySlug, markdownToHtml } from "@/lib/outstatic";

async function PageContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const contentHtml = page.content ? await markdownToHtml(page.content) : "";

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-8">
      <header
        className={`space-y-4 border-b border-slate-200 pb-6 ${
          slug === "safeguarding" ? "text-center" : ""
        }`}
      >
        <h1 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
          {page.title}
        </h1>
      </header>
      <h3 className="text-lg font-bold text-blue-950 md:text-xl text-center">
        Tutela dei Diritti
      </h3>
      {page.coverImage && (
        <div className="overflow-hidden rounded-2xl shadow-md">
          <img
            src={page.coverImage}
            alt={page.title}
            className="max-h-96 w-full object-cover"
          />
        </div>
      )}

      {contentHtml && (
        <div
          className="prose max-w-none text-[#0c101a]"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      )}

      {/* Blocco pulsante PDF specifico per la pagina Safeguarding */}
      {slug === "safeguarding" && (
        <div className="flex flex-col items-center space-y-6 pt-2 text-center">
          <h2 className="max-w-xl text-2xl font-extrabold leading-snug text-[#172554] md:text-3xl">
            Leggi Il Testo Integrale Sottoscritto Dall&apos;Atletica Cairo
          </h2>
          <a
            href="/documents/SAFEGUARDING.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-[#172554] px-8 py-4 text-sm font-bold uppercase tracking-wider text-amber-400 shadow-md transition hover:bg-blue-900 hover:shadow-lg md:text-base"
          >
            IL TESTO INTEGRALE SAFEGUARDING
          </a>
        </div>
      )}

      {slug === "contatti" && (
        <section className="grid gap-6 rounded-2xl bg-blue-950 p-6 text-white shadow-md md:grid-cols-2 md:p-8">
          <div className="space-y-3 text-sm">
            <h2 className="text-xl font-bold text-amber-400">
              Sede e Segreteria
            </h2>
            <p>
              <strong>Stadio Comunale &ldquo;Cesare Brin&rdquo;</strong>
              <br />
              Località Vesima — 17014 Cairo Montenotte (SV)
            </p>
            <p>
              <strong>Telefono:</strong> +39 019 502205
              <br />
              <strong>Cellulare:</strong> +39 320 479 9526
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:cairoatletica@gmail.com"
                className="text-amber-400 underline"
              >
                cairoatletica@gmail.com
              </a>
              <br />
              <strong>PEC:</strong> atleticacairo@pec.it
            </p>
            <p className="pt-2 text-blue-200">
              <strong>Orario Segreteria:</strong> Lunedì dalle 17.00 alle 18.30
            </p>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2850.4218542681106!2d8.280336275880474!3d44.40398850354965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d2c29ec095c181%3A0x3c06b38f753287f8!2sStadio%20Brin!5e0!3m2!1sit!2sit!4v1796581932476!5m2!1sit!2sit"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </section>
      )}
    </article>
  );
}

export default function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-slate-500">
          Caricamento pagina...
        </div>
      }
    >
      <PageContent paramsPromise={params} />
    </Suspense>
  );
}
