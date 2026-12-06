import "../globals.css";
import Navbar, { NavLink } from "@/components/Navbar";

export const metadata = {
  title: "Atletica Cairo",
  description: "Sito ufficiale dell’associazione sportiva Atletica Cairo",
};

export default function SitoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Questo elenco verrà letto dinamicamente da Outstatic nel prossimo step
  const menuLinks: NavLink[] = [
    { href: "/", label: "Home" },
    { href: "/chi-siamo", label: "Chi siamo" },
    { href: "/atleti", label: "Atleti" },
    { href: "/safeguarding", label: "Safeguarding" },
    { href: "/contatti", label: "Contatti" },
  ];

  return (
    <html lang="it">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar links={menuLinks} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="bg-slate-900 py-6 text-center text-sm text-slate-400">
          © 2026 Atletica Cairo — Tutti i diritti riservati
        </footer>
      </body>
    </html>
  );
}
