import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPageBySlug, getTeamMembers, markdownToHtml } from "@/lib/outstatic";

async function TeamSection() {
  const members = await getTeamMembers();

  const dirigenza = members.filter(
    (m) => m.gruppo?.toLowerCase().trim() === "dirigenza",
  );
  const allenatori = members.filter(
    (m) => m.gruppo?.toLowerCase().trim() === "allenatori",
  );

  const presidente = dirigenza.find(
    (m) =>
      m.ruolo?.toLowerCase().includes("presidente") &&
      !m.ruolo?.toLowerCase().includes("vice"),
  );
  const altriDirigenti = dirigenza.filter((m) => m.slug !== presidente?.slug);

  return (
    <div className="space-y-16 pt-4">
      {/* SEZIONE DIRIGENZA */}
      <section className="space-y-10">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-800">
            Organigramma Societario
          </span>
          <h2 className="mt-1 text-3xl font-extrabold uppercase text-blue-950 md:text-4xl">
            Dirigenza
          </h2>
        </div>

        {/* Presidente in evidenza in cima */}
        {presidente && (
          <div className="mx-auto flex max-w-sm flex-col items-center rounded-2xl bg-white p-6 text-center shadow-md">
            {presidente.coverImage ? (
              <img
                src={presidente.coverImage}
                alt={presidente.title}
                className="h-64 w-56 rounded-xl object-cover object-top shadow-sm"
              />
            ) : (
              <div className="flex h-64 w-56 items-center justify-center rounded-xl bg-slate-200 text-sm text-slate-500">
                Nessuna foto
              </div>
            )}
            <h3 className="mt-5 text-2xl font-extrabold text-blue-950">
              {presidente.title}
            </h3>
            {presidente.ruolo && (
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-amber-600">
                {presidente.ruolo}
              </p>
            )}
          </div>
        )}

        {/* Altri Dirigenti e Medico Ufficiale */}
        {altriDirigenti.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {altriDirigenti.map((member) => (
              <div
                key={member.slug}
                className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm transition hover:shadow-md"
              >
                {member.coverImage ? (
                  <img
                    src={member.coverImage}
                    alt={member.title}
                    className="h-60 w-48 rounded-xl object-cover object-top"
                  />
                ) : (
                  <div className="flex h-60 w-48 items-center justify-center rounded-xl bg-slate-200 text-sm text-slate-500">
                    Nessuna foto
                  </div>
                )}
                <h3 className="mt-4 text-xl font-bold text-blue-950">
                  {member.title}
                </h3>
                {member.ruolo && (
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {member.ruolo}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SEZIONE ALLENATORI */}
      {allenatori.length > 0 && (
        <section className="space-y-10 border-t border-slate-200 pt-12">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-800">
              Staff Tecnico
            </span>
            <h2 className="mt-1 text-3xl font-extrabold uppercase text-blue-950 md:text-4xl">
              Allenatori
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allenatori.map((coach) => (
              <div
                key={coach.slug}
                className="flex flex-col items-center rounded-2xl bg-white p-5 text-center shadow-sm transition hover:shadow-md"
              >
                {coach.coverImage ? (
                  <img
                    src={coach.coverImage}
                    alt={coach.title}
                    className="h-56 w-44 rounded-xl object-cover object-top"
                  />
                ) : (
                  <div className="flex h-56 w-44 items-center justify-center rounded-xl bg-slate-200 text-sm text-slate-500">
                    Nessuna foto
                  </div>
                )}
                <h3 className="mt-4 text-lg font-bold text-blue-950">
                  {coach.title}
                </h3>
                {coach.ruolo && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {coach.ruolo}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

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
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <header
        className={`space-y-4 border-b border-slate-200 pb-6 ${
          slug === "safeguarding" || slug === "dirigenza-e-allenatori"
            ? "text-center"
            : ""
        }`}
      >
        <h1 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
          {page.title}
        </h1>
      </header>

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
          className={`prose max-w-none text-left text-[#0c101a] ${
            slug === "safeguarding"
              ? "[&_h1]:text-center [&_h2]:text-center [&_h3]:text-center"
              : ""
          }`}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      )}

      {/* Blocco automatico Dirigenza e Allenatori */}
      {slug === "dirigenza-e-allenatori" && <TeamSection />}

      {/* Blocco automatico PDF Safeguarding */}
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

      {/* Blocco automatico Contatti e Mappa */}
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
              title="Mappa Stadio Cesare Brin Cairo Montenotte"
              src="https://google.com"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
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
