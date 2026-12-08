"use client";

import { useRef, useState } from "react";

export default function PhotoGallery({
  images,
  subtitle = "Galleria Fotografica",
  title = "Cena Sociale Atletica Cairo 2025",
  description,
  showCredit = true,
}: {
  images: string[];
  subtitle?: string;
  title?: string;
  description?: string;
  showCredit?: boolean;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  const scrollByAmount = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth * 0.8;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-6 border-t border-slate-200 pt-10">
      <div className="text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-blue-800">
          {subtitle}
        </span>
        <h2 className="mt-1 text-2xl font-extrabold uppercase text-blue-950 md:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-base text-slate-600">
          {description ||
            `Scorri le foto (${images.length} scatti) o clicca per ingrandire`}
        </p>
      </div>

      {/* Carosello con Swipe touch e frecce desktop */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByAmount("left")}
          aria-label="Foto precedenti"
          className="absolute top-1/2 left-2 z-10 hidden -translate-y-1/2 rounded-full bg-blue-950/85 p-3 text-white shadow-lg transition hover:bg-blue-900 md:flex"
        >
          ←
        </button>

        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4"
        >
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Apri foto ${index + 1} di ${images.length} a schermo intero`}
              className="group relative h-64 w-80 shrink-0 snap-center overflow-hidden rounded-xl bg-slate-200 shadow-sm focus:outline-none sm:w-96"
            >
              <img
                src={src}
                alt={`Cena sociale Atletica Cairo 2025 - Foto ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount("right")}
          aria-label="Foto successive"
          className="absolute top-1/2 right-2 z-10 hidden -translate-y-1/2 rounded-full bg-blue-950/85 p-3 text-white shadow-lg transition hover:bg-blue-900 md:flex"
        >
          →
        </button>
      </div>

      {showCredit && (
        <p className="text-center text-sm italic text-slate-600">
          Si ringrazia il Sig. Silvano Baccino per il servizio fotografico.
        </p>
      )}

      {/* Lightbox ingrandimento foto */}
      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Anteprima foto ${selectedIndex + 1} di ${images.length}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Chiudi anteprima foto"
            className="absolute top-4 right-4 rounded-full bg-white/10 px-4 py-2 text-xl font-bold text-white hover:bg-white/25"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + images.length) % images.length,
              );
            }}
            aria-label="Foto precedente"
            className="absolute left-4 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/25"
          >
            ‹
          </button>

          <img
            src={images[selectedIndex]}
            alt={`${title} - Foto ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % images.length);
            }}
            aria-label="Foto successiva"
            className="absolute right-4 rounded-full bg-white/10 px-4 py-2 text-2xl text-white hover:bg-white/25"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
