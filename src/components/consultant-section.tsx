"use client";

import { useState } from "react";
import { CONSULTANT } from "@/lib/site";
import { ConsultantBookingDialog } from "./consultant-booking-dialog";

export function ConsultantSection() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <section
        id="fuer-baeckereien"
        className="border-t border-amber-200/80 bg-gradient-to-b from-[#f0e4d4] via-[#ebe0d0] to-[#e8dcc8] px-4 py-24 sm:px-6 md:py-32 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-amber-900/70">
            Für Bäckereien in Hannover
          </p>
          <h2 className="mt-3 text-center font-serif text-3xl leading-tight tracking-tight text-stone-900 md:text-4xl lg:text-[2.5rem]">
            Deine Bäckerei kann das auch haben
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-stone-700">
            Ich baue moderne Websites mit KI-Chatbot für Bäckereien in Hannover
            und Umgebung. Mehr Kunden durch Online-Reservierungen, weniger
            Telefonate.
          </p>

          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-2xl border border-stone-300/40 bg-white/70 p-6 shadow-lg shadow-stone-900/10 backdrop-blur-sm md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Vorher
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                Viele Anrufe während der Rush-Hour, lange Warteschleifen,
                vergessene Brötchen-Reservierungen auf dem Zettel. Die
                Webseite – wenn überhaupt vorhanden – wirkt veraltet und bietet
                keine einfache Reservierung.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-orange-300/50 bg-gradient-to-br from-white to-amber-50/80 p-6 shadow-xl shadow-orange-900/15 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-800">
                Nachher
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                Gäste reservieren Brötchen und Kuchen direkt über den Chat –
                klare Abholzeiten, weniger Stress an der Theke. Die Seite wirkt
                professionell, einladend und regional verwurzelt – passend zu
                deiner Backstube.
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center rounded-2xl border border-amber-200/60 bg-[#fefdfb]/90 px-6 py-10 text-center shadow-inner shadow-amber-900/5 md:px-12">
            <p className="font-serif text-lg text-stone-900">
              {CONSULTANT.name} – {CONSULTANT.title}
            </p>
            <p className="mt-2 text-sm text-stone-600">
              <a
                href={`mailto:${CONSULTANT.email}`}
                className="font-medium text-orange-800 underline-offset-2 hover:underline"
              >
                {CONSULTANT.email}
              </a>
              <span className="text-stone-400"> · </span>
              <a
                href={`tel:${CONSULTANT.phone.replace(/\s/g, "")}`}
                className="font-medium text-orange-800 underline-offset-2 hover:underline"
              >
                {CONSULTANT.phone}
              </a>
            </p>
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-600 to-amber-700 px-10 py-4 text-base font-semibold text-white shadow-xl shadow-orange-900/30 transition hover:from-orange-500 hover:to-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Kostenloses Beratungsgespräch buchen
            </button>
          </div>
        </div>
      </section>

      <ConsultantBookingDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </>
  );
}
