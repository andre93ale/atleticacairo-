import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPageBySlug, getTeamMembers, markdownToHtml } from "@/lib/outstatic";
import fs from "fs";
import path from "path";
import PhotoGallery from "@/components/PhotoGallery";
import CalcoliPercorsi from "@/components/CalcoliPercorsi";
import { getAllPagesSlugs } from "@/lib/outstatic";
import Link from "next/link";

async function TeamSection() {
  const members = await getTeamMembers();

  const dirigenza = members.filter((m) =>
    m.gruppo?.toLowerCase().includes("dirigenza"),
  );
  const allenatori = members.filter((m) =>
    m.gruppo?.toLowerCase().includes("allenatori"),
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

  let galleryImages: string[] = [];
  if (slug === "speciale-45" || slug === "chi-siamo") {
    const folderName = slug === "speciale-45" ? "cena2025" : "origini";
    const galleryDir = path.join(process.cwd(), "public", "images", folderName);
    if (fs.existsSync(galleryDir)) {
      galleryImages = fs
        .readdirSync(galleryDir)
        .filter((file) => /\.(webp|jpe?g|png)$/i.test(file))
        .sort()
        .map((file) => `/images/${folderName}/${file}`);
    }
  }

  const originiSlugs = [
    "chi-siamo",
    "statuto",
    "dirigenza-e-allenatori",
    "speciale-45",
  ];
  const isInOrigini = originiSlugs.includes(slug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://atleticacairo.it",
      },
      ...(isInOrigini
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: "Le Nostre Origini",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: page.title,
              item: `https://atleticacairo.it{slug}`,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: page.title,
              item: `https://atleticacairo.it{slug}`,
            },
          ]),
    ],
  };

  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      {/* Dati strutturati Breadcrumb per Google e Agenti AI */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Barra Breadcrumb visiva */}
      <nav
        aria-label="Percorso di navigazione"
        className="text-sm text-slate-500"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/"
              className="font-medium text-blue-800 hover:underline"
            >
              Home
            </Link>
          </li>
          {isInOrigini && (
            <>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-slate-600">Le Nostre Origini</li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0c101a]">
            {page.title}
          </li>
        </ol>
      </nav>

      <header
        className={`space-y-4 border-b border-slate-200 pb-6 ${
          slug === "safeguarding" ||
          slug === "dirigenza-e-allenatori" ||
          slug === "statuto"
            ? "text-center"
            : ""
        }`}
      >
        <h1 className="text-3xl font-extrabold text-blue-950 md:text-4xl text-center">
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

      {slug === "speciale-45" && <PhotoGallery images={galleryImages} />}

      {slug === "chi-siamo" && (
        <PhotoGallery
          images={galleryImages}
          subtitle="Un po’ della nostra storia.."
          title="Le Nostre Origini"
          description="Qualche foto ricordo delle nostre origini.."
          showCredit={false}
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2850.4764937610794!2d8.279875575880425!3d44.402867103623954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d2c32599a42697%3A0xe51ebd77faa7cc63!2sA.S.D.%20Atletica%20Cairo!5e0!3m2!1sit!2sit!4v1796665115313!5m2!1sit!2sit"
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
      {/* Blocco automatico Calcolo Passo e Velocità */}
      {slug === "calcoli-e-percorsi" && <CalcoliPercorsi />}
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
export async function generateStaticParams() {
  return await getAllPagesSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) return {};

  const description =
    page.description ||
    (page.content
      ? page.content
          .replace(/[#*`>\[\]]/g, "")
          .slice(0, 155)
          .trim() + "..."
      : `${page.title} - A.S.D. Atletica Cairo (Cairo Montenotte, SV)`);

  const imageUrl = page.coverImage || "/images/logo.webp";

  return {
    title: `${page.title} | A.S.D. Atletica Cairo`,
    description,
    openGraph: {
      title: `${page.title} | A.S.D. Atletica Cairo`,
      description,
      url: `https://www.atleticacairo.it/${slug}`,
      siteName: "A.S.D. Atletica Cairo",
      locale: "it_IT",
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | A.S.D. Atletica Cairo`,
      description,
      images: [imageUrl],
    },
  };
}
