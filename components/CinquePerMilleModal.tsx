"use client";

import { useState, useEffect } from "react";

export default function CinquePerMilleModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Permette di chiudere la modale anche premendo il tasto ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleCopyCF = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText("92001060091");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      {/* Banner cliccabile in Homepage */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Apri istruzioni per donare il 5 per mille all'Atletica Cairo"
        className="group block w-full cursor-pointer rounded-2xl bg-amber-500 px-6 py-10 text-center text-slate-950 shadow-md transition hover:bg-amber-400 hover:shadow-xl md:px-12"
      >
        <span className="block text-2xl font-extrabold uppercase tracking-wide md:text-3xl">
          Dona il tuo 5 x Mille all&apos;Atletica Cairo
        </span>
        <span className="mt-2 block text-sm font-medium text-slate-900">
          Clicca qui per scoprire come sostenerci nella dichiarazione dei
          redditi
        </span>
        <span className="mt-4 inline-flex items-center gap-3 rounded-lg bg-slate-950 px-6 py-3 font-mono text-xl font-bold tracking-widest text-amber-400 transition group-hover:scale-105">
          <span>92001060091</span>
          <span className="rounded bg-amber-500/20 px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-normal text-amber-300">
            Info ↗
          </span>
        </span>
      </button>

      {/* Finestra Modale (Popup) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 text-[#0c101a] shadow-2xl md:p-10"
          >
            {/* Pulsante chiusura in alto a destra */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Chiudi finestra"
              className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center bg-slate-800 text-lg font-bold text-white transition hover:bg-slate-950"
            >
              ×
            </button>

            {/* Contenuto identico al popup originale */}
            <div className="flex flex-col items-center text-center">
              <img
                src="/images/logo_cairo-MyOT.png"
                alt="Logo ASD Atletica Cairo"
                className="mb-4 h-20 w-auto object-contain"
              />

              <h3 className="text-base font-semibold uppercase tracking-wide text-[#0c101a] md:text-lg">
                DONA IL TUO 5 PER MILLE ALLA ASD ATLETICA CAIRO
              </h3>

              <div className="my-3 flex flex-wrap items-center justify-center gap-3">
                <p className="text-xl font-extrabold text-[#0c101a] md:text-2xl">
                  C.F. 92001060091
                </p>
                <button
                  type="button"
                  onClick={handleCopyCF}
                  className="rounded bg-amber-500 px-3 py-1 text-xs font-bold uppercase text-slate-950 transition hover:bg-amber-400"
                >
                  {copied ? "Copiato ✓" : "Copia C.F."}
                </button>
              </div>

              <p className="mb-6 text-sm font-medium uppercase text-[#0c101a] md:text-base">
                SOSTIENI L&apos;ATTIVITÀ DELLA NOSTRA ASSOCIAZIONE.
              </p>
            </div>

            <div className="space-y-4 text-left text-sm leading-relaxed text-[#0c101a] md:text-base">
              <p>
                FIRMA LA DICHIARAZIONE DEI REDDITI ( CUD, 730 O MODELLO UNICO )
                NELL&apos;APPOSITO SPAZIO (&ldquo;SOSTEGNO ALLE ASSOCIAZIONI
                SPORTIVE DILETTANTISTICHE RICONOSCIUTE AI FINI SPORTIVI DAL
                CONI&rdquo; A NORMA DI LEGGE CHE SVOLGONO UNA RILEVANTE ATTIVITÀ
                DI INTERESSE SOCIALE&rdquo;). INDICA NELLA RIGA SOTTOSTANTE IL
                CODICE FISCALE DELLA NOSTRA ASSOCIAZIONE :{" "}
                <strong>92001060091</strong>
              </p>

              <p>
                SE NON DEVI CONSEGNARE IL MODELLO 730 O IL MODELLO UNICO PUOI
                SCEGLIERE COMUNQUE DI DESTINARE IL 5 PER MILLE.
                <br />
                IN QUESTO CASO CONSEGNA IL MODELLO CUD COMPILATO CON LA FIRMA E
                IL CODICE FISCALE DELLA NOSTRA ASSOCIAZIONE, IN BANCA O IN
                POSTA, IN BUSTA CHIUSA CON LA DICITURA &ldquo;5 X 1000&rdquo;.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
