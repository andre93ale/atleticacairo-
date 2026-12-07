"use client";

import { useState } from "react";
import { PERCORSI_LIST } from "@/lib/percorsiData";
import CalcolatorePasso from "@/components/CalcolatorePasso";

export default function CalcoliPercorsi() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      {/* Colonna Sinistra: Calcolatore Passo / Velocità */}
      <div className="lg:col-span-5">
        <CalcolatorePasso />
      </div>

      {/* Colonna Destra: Accordion Percorsi di Allenamento */}
      <section className="space-y-4 lg:col-span-7">
        <h2 className="text-2xl font-extrabold uppercase text-blue-950">
          Percorsi di Allenamento
        </h2>
        <div className="space-y-3">
          {PERCORSI_LIST.map((percorso, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={percorso.titolo}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-slate-50"
                >
                  <span className="pr-4 text-base font-bold text-blue-950 md:text-lg">
                    {percorso.titolo}
                  </span>
                  <span className="shrink-0 text-xl font-bold text-blue-800">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-base leading-relaxed text-[#0c101a]">
                    <p>{percorso.spiegazione}</p>
                    {percorso.mappaUrl && (
                      <div className="mt-3">
                        <a
                          href={percorso.mappaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-blue-700 underline transition hover:text-blue-950"
                        >
                          <span>Mappa</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
