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
      className="border-t border-amber-200/60 bg-[#fefdfb] px-4 py-24 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-3xl tracking-tight text-[#3d2c20] md:text-4xl">
          Heute frisch für dich
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
          Jeden Tag backen wir mit regionalen Zutaten und viel Handarbeit –
          das Tagesangebot kann je nach Saison leicht variieren.
        </p>
        <ul className="mt-16 grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {ITEMS.map((item, index) => (
            <li
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-amber-200/50 bg-white shadow-[0_8px_30px_-8px_rgba(61,44,32,0.12)] ring-1 ring-[#4a3628]/5 transition hover:shadow-[0_12px_40px_-10px_rgba(61,44,32,0.18)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={index < 2}
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg tracking-tight text-[#3d2c20]">
                  {item.title}
                </h3>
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
