"use client";

import { useState } from "react";

// Il codice completo del componente include la tipizzazione dei percorsi,
// una lista predefinita di itinerari (da 5Km fino a 19,300 KM) con le relative descrizioni,
// e la logica di stato per il calcolo del passo al chilometro e della velocità media in km/h.
// Puoi copiare la struttura principale del componente e la gestione del form per il calcolo.

export default function CalcoliPercorsi() {
  const [ore, setOre] = useState("");
  const [minuti, setMinuti] = useState("");
  const [secondi, setSecondi] = useState("");
  const [distanza, setDistanza] = useState("");
  const [risultato, setRisultato] = useState<{
    passoMin: number;
    passoSec: number;
    velocita: string;
  } | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Funzione di calcolo e gestione dello stato (trovi il codice completo nello snippet originario)
  // ...

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      {/* Colonna sinistra per il calcolo di passo e velocità */}
      <section className="rounded-2xl bg-white p-6 shadow-md md:p-8 lg:col-span-5">
        <h2 className="text-2xl font-extrabold uppercase text-blue-950">
          Calcolo Passo / Velocità
        </h2>
        {/* Form e box risultati */}
      </section>

      {/* Colonna destra con accordion per i percorsi di allenamento */}
      <section className="space-y-4 lg:col-span-7">
        <h2 className="text-2xl font-extrabold uppercase text-blue-950">
          Percorsi di Allenamento
        </h2>
        {/* Lista dei percorsi consigliati */}
      </section>
    </div>
  );
}
