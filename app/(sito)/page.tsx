import Link from "next/link";
import { getHomeData, markdownToHtml } from "@/lib/outstatic";
import dynamic from "next/dynamic";
const CinquePerMilleModal = dynamic(
  () => import("@/components/CinquePerMilleModal"),
);
import Image from "next/image";

export default async function HomePage() {
  const { homePage, latestPosts } = await getHomeData();
  const homeHtml = homePage?.content
    ? await markdownToHtml(homePage.content)
    : "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "A.S.D. Atletica Cairo",
    alternateName: "Atletica Cairo",
    url: "https://atleticacairo.it",
    logo: "https://www.atleticacairo.it/images/logo.webp",
    image: "https://www.atleticacairo.it/images/logo.webp",
    description:
      "Associazione Sportiva Dilettantistica Atletica Cairo fondata nel 1980. Corsi di atletica leggera, corsa, pista e preparazione atletica allo Stadio Comunale Cesare Brin di Cairo Montenotte (SV).",
    foundingDate: "1980-03",
    sport: "Atletica Leggera",
    memberOf: {
      "@type": "SportsOrganization",
      name: "F.I.D.A.L. - Federazione Italiana Atletica Leggera",
    },
    telephone: "+39-019-502205",
    email: "cairoatletica@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Località Vesima - Stadio Comunale Cesare Brin",
      addressLocality: "Cairo Montenotte",
      addressRegion: "SV",
      postalCode: "17014",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 44.403985,
      longitude: 8.282911,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Monday",
        opens: "17:00",
        closes: "18:30",
      },
    ],
    sameAs: [
      "https://www.facebook.com/AtleticaCairo",
      "https://www.instagram.com/atleticacairo/",
      "https://www.fidal.it/societa/Atletica-Cairo/SV021",
    ],
  };
  return (
    <div className="space-y-16">
      {/* Dati strutturati SEO Locale per Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 1. HERO BANNER (Larghezza piena edge-to-edge sotto l'header trasparente) */}
      <section className="relative w-full overflow-hidden bg-blue-950 pt-36 pb-20 text-white shadow-xl md:pt-44 md:pb-28">
        {homePage?.coverImage && (
          <Image
            src={homePage.coverImage}
            alt="Atletica Cairo"
            fill
            sizes="100vw"
            preload
            quality={65}
            fetchPriority="high"
            className="object-cover opacity-55"
          />
        )}
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-3xl space-y-6 text-center md:mx-0 md:text-left">
            <span className="inline-block rounded-full bg-blue-950/75 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
              Cairo Montenotte (SV) • Dal 1980
            </span>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Associazione Sportiva Dilettantistica ATLETICA CAIRO
            </h1>
            <p className="text-lg text-blue-100">
              Corsa, pista, preparazione atletica e passione sportiva per
              giovani e adulti allo Stadio Comunale &ldquo;Cesare Brin&rdquo;.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2 md:justify-start">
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
        </div>
      </section>

      {/* 2. NEWS & EVENTI */}
      <section className="mx-auto max-w-6xl space-y-6 px-4">
        <h2 className="text-2xl font-bold text-blue-950 md:text-3xl text-center">
          News ed Eventi
        </h2>
        {latestPosts.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                {post.coverImage ? (
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      quality={65}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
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

      {/* 3. SEZIONE PASSIONE (Sfondo trasparente, senza bordo né ombra) */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-6 md:grid-cols-2 md:py-10">
        <div className="space-y-5">
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-blue-800">
            Cairo Montenotte, SV
          </span>
          <h2 className="text-[2rem] font-extrabold leading-tight text-[#0c101a] md:text-[2.75rem]">
            {homePage?.title || "Lo Sport la nostra Passione"}
          </h2>
          {homeHtml ? (
            <div
              className="prose prose-lg max-w-none text-[1.125rem] leading-relaxed text-[#0c101a] prose-p:text-[1.125rem] prose-p:leading-relaxed prose-p:text-[#0c101a] prose-strong:text-[#0c101a]"
              dangerouslySetInnerHTML={{ __html: homeHtml }}
            />
          ) : (
            <p className="text-[1.125rem] leading-relaxed text-[#0c101a]">
              L&apos;Associazione Sportiva Dilettantistica &ldquo;Atletica
              Cairo&rdquo; nasce nel marzo 1980 per aggregazione spontanea di
              amanti dell&apos;atletica leggera.
            </p>
          )}
          <div className="flex flex-wrap justify-center pt-2 md:justify-start">
            <Link
              href="/chi-siamo"
              className="inline-block rounded-lg bg-blue-950 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-800"
            >
              Scopri chi siamo
            </Link>
          </div>
        </div>
        <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-md md:h-96">
          <Image
            src={homePage?.coverImage || "/images/bg_group.webp"}
            alt="Gruppo Atletica Cairo"
            fill
            quality={65}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* 4. ATLETICA CAIRO & 4 PUNTI DI FORZA (Stile originale atleticacairo.it) */}
      <section className="w-full bg-[#0c101a] py-14 text-white shadow-xl md:py-16">
        <div className="mx-auto max-w-6xl px-4">
          {/* Intestazione sezione */}
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold tracking-wide text-white md:text-4xl">
              ATLETICA CAIRO
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300 md:text-lg">
              Associazione sportiva Dilettantistica fondata nel 1980.
              <br />
              Tel. 019 502205 &nbsp; Cell. +39 320 479 9526
              <br />
              <a
                href="mailto:cairoatletica@gmail.com"
                className="text-amber-400 hover:underline"
              >
                cairoatletica@gmail.com
              </a>
            </p>
          </div>

          {/* 4 Colonne */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Colonna 1: Condividi la Passione */}
            <div className="flex flex-col items-center text-center">
              <h3 className="mb-5 text-xl font-bold text-white">
                Condividi la Passione
              </h3>
              <div className="mb-5 flex h-20 items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 338"
                  fill="none"
                  className="h-16 w-auto"
                >
                  <path
                    d="M22.5 147.793H7.5M89.255 226.273H7.5M89.255 256.273H37.5M77.72 286.273H7.5M122.72 286.273H107.72M154.165 147.793H52.5M133.071 117.793H7.5M387.935 216.923L376.455 244.639L334.88 227.418C327.226 224.248 318.452 227.882 315.282 235.536C312.112 243.19 315.746 251.964 323.4 255.134L364.975 272.355C380.282 278.696 397.831 271.426 404.172 256.119L415.652 228.403M504.5 45.642C504.5 66.353 487.711 83.142 467 83.142C446.289 83.142 429.5 66.353 429.5 45.642C429.5 24.931 446.289 8.142 467 8.142C487.711 8.142 504.5 24.931 504.5 45.642Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M440.99 206.427L464.334 150.07C470.675 134.763 463.405 117.213 448.098 110.873L378.807 82.172C363.563 75.858 345.924 83.164 339.61 98.408L327.747 127.048C324.577 134.702 328.211 143.476 335.865 146.646C343.519 149.816 352.293 146.182 355.463 138.528L367.326 109.888L395.043 121.368L371.699 177.725C365.358 193.032 372.628 210.581 387.935 216.922L451.597 243.292V314.858C451.597 323.142 458.313 329.858 466.597 329.858C474.881 329.858 481.597 323.142 481.597 314.858V243.083C481.551 230.99 474.018 220.107 462.846 215.48L440.99 206.427Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M452.854 177.787L483.756 190.6C491.41 193.77 500.184 190.136 503.354 182.482C506.524 174.828 502.89 166.054 495.236 162.884L464.334 150.071M413.219 51.037L432.351 31.3L406.956 20.781C403.461 19.304 399.599 18.9276 395.885 19.702C385.745 21.801 379.226 31.723 381.325 41.863C383.424 52.003 393.346 58.522 403.486 56.423C407.202 55.6588 410.598 53.7799 413.219 51.037Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M269.539 83.142C290.25 83.142 307.039 66.3527 307.039 45.642C307.039 24.9313 290.25 8.142 269.539 8.142C248.828 8.142 232.039 24.9313 232.039 45.642C232.039 66.3527 248.828 83.142 269.539 83.142Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M255.392 177.787L286.294 190.6C293.948 193.77 302.722 190.136 305.892 182.482C309.062 174.828 305.428 166.054 297.774 162.884L266.872 150.071M190.474 216.923L178.994 244.639L137.419 227.418C129.765 224.248 120.991 227.882 117.821 235.536C114.651 243.19 118.285 251.964 125.939 255.134L167.514 272.355C182.821 278.696 200.37 271.426 206.711 256.119L218.191 228.403"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M243.529 206.427L266.873 150.07C273.214 134.763 265.945 117.214 250.637 110.873L181.346 82.171L193.209 53.531C196.379 45.877 192.745 37.103 185.091 33.933C177.437 30.763 168.663 34.397 165.493 42.051L153.63 70.691C147.316 85.935 154.622 103.574 169.866 109.888L197.582 121.369L174.238 177.726C167.897 193.033 175.167 210.582 190.474 216.923L254.136 243.293V314.859C254.136 323.143 260.852 329.859 269.136 329.859C277.42 329.859 284.136 323.143 284.136 314.859V243.084C284.09 230.991 276.557 220.108 265.385 215.481L243.529 206.427Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Persone con cui condividere la passione per la corsa e che ti
                possono aiutare a migliorare le tue prestazioni sportive.
              </p>
            </div>

            {/* Colonna 2: Iscrizione FIDAL */}
            <div className="flex flex-col items-center text-center">
              <h3 className="mb-5 text-xl font-bold text-white">
                Iscrizione FIDAL
              </h3>
              <div className="mb-5 flex h-20 items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                  fill="none"
                  className="h-16 w-16"
                >
                  <path
                    d="M430.66 296.4V493.94C430.66 499.5 426.16 504 420.6 504H333.09M124.26 138.13V141.91C124.26 175.77 109.75 208 84.39 230.44C83.3243 231.383 82.472 232.542 81.89 233.84C81.31 235.12 81 236.53 81 237.97V493.94C81 499.5 85.5 504 91.06 504H298.09M430.66 261.4V237.97C430.66 235.09 429.43 232.35 427.27 230.44C414.734 219.351 404.699 205.723 397.83 190.46C391.03 175.36 387.4 158.84 387.4 141.91V17.06C387.4 11.5 382.89 7.00003 377.33 7.00003H346.57C341.01 7.00003 336.5 11.51 336.51 17.07V88.05C336.51 132.61 300.38 168.73 255.82 168.73C233.55 168.72 213.38 159.7 198.78 145.1C184.18 130.5 175.15 110.33 175.15 88.05V17.06C175.153 15.738 174.895 14.4285 174.391 13.2065C173.886 11.9845 173.145 10.8743 172.211 9.93948C171.276 9.00469 170.166 8.2638 168.944 7.75935C167.722 7.25491 166.412 6.99686 165.09 7.00003H134.33C128.77 7.00003 124.26 11.5 124.26 17.06V103.13"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M176.598 38.194C220.428 81.645 290.72 82.572 335.677 40.486M357.44 252.21H154.22C148.67 252.21 144.17 256.71 144.17 262.26V400.12C144.17 405.67 148.67 410.17 154.22 410.17H357.44C362.99 410.17 367.49 405.67 367.49 400.12V262.26C367.49 256.71 362.99 252.21 357.44 252.21Z"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M202.984 278.896H244.577L211.342 354.503M308.676 331.496H264.67C262.469 331.496 261.092 329.117 262.187 327.208L288.329 281.667C288.812 280.825 289.509 280.125 290.349 279.639C291.19 279.152 292.143 278.896 293.114 278.896C294.577 278.896 295.981 279.477 297.016 280.512C298.051 281.547 298.632 282.951 298.632 284.414V354.503M142.169 346.311H84.124M142.169 316.065H84.124M427.481 346.311H371.443M427.481 316.065H371.443M84.124 473.754H427.481M172.88 379.49H149.05M362.55 379.49H207.88M159.93 249.138V220.792C159.93 218.936 160.667 217.155 161.98 215.842C163.293 214.53 165.073 213.792 166.93 213.792H183.379C185.236 213.792 187.016 214.53 188.329 215.842C189.641 217.155 190.379 218.936 190.379 220.792V248.883M351.73 249.138V220.792C351.73 218.936 350.993 217.155 349.68 215.842C348.367 214.53 346.586 213.792 344.73 213.792H328.281C326.424 213.792 324.644 214.53 323.331 215.842C322.018 217.155 321.281 218.936 321.281 220.792V249.138M175.154 211.784V88.053M336.506 211.784V88.053"
                    stroke="#F5F5F5"
                    strokeWidth="15"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Iscrivendoti alla A.S.D. Atletica Cairo entri a far parte della
                F.I.D.A.L. la Federazione Italiana Atletica Leggera. Se in
                regola con le visite medico sportive hai facilitazioni
                nell&apos;iscrizione a gare agonistiche del circuito F.I.D.A.L.
                su tutto il territorio nazionale.
              </p>
            </div>

            {/* Colonna 3: Strutture attrezzate */}
            <div className="flex flex-col items-center text-center">
              <h3 className="mb-5 text-xl font-bold text-white">
                Strutture attrezzate
              </h3>
              <div className="mb-5 flex h-20 items-center justify-center">
                <svg
                  xmlns="http://w3.org"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-16 w-16"
                >
                  <path d="M6.5 6.5l11 11" />
                  <path d="M21 21l-1 -1" />
                  <path d="M3 3l1 1" />
                  <path d="M18 22l4 -4" />
                  <path d="M2 6l4 -4" />
                  <path d="M3 10l7 -7" />
                  <path d="M14 21l7 -7" />
                </svg>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Iscrivendoti hai accesso al campo di atletica leggera e alla
                nuova palestra attrezzata con macchinari per la tua preparazione
                atletica.
              </p>
            </div>

            {/* Colonna 4: Materiale tecnico */}
            <div className="flex flex-col items-center text-center">
              <h3 className="mb-5 text-xl font-bold text-white">
                Materiale tecnico
              </h3>
              <div className="mb-5 flex h-20 items-center justify-center">
                <svg
                  xmlns="http://w3.org"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-16 w-16"
                >
                  <path d="M15 4l6 2v5h-3v8a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-8h-3v-5l6 -2a3 3 0 0 0 6 0" />
                </svg>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Al momento dell&apos;iscrizione alla A.S.D. Atletica Cairo ti
                viene fornita la divisa sociale e la borsa gara per iniziare
                subito a correre!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SEZIONE PER TENERSI IN FORMA AD OGNI ETÀ */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-6 md:grid-cols-2 md:py-10">
        {/* Immagine a sinistra su desktop per alternare il layout */}
        <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-md md:order-first md:h-96">
          <Image
            src="/images/iva3136-2-U1MD.webp"
            alt="Per tenersi in forma ad ogni età"
            fill
            quality={65}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Testo e pulsante */}
        <div className="space-y-5">
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-blue-800">
            Richiedi informazioni in sede
          </span>
          <h2 className="text-[2rem] font-extrabold leading-tight text-[#0c101a] md:text-[2.75rem] justify-center md:justify-start">
            PER TENERSI IN FORMA AD OGNI ETÀ
          </h2>
          <div className="flex flex-wrap justify-center pt-2 md:justify-start">
            <Link
              href="/contatti"
              className="inline-block rounded-lg bg-blue-950 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-800"
            >
              CONTATTACI
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BANNER 5 X MILLE CON MODALE */}
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <CinquePerMilleModal />
      </div>
    </div>
  );
}
