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
      <div className="absolute inset-0 bg-gradient-to-br from-[#2c1f18]/88 via-[#3d2c20]/78 to-[#7c2d12]/55" />
      <div className="relative mx-auto flex min-h-[min(88vh,760px)] max-w-6xl flex-col justify-center px-4 py-28 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-amber-100/95">
          {BAKERY_NAME}
        </p>
        <h1 className="max-w-[22ch] font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#fefdfb] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
          Frische Brötchen täglich in Hannover – direkt aus dem Ofen!
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-200/98 md:text-xl">
          Reserviere jetzt oder komm vorbei – wir freuen uns auf dich!
        </p>
        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <ChatOpenButton className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-600 px-10 py-4 text-lg font-semibold tracking-tight text-white shadow-xl shadow-black/25 transition hover:from-orange-400 hover:to-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200 sm:w-auto">
            Jetzt reservieren
          </ChatOpenButton>
          <ChatOpenButton className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/45 bg-white/12 px-8 py-3.5 text-base font-semibold tracking-tight text-white backdrop-blur-md transition hover:bg-white/22 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 sm:w-auto">
            Heute bestellen
          </ChatOpenButton>
          <a
            href="#spezialitaeten"
            className="inline-flex w-full items-center justify-center rounded-full border border-white/35 bg-black/15 px-8 py-3.5 text-base font-medium text-white/95 backdrop-blur-sm transition hover:bg-black/25 sm:w-auto"
          >
            Unsere Spezialitäten
          </a>
        </div>
      </div>
    </section>
  );
}
