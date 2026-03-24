import { CONTACT, OPENING_HOURS_LINES } from "@/lib/site";

/** Google Maps – Hannover (Platzhalter) */
const MAP_EMBED =
  "https://maps.google.com/maps?q=52.3759,9.7320&z=14&hl=de&output=embed";

export function HoursMap() {
  return (
    <section
      id="oeffnungszeiten"
      className="border-t border-amber-200/60 bg-gradient-to-b from-[#faf3e8] to-[#f5ebe0] px-4 py-24 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <h2 className="font-serif text-3xl tracking-tight text-[#3d2c20] md:text-4xl">
            Öffnungszeiten & Anfahrt
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            Wir liegen zentral in Hannover – ideal für den Weg zur Arbeit oder
            einen Samstagsspaziergang über den Markt.
          </p>
          <address className="mt-10 not-italic text-stone-800">
            <p className="font-medium text-[#3d2c20]">{CONTACT.address}</p>
            <p className="mt-3">
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="text-base font-medium text-orange-800 underline-offset-2 hover:underline"
              >
                {CONTACT.phone}
              </a>
            </p>
          </address>
          <ul className="mt-10 space-y-4">
            {OPENING_HOURS_LINES.map((row) => (
              <li
                key={row.days}
                className="flex justify-between gap-4 border-b border-amber-200/70 pb-3 text-stone-700"
              >
                <span>{row.days}</span>
                <span className="font-medium tabular-nums text-[#3d2c20]">
                  {row.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-amber-200/60 bg-white shadow-[0_12px_40px_-12px_rgba(61,44,32,0.15)]">
          <iframe
            title="Karte: Hannover (Beispiel)"
            src={MAP_EMBED}
            className="aspect-[4/3] h-[min(420px,50vh)] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <p className="bg-[#ede4d8] px-4 py-2.5 text-center text-xs text-stone-500">
            Platzhalter (Hannover) – in Google Maps „Teilen → Karte einbetten“
            durch deinen Standort ersetzen.
          </p>
        </div>
      </div>
    </section>
  );
}
