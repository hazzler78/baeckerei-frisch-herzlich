import { BAKERY_NAME, SITE_TAGLINE } from "@/lib/site";

export function About() {
  return (
    <section
      id="ueber-uns"
      className="border-t border-amber-200/60 bg-[#f5e6d3]/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl text-stone-900 sm:text-4xl">
          Unsere Geschichte
        </h2>
        <p className="mt-4 text-lg text-amber-900/90">{SITE_TAGLINE}</p>
        <p className="mt-6 text-pretty leading-relaxed text-stone-700">
          In einer kleinen Backstube in Hannover begann alles mit einem Rezeptbuch
          und dem Duft von frischem Hefeteig. Heute verbinden wir Tradition mit
          moderner Handwerkskunst: langsame Teigführung, ehrliche Zutaten und ein
          Team, das jeden Morgen vor Sonnenaufgang startet – damit du den Tag mit
          warmen Brötchen beginnen kannst.
        </p>
        <p className="mt-4 text-pretty leading-relaxed text-stone-700">
          Ob Familienfest oder schneller Kaffee zum Mitnehmen: bei {BAKERY_NAME}{" "}
          bist du willkommen wie ein Nachbar von nebenan.
        </p>
      </div>
    </section>
  );
}
