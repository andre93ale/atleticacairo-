import { Suspense } from "react";
import { Poppins } from "next/font/google";
import Script from "next/script";
import Link from "next/link";
import "../globals.css";
import Navbar, { NavLink } from "@/components/Navbar";
import { getMenuPages } from "@/lib/outstatic";
import TrackingScripts from "@/components/TrackingScripts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL("https://www.atleticacairo.it"),
  title: "A.S.D. Atletica Cairo",
  description:
    "Associazione Sportiva Dilettantistica Atletica Cairo - Cairo Montenotte (SV)",
  icons: {
    icon: "/images/logo_cairo-MyOT.png",
    shortcut: "/images/logo_cairo-MyOT.png",
    apple: "/images/logo_cairo-MyOT.png",
  },
};

export default async function SitoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cmsPages = await getMenuPages();

  const dynamicLinks: NavLink[] =
    cmsPages.length > 0
      ? cmsPages.map((page) => {
          const externalUrl =
            typeof page.linkEsterno === "string" ? page.linkEsterno.trim() : "";
          return {
            href: externalUrl || `/${page.slug}`,
            label: page.title,
            isExternal: Boolean(externalUrl),
          };
        })
      : [
          { href: "/chi-siamo", label: "Chi siamo" },
          { href: "https://fidal.it", label: "Atleti", isExternal: true },
          { href: "/safeguarding", label: "Safeguarding" },
          { href: "/contatti", label: "Contatti" },
        ];

  const menuLinks: NavLink[] = [
    { href: "/", label: "Home" },
    {
      href: "#",
      label: "Le Nostre Origini",
      children: [
        { href: "/chi-siamo", label: "Chi siamo" },
        { href: "/statuto", label: "Statuto" },
        { href: "/dirigenza-e-allenatori", label: "Dirigenza e Allenatori" },
        { href: "/speciale-45", label: "Speciale 45°" },
      ],
    },
    ...dynamicLinks,
  ];

  return (
    <html
      lang="it"
      className={`${poppins.variable} overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#f1fafa] font-sans text-[1.125rem] leading-relaxed text-[#0c101a]">
        {/* 1. Configurazione e script Iubenda */}
        <TrackingScripts />
        <Suspense
          fallback={
            <header className="sticky top-0 z-50 h-20 w-full bg-blue-950 shadow-lg" />
          }
        >
          <Navbar links={menuLinks} />
        </Suspense>

        <main className="w-full flex-1">{children}</main>

        <footer className="bg-slate-950 text-slate-300">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Colonna 1: Sede e Dati Fiscali */}
            <div className="space-y-2 text-sm">
              <h3 className="text-base font-bold text-white">
                A.S.D. ATLETICA CAIRO
              </h3>
              <p>c/o Stadio Comunale &ldquo;Cesare Brin&rdquo;</p>
              <p>Località Vesima — 17014 Cairo Montenotte (SV)</p>
              <p className="pt-2 text-xs text-slate-400">
                P. IVA: 01028070090 | C.F.: 92001060091
              </p>
            </div>

            {/* Colonna 2: Recapiti */}
            <div className="space-y-2 text-sm">
              <h3 className="text-base font-bold text-white">CONTATTI</h3>
              <p>Tel: +39 019 502205</p>
              <p>Cell: +39 320 479 9526</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:cairoatletica@gmail.com"
                  className="text-amber-400 hover:underline"
                >
                  cairoatletica@gmail.com
                </a>
              </p>
              <p>PEC: atleticacairo@pec.it</p>
            </div>

            {/* Colonna 3: Orari Segreteria */}
            <div className="space-y-2 text-sm">
              <h3 className="text-base font-bold text-white">
                ORARIO DI SEGRETERIA
              </h3>
              <p className="font-semibold text-white">Lunedì</p>
              <p>dalle 17.00 alle 18.30</p>
              <p className="pt-2 text-xs text-slate-400">
                Affiliata F.I.D.A.L. — Codice Società SV021
              </p>
            </div>

            {/* Colonna 4: Rimani in contatto (Social) */}
            <div className="space-y-3 text-sm">
              <h3 className="text-base font-bold text-white">
                RIMANI IN CONTATTO
              </h3>
              <p className="text-slate-400">
                Seguici sui nostri canali ufficiali per foto, gare e
                aggiornamenti.
              </p>
              <div className="flex items-center gap-4 pt-1">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/AtleticaCairo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pagina Facebook Atletica Cairo"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600 hover:scale-105"
                >
                  <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/atleticacairo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profilo Instagram Atletica Cairo"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-pink-600 hover:scale-105"
                >
                  <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Barra inferiore con link alle pagine legali create su Outstatic */}
          <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
            <div className="mb-2 flex justify-center gap-6">
              <Link
                href="/termini-e-condizioni"
                className="hover:text-amber-400 hover:underline"
              >
                Termini e Condizioni
              </Link>
              <Link
                href="/privacy-e-cookies"
                className="hover:text-amber-400 hover:underline"
              >
                Privacy e Cookies
              </Link>
            </div>
            <p>© 2026 A.S.D. Atletica Cairo — Tutti i diritti riservati</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
