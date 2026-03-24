"use client";

import { useCallback, useState, type FormEvent } from "react";
import { CONSULTANT } from "@/lib/site";

export function ConsultantBookingDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    "Hallo Mikael, ich interessiere mich für eine moderne Website mit KI-Chatbot für meine Bäckerei.",
  );

  const submit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const subject = encodeURIComponent(
        "Kostenloses Beratungsgespräch – Bäckerei / Hannover",
      );
      const body = encodeURIComponent(
        `Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone || "—"}\n\n${message}`,
      );
      window.location.href = `mailto:${CONSULTANT.email}?subject=${subject}&body=${body}`;
      onClose();
    },
    [name, email, phone, message, onClose],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-end justify-center bg-black/50 p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="consult-dialog-title"
        className="w-full max-w-md rounded-2xl border border-amber-200/90 bg-[#fefdfb] p-6 shadow-2xl"
        onClick={(ev) => ev.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id="consult-dialog-title"
            className="font-serif text-xl text-stone-900"
          >
            Beratungsgespräch anfragen
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-stone-500 hover:bg-amber-50"
            aria-label="Schließen"
          >
            ✕
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          Fülle das Formular aus – dein E-Mail-Programm öffnet sich mit einer
          vorgefüllten Nachricht an {CONSULTANT.name}. Du kannst den Text noch
          anpassen. (Später kann hier z. B. Calendly eingebunden werden.)
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-stone-600" htmlFor="cb-name">
              Name
            </label>
            <input
              id="cb-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-amber-200/90 bg-white px-3 py-2 text-sm text-stone-800 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-stone-600" htmlFor="cb-email">
              E-Mail
            </label>
            <input
              id="cb-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-amber-200/90 bg-white px-3 py-2 text-sm text-stone-800 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-stone-600" htmlFor="cb-phone">
              Telefon (optional)
            </label>
            <input
              id="cb-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-amber-200/90 bg-white px-3 py-2 text-sm text-stone-800 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-stone-600" htmlFor="cb-msg">
              Nachricht
            </label>
            <textarea
              id="cb-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full resize-y rounded-xl border border-amber-200/90 bg-white px-3 py-2 text-sm text-stone-800 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-orange-600 to-amber-700 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-900/25 transition hover:from-orange-500 hover:to-amber-600"
          >
            E-Mail mit Anfrage öffnen
          </button>
        </form>
      </div>
    </div>
  );
}
