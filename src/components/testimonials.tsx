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
    <section className="border-t border-amber-200/60 bg-[#faf5ed] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl text-stone-900 sm:text-4xl">
          Das sagen unsere Gäste
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-stone-600">
          Echte Stimmen aus der Nachbarschaft (Beispiele).
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <li
              key={r.name}
              className="rounded-2xl border border-amber-200/80 bg-white p-6 shadow-sm"
            >
              <p className="text-sm leading-relaxed text-stone-700">
                „{r.text}“
              </p>
              <p className="mt-4 text-sm font-medium text-amber-900">{r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
