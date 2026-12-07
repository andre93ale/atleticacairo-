"use client";

import { useState } from "react";

export default function CalcolatorePasso() {
  const [ore, setOre] = useState("");
  const [minuti, setMinuti] = useState("");
  const [secondi, setSecondi] = useState("");
  const [distanza, setDistanza] = useState("");
  const [risultato, setRisultato] = useState<{
    passoMin: number;
    passoSec: string;
    velocita: string;
  } | null>(null);

  const handleCalcola = (e: React.FormEvent) => {
    e.preventDefault();

    const h = parseFloat(ore) || 0;
    const m = parseFloat(minuti) || 0;
    const s = parseFloat(secondi) || 0;
    const distMetri = parseFloat(distanza) || 0;

    const tempoTotaleSecondi = h * 3600 + m * 60 + s;
    const distKm = distMetri / 1000;

    if (tempoTotaleSecondi <= 0 || distKm <= 0) {
      setRisultato(null);
      return;
    }

    const secondiAlKm = tempoTotaleSecondi / distKm;
    const passoMin = Math.floor(secondiAlKm / 60);
    const passoSecNum = Math.round(secondiAlKm % 60);

    const minFinali = passoSecNum === 60 ? passoMin + 1 : passoMin;
    const secFinali = passoSecNum === 60 ? 0 : passoSecNum;
    const passoSec = secFinali.toString().padStart(2, "0");

    const oreTotali = tempoTotaleSecondi / 3600;
    const velocita = (distKm / oreTotali).toFixed(2);

    setRisultato({
      passoMin: minFinali,
      passoSec,
      velocita,
    });
  };

  const handleAzzera = () => {
    setOre("");
    setMinuti("");
    setSecondi("");
    setDistanza("");
    setRisultato(null);
  };

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md md:p-8">
      <h2 className="text-2xl font-extrabold uppercase text-blue-950">
        Calcolo Passo / Velocità
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Inserire i dati richiesti e poi cliccare su calcola
      </p>

      <form onSubmit={handleCalcola} className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-bold text-[#0c101a]">
            Tempo impiegato
          </label>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={ore}
                onChange={(e) => setOre(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-center text-base focus:border-blue-800 focus:outline-none"
              />
              <span className="mt-1 block text-center text-xs text-slate-500">
                ore
              </span>
            </div>
            <div>
              <input
                type="number"
                min="0"
                max="59"
                placeholder="0"
                value={minuti}
                onChange={(e) => setMinuti(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-center text-base focus:border-blue-800 focus:outline-none"
              />
              <span className="mt-1 block text-center text-xs text-slate-500">
                minuti
              </span>
            </div>
            <div>
              <input
                type="number"
                min="0"
                max="59"
                placeholder="0"
                value={secondi}
                onChange={(e) => setSecondi(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-center text-base focus:border-blue-800 focus:outline-none"
              />
              <span className="mt-1 block text-center text-xs text-slate-500">
                secondi
              </span>
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="distanza"
            className="mb-2 block text-sm font-bold text-[#0c101a]"
          >
            Distanza percorsa (metri)
          </label>
          <input
            id="distanza"
            type="number"
            min="1"
            placeholder="Es. 5000"
            value={distanza}
            onChange={(e) => setDistanza(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-base focus:border-blue-800 focus:outline-none"
          />
        </div>

        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-amber-400 transition hover:bg-blue-900"
          >
            Calcola
          </button>
          <button
            type="button"
            onClick={handleAzzera}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Azzera
          </button>
        </div>
      </form>

      {/* Box Risultati */}
      <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-[#0c101a] p-4 text-center text-white">
        <div>
          <span className="block text-xs uppercase tracking-wider text-slate-400">
            Tempo al km
          </span>
          <p className="mt-1 text-2xl font-extrabold text-amber-400">
            {risultato
              ? `${risultato.passoMin}'${risultato.passoSec}"`
              : "--'--\""}
          </p>
        </div>
        <div>
          <span className="block text-xs uppercase tracking-wider text-slate-400">
            Velocità
          </span>
          <p className="mt-1 text-2xl font-extrabold text-amber-400">
            {risultato ? `${risultato.velocita} km/h` : "-- km/h"}
          </p>
        </div>
      </div>
    </section>
  );
}
