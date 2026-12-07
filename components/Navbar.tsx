"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavLink = {
  href: string;
  label: string;
  isExternal?: boolean;
};

export default function Navbar({ links }: { links: NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trasparente e alta solo in cima alla Homepage; fissa con blur altrove
  const isTransparent = isHome && !isScrolled && !isOpen;

  const renderLink = (link: NavLink, mobile = false) => {
    const className = mobile
      ? "block rounded-md px-3 py-2 hover:bg-blue-800/80"
      : "transition hover:text-amber-400 drop-shadow-sm";

    if (link.isExternal) {
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsOpen(false)}
          className={className}
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link
        href={link.href}
        onClick={() => setIsOpen(false)}
        className={className}
      >
        {link.label}
      </Link>
    );
  };

  return (
    <header
      className={`z-50 w-full text-white transition-all duration-300 ${
        isHome ? "fixed top-0 left-0" : "sticky top-0"
      } ${
        isTransparent
          ? "bg-gradient-to-b from-black/60 to-transparent py-2"
          : "bg-blue-950/85 shadow-lg backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-4">
        <div
          className={`relative flex items-center justify-end transition-all duration-300 md:justify-between ${
            isTransparent ? "h-24 md:h-28" : "h-20"
          }`}
        >
          {/* Logo centrato su mobile, a sinistra su desktop */}
          <Link
            href="/"
            className="absolute left-1/2 flex -translate-x-1/2 items-center md:static md:translate-x-0"
            onClick={() => setIsOpen(false)}
          >
            <img
              src="/images/logo.webp"
              alt="Logo A.S.D. Atletica Cairo"
              className={`w-auto object-contain transition-all duration-300 ${
                isTransparent ? "h-16 md:h-20" : "h-14"
              }`}
            />
          </Link>

          {/* Menu Desktop */}
          <ul className="hidden gap-8 text-base font-semibold md:flex">
            {links.map((link) => (
              <li key={link.href}>{renderLink(link)}</li>
            ))}
          </ul>

          {/* Bottone Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-blue-100 hover:bg-blue-800/70 hover:text-white focus:outline-none md:hidden"
            aria-label="Apri menu principale"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Menu Mobile */}
        {isOpen && (
          <div className="border-t border-white/15 pb-4 pt-2 md:hidden">
            <ul className="flex flex-col space-y-2 text-lg font-medium">
              {links.map((link) => (
                <li key={link.href}>{renderLink(link, true)}</li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
