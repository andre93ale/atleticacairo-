import "../globals.css";
import Navbar, { NavLink } from "@/components/Navbar";
import { getMenuPages } from "@/lib/outstatic";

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
          {
            href: "https://www.fidal.it/societa/Atletica-Cairo/SV021",
            label: "Atleti",
            isExternal: true,
          },
          { href: "/safeguarding", label: "Safeguarding" },
          { href: "/contatti", label: "Contatti" },
        ];

  const menuLinks: NavLink[] = [{ href: "/", label: "Home" }, ...dynamicLinks];

  return (
    <html lang="it">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar links={menuLinks} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>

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
