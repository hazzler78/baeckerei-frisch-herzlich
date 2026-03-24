import Link from "next/link";
import { BAKERY_NAME } from "@/lib/site";

const LINKS = [
  { href: "#spezialitaeten", label: "Spezialitäten" },
  { href: "#oeffnungszeiten", label: "Öffnungszeiten" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#fuer-baeckereien", label: "Für Bäckereien" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-amber-900/10 bg-[#fffbf5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-lg font-semibold tracking-tight text-[#3d2c20] sm:text-xl"
        >
          {BAKERY_NAME}
        </Link>
        <nav aria-label="Hauptnavigation">
          <ul className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-[0.8125rem] font-medium text-stone-700 sm:gap-x-5 sm:text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-1.5 py-1 transition hover:text-orange-800"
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
