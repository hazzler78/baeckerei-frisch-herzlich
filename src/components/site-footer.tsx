import { BAKERY_NAME, CONTACT } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-amber-300/80 bg-[#3d2c20] px-4 py-12 text-stone-200 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:justify-between">
        <div>
          <p className="font-serif text-xl text-[#fdf8f0]">{BAKERY_NAME}</p>
          <p className="mt-2 text-sm text-stone-300">{CONTACT.address}</p>
          <p className="mt-1 text-sm">
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-amber-200/90 underline-offset-2 hover:underline"
            >
              {CONTACT.email}
            </a>
          </p>
        </div>
        <div className="text-sm text-stone-400">
          <p>Made with ❤️ in Hannover</p>
          <p className="mt-2 text-stone-500">
            Website-Kontakt (Platzhalter):{" "}
            <span className="text-stone-300">dein-name@example.com</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
