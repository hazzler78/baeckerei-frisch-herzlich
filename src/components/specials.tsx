import Image from "next/image";
import { SITE_IMAGES } from "@/lib/site-images";

const ITEMS = [
  {
    title: "Rustikales Landbrot",
    desc: "Über Nacht gereift, knusprige Kruste, saftige Krume.",
    src: SITE_IMAGES.specials.landbrot,
  },
  {
    title: "Buttercroissants",
    desc: "Blättrig, goldgelb – perfekt zum Kaffee am Morgen.",
    src: SITE_IMAGES.specials.croissant,
  },
  {
    title: "Saisonales Gebäck",
    desc: "Obstkuchen, Nussecken & mehr, je nach Markt und Jahreszeit.",
    src: SITE_IMAGES.specials.gebaeck,
  },
  {
    title: "Vollkornbrötchen",
    desc: "Körner, Leichtigkeit, Biss – aus eigener Herstellung.",
    src: SITE_IMAGES.specials.vollkorn,
  },
];

export function Specials() {
  return (
    <section
      id="spezialitaeten"
      className="border-t border-amber-200/70 bg-[#faf3e8] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-3xl text-stone-900 sm:text-4xl">
          Heute frisch für dich
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
          Jeden Tag backen wir mit regionalen Zutaten und viel Handarbeit –
          das Tagesangebot kann je nach Saison leicht variieren.
        </p>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, index) => (
            <li
              key={item.title}
              className="overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-md shadow-amber-900/10"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={index < 2}
                />
              </div>
              <div className="p-5">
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
