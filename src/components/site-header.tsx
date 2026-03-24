import Link from "next/link";
import { BAKERY_NAME } from "@/lib/site";

const LINKS = [
  { href: "#spezialitaeten", label: "Spezialitäten" },
  { href: "#oeffnungszeiten", label: "Öffnungszeiten" },
  { href: "#ueber-uns", label: "Über uns" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-amber-200/60 bg-[#fdf8f0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-lg font-semibold text-stone-900 sm:text-xl"
        >
          {BAKERY_NAME}
        </Link>
        <nav aria-label="Hauptnavigation">
          <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-xs font-medium text-stone-700 sm:gap-6 sm:text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition hover:text-amber-800"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
