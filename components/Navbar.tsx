"use client";

import { useState } from "react";
import Link from "next/link";

export type NavLink = {
  href: string;
  label: string;
  isExternal?: boolean;
};

export default function Navbar({ links }: { links: NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);

  const renderLink = (link: NavLink, mobile = false) => {
    const className = mobile
      ? "block rounded-md px-3 py-2 hover:bg-blue-800"
      : "transition hover:text-amber-400";

    if (link.isExternal) {
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsOpen(false)}
          className={className}
        >
          {link.label} ↗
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
    <header className="sticky top-0 z-50 bg-blue-950 text-white shadow-md">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-xl font-extrabold tracking-wide text-white"
            onClick={() => setIsOpen(false)}
          >
            ATLETICA <span className="text-amber-400">CAIRO</span>
          </Link>

          {/* Menu Desktop */}
          <ul className="hidden gap-6 text-sm font-semibold md:flex">
            {links.map((link) => (
              <li key={link.href}>{renderLink(link)}</li>
            ))}
          </ul>

          {/* Bottone Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-blue-100 hover:bg-blue-800 hover:text-white focus:outline-none md:hidden"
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
          <div className="border-t border-blue-900 pb-4 pt-2 md:hidden">
            <ul className="flex flex-col space-y-2 text-base font-medium">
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
