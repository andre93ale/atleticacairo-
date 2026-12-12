"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export type NavLink = {
  href: string;
  label: string;
  isExternal?: boolean;
  children?: NavLink[];
};

function PathnameWatcher({
  onPathChange,
}: {
  onPathChange: (isHome: boolean) => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    onPathChange(pathname === "/");
  }, [pathname, onPathChange]);

  return null;
}

export default function Navbar({ links }: { links: NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHome, setIsHome] = useState(true);

  useEffect(() => {
    setIsHome(window.location.pathname === "/");

    const handleScroll = () => {
      const currentScroll =
        window.scrollY || document.documentElement.scrollTop || 0;
      setIsScrolled(currentScroll > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !isScrolled && !isOpen;

  const renderSingleLink = (link: NavLink, mobile = false) => {
    const className = mobile
      ? "block rounded-md px-3 py-2 hover:bg-blue-800/80"
      : "transition hover:text-amber-400 drop-shadow-sm";

    if (link.isExternal) {
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setIsOpen(false);
            setOpenDropdown(null);
          }}
          className={className}
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link
        href={link.href}
        onClick={() => {
          setIsOpen(false);
          setOpenDropdown(null);
        }}
        className={className}
      >
        {link.label}
      </Link>
    );
  };

  return (
    <>
      <Suspense fallback={null}>
        <PathnameWatcher onPathChange={setIsHome} />
      </Suspense>

      <header
        className={`z-50 w-full text-white transition-colors duration-200 ${
          isHome ? "fixed top-0 left-0" : "sticky top-0"
        } ${
          isTransparent
            ? "bg-gradient-to-b from-black/60 to-transparent py-2"
            : "bg-blue-950/95 md:bg-blue-950/90 md:backdrop-blur-md"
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
              <Image
                src="/images/logo.webp"
                alt="Logo A.S.D. Atletica Cairo"
                width={180}
                height={80}
                preload
                quality={65}
                className={`w-auto object-contain transition-transform ${
                  isTransparent ? "h-16 md:h-20" : "h-14"
                }`}
              />
            </Link>

            {/* Menu Desktop */}
            <ul className="hidden items-center gap-8 text-base font-semibold md:flex">
              {links.map((link) =>
                link.children ? (
                  <li key={link.label} className="group relative py-2">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === link.label ? null : link.label,
                        )
                      }
                      aria-expanded={openDropdown === link.label}
                      aria-haspopup="true"
                      className="flex cursor-pointer items-center gap-1.5 transition hover:text-amber-400 drop-shadow-sm"
                    >
                      <span>{link.label}</span>
                      <svg
                        className="h-4 w-4 transition-transform group-hover:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* Tendina Desktop */}
                    <ul
                      className={`absolute top-full left-0 w-56 rounded-xl border border-white/10 bg-blue-950/95 p-2 shadow-xl backdrop-blur-md transition-all duration-200 ${
                        openDropdown === link.label
                          ? "visible opacity-100"
                          : "invisible opacity-0 group-hover:visible group-hover:opacity-100"
                      }`}
                    >
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-lg px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-900 hover:text-amber-400"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={link.href}>{renderSingleLink(link)}</li>
                ),
              )}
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
              <ul className="flex flex-col space-y-1 text-lg font-medium">
                {links.map((link) =>
                  link.children ? (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.label ? null : link.label,
                          )
                        }
                        className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left hover:bg-blue-800/80"
                      >
                        <span>{link.label}</span>
                        <svg
                          className={`h-5 w-5 transition-transform ${
                            openDropdown === link.label ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                      {openDropdown === link.label && (
                        <ul className="mt-1 space-y-1 border-l-2 border-amber-400 pl-6">
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => {
                                  setIsOpen(false);
                                  setOpenDropdown(null);
                                }}
                                className="block rounded-md px-3 py-1.5 text-base text-blue-100 hover:bg-blue-800/80 hover:text-white"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={link.href}>{renderSingleLink(link, true)}</li>
                  ),
                )}
              </ul>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
