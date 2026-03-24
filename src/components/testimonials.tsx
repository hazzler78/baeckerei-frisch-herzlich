const REVIEWS = [
  {
    name: "Lena K.",
    text: "Die besten Brötchen in der Gegend – knusprig außen, fluffig innen. Freitags immer ein zweites Mal hingehen!",
  },
  {
    name: "Thomas M.",
    text: "Kleiner Laden, großes Herz. Man merkt, dass hier noch mit Liebe gearbeitet wird.",
  },
  {
    name: "Ayşe D.",
    text: "Der Apfelkuchen war ein Traum. Für den nächsten Geburtstag bestelle ich garantiert wieder.",
  },
];

export function Testimonials() {
  return (
    <section className="border-t border-amber-200/60 bg-[#fffbf5] px-4 py-24 sm:px-6 md:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl tracking-tight text-[#3d2c20] md:text-4xl">
          Das sagen unsere Gäste
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-lg text-stone-600">
          Echte Stimmen aus der Nachbarschaft (Beispiele).
        </p>
        <ul className="mt-16 grid gap-8 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <li
              key={r.name}
              className="rounded-2xl border border-amber-200/50 bg-white p-8 shadow-[0_8px_28px_-10px_rgba(61,44,32,0.12)]"
            >
              <p className="text-sm leading-relaxed text-stone-700">
                „{r.text}“
              </p>
              <p className="mt-6 text-sm font-semibold text-orange-900/90">
                {r.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
