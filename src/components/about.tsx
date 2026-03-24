import { BAKERY_NAME, SITE_TAGLINE } from "@/lib/site";

export function About() {
  return (
    <section
      id="ueber-uns"
      className="border-t border-amber-200/60 bg-[#f7efe4] px-4 py-24 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl tracking-tight text-[#3d2c20] md:text-4xl">
          Unsere Geschichte
        </h2>
        <p className="mt-6 text-lg font-medium leading-relaxed text-orange-900/85">
          {SITE_TAGLINE}
        </p>
        <p className="mt-8 text-pretty text-lg leading-relaxed text-stone-700">
          In einer kleinen Backstube in Hannover begann alles mit einem Rezeptbuch
          und dem Duft von frischem Hefeteig. Heute verbinden wir Tradition mit
          moderner Handwerkskunst: langsame Teigführung, ehrliche Zutaten und ein
          Team, das jeden Morgen vor Sonnenaufgang startet – damit du den Tag mit
          warmen Brötchen beginnen kannst.
        </p>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-stone-700">
          Ob Familienfest oder schneller Kaffee zum Mitnehmen: bei {BAKERY_NAME}{" "}
          bist du willkommen wie ein Nachbar von nebenan.
        </p>
      </div>
    </section>
  );
}
