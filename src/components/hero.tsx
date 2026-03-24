"use client";

import Image from "next/image";
import { BAKERY_NAME } from "@/lib/site";
import { SITE_IMAGES } from "@/lib/site-images";
import { ChatOpenButton } from "./bakery-chat";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src={SITE_IMAGES.hero}
        alt="Frisches Brot und Gebäck"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/65 to-amber-950/40" />
      <div className="relative mx-auto flex min-h-[min(85vh,720px)] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-amber-200/90">
          {BAKERY_NAME}
        </p>
        <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-[#fdf8f0] sm:text-5xl lg:text-6xl">
          Frische Brötchen täglich in Hannover – direkt aus dem Ofen!
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200/95">
          Reserviere jetzt oder komm vorbei – wir freuen uns auf dich!
        </p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <ChatOpenButton className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-600 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-900/35 transition hover:from-orange-400 hover:to-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200 sm:w-auto">
            Jetzt reservieren
          </ChatOpenButton>
          <ChatOpenButton className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/50 bg-white/15 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 sm:w-auto">
            Heute bestellen
          </ChatOpenButton>
          <a
            href="#spezialitaeten"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-base font-medium text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
          >
            Unsere Spezialitäten
          </a>
        </div>
      </div>
    </section>
  );
}
