import "../globals.css";
import Navbar, { NavLink } from "@/components/Navbar";
import { getMenuPages } from "@/lib/outstatic";
import { Suspense } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "A.S.D. Atletica Cairo",
  description:
    "Associazione Sportiva Dilettantistica Atletica Cairo - Cairo Montenotte (SV)",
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
    <html lang="it" className={poppins.variable} overflow-x-hidden="true">
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#f1fafa] font-sans text-[1.125rem] leading-relaxed text-[#0c101a]">
        <Suspense
          fallback={
            <header className="sticky top-0 z-50 h-20 w-full bg-blue-950 shadow-lg" />
          }
        >
          <Navbar links={menuLinks} />
        </Suspense>
        <main className="w-full flex-1">{children}</main>

        <footer className="bg-slate-950 text-slate-300">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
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
          </div>

          <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
            © 2026 A.S.D. Atletica Cairo — Tutti i diritti riservati
          </div>
        </footer>
      </body>
    </html>
  );
}
