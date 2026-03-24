import Image from "next/image";

const ITEMS = [
  {
    title: "Rustikales Landbrot",
    desc: "Über Nacht gereift, knusprige Kruste, saftige Krume.",
    src: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Buttercroissants",
    desc: "Blättrig, goldgelb – perfekt zum Kaffee am Morgen.",
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Saisonales Gebäck",
    desc: "Obstkuchen, Nussecken & mehr, je nach Markt und Jahreszeit.",
    src: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Vollkornbrötchen",
    desc: "Körner, Leichtigkeit, Biss – aus eigener Herstellung.",
    src: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=900&q=80",
  },
];

export function Specials() {
  return (
    <section
      id="spezialitaeten"
      className="border-t border-amber-200/60 bg-[#faf5ed] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-3xl text-stone-900 sm:text-4xl">
          Heute frisch für dich
        </h2>
        <p className="mt-3 max-w-2xl text-stone-600">
          Jeden Tag backen wir mit regionalen Zutaten und viel Handarbeit –
          das Tagesangebot kann je nach Saison leicht variieren.
        </p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <li
              key={item.title}
              className="overflow-hidden rounded-2xl border border-amber-200/80 bg-white shadow-sm shadow-amber-900/5"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-stone-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
