import { BAKERY_NAME, CONSULTANT, CONTACT } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-amber-900/30 bg-[#2c1f18] px-4 py-14 text-stone-200 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between sm:gap-12">
          <div>
            <p className="font-serif text-xl text-[#fefdfb]">{BAKERY_NAME}</p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              {CONTACT.address}
            </p>
            <p className="mt-2 text-sm">
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-amber-200/95 underline-offset-2 hover:underline"
              >
                {CONTACT.email}
              </a>
            </p>
          </div>
          <div className="sm:max-w-xs sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Demo & Beratung
            </p>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Diese Website wurde als Demo von{" "}
              <span className="text-stone-200">{CONSULTANT.name}</span> erstellt
              – Spezialist für KI-gestützte Websites für lokale Geschäfte.
            </p>
            <p className="mt-4 text-sm text-stone-500">
              Made with ❤️ in Hannover
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-center text-xs leading-relaxed text-stone-500">
          Hinweis: Bäckerei, Adresse und Kontaktdaten sind Beispieldaten für
          Präsentationen. Inhalte für echte Kunden werden individuell
          angepasst.
        </p>
      </div>
    </footer>
  );
}
