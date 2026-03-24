import { CONTACT, OPENING_HOURS_LINES } from "@/lib/site";

/** Google Maps – Hannover (Koordinaten, ohne API-Key; bei Bedarf „Teilen → Karte einbetten“ ersetzen) */
const MAP_EMBED =
  "https://maps.google.com/maps?q=52.3759,9.7320&z=14&hl=de&output=embed";

export function HoursMap() {
  return (
    <section
      id="oeffnungszeiten"
      className="border-t border-amber-200/70 bg-[#fff9f0] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="font-serif text-3xl text-stone-900 sm:text-4xl">
            Öffnungszeiten & Anfahrt
          </h2>
          <p className="mt-3 text-stone-600">
            Wir liegen zentral in Hannover – ideal für den Weg zur Arbeit oder
            einen Samstagsspaziergang über den Markt.
          </p>
          <address className="mt-8 not-italic text-stone-800">
            <p className="font-medium">{CONTACT.address}</p>
            <p className="mt-2">
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="text-amber-800 underline-offset-2 hover:underline"
              >
                {CONTACT.phone}
              </a>
            </p>
          </address>
          <ul className="mt-8 space-y-3">
            {OPENING_HOURS_LINES.map((row) => (
              <li
                key={row.days}
                className="flex justify-between gap-4 border-b border-amber-200/80 pb-2 text-stone-700"
              >
                <span>{row.days}</span>
                <span className="font-medium tabular-nums text-stone-900">
                  {row.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-amber-200/80 shadow-md shadow-amber-900/10">
          <iframe
            title="Karte: Hannover (Beispiel)"
            src={MAP_EMBED}
            className="aspect-[4/3] h-[min(420px,50vh)] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <p className="bg-[#f5e6d3] px-4 py-2 text-center text-xs text-stone-500">
            Platzhalter (Hannover) – in Google Maps „Teilen → Karte einbetten“
            durch deinen Standort ersetzen.
          </p>
        </div>
      </div>
    </section>
  );
}
