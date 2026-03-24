"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { BAKERY_NAME } from "@/lib/site";
import {
  nextPickupSlots,
  openingHoursText,
  parseQuantityFromLabel,
  quantityQuickLabels,
  specialsInfoText,
  START_QUICK_REPLIES,
  type OrderDraft,
  type OrderStep,
} from "@/lib/bakery-chat-flow";
import { useChatPanel } from "./chat-provider";

const GREETING =
  "Hallo! 👋 Brauchst du frische Brötchen oder ein Stück Kuchen heute?";

type TextPart = { type: "text"; text: string };
type ChatMsg = { id: string; role: "user" | "assistant"; parts: TextPart[] };

type FlowState =
  | { mode: "idle" }
  | { mode: "order"; step: OrderStep; draft: OrderDraft }
  | { mode: "done" };

function newId(): string {
  return `m-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function userMsg(text: string): ChatMsg {
  return { id: newId(), role: "user", parts: [{ type: "text", text }] };
}

function assistantMsg(text: string): ChatMsg {
  return { id: newId(), role: "assistant", parts: [{ type: "text", text }] };
}

export function BakeryChat() {
  const { open, setOpen } = useChatPanel();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: "welcome", role: "assistant", parts: [{ type: "text", text: GREETING }] },
  ]);
  const [flow, setFlow] = useState<FlowState>({ mode: "idle" });
  const scrollRef = useRef<HTMLDivElement>(null);

  const resetChat = useCallback(() => {
    setMessages([
      { id: "welcome", role: "assistant", parts: [{ type: "text", text: GREETING }] },
    ]);
    setFlow({ mode: "idle" });
    setInput("");
  }, []);

  useEffect(() => {
    if (!open) {
      resetChat();
    }
  }, [open, resetChat]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open]);

  const append = useCallback((...msgs: ChatMsg[]) => {
    setMessages((prev) => [...prev, ...msgs]);
  }, []);

  const goToPickup = useCallback(
    (draft: OrderDraft) => {
      const slots = nextPickupSlots(4);
      const list = slots.map((s) => `• ${s.label} Uhr`).join("\n");
      append(
        assistantMsg(
          `Sehr gern — ${draft.line}${draft.quantity ? `, ${draft.quantity} Stück` : ""}.\n\nWann passt dir die Abholung? Das sind die nächsten freien Zeiten (ungefähr 30–75 Minuten ab jetzt):\n\n${list}\n\nWähle eine Uhrzeit unten oder schreib uns eine andere Zeit ins Feld.`,
        ),
      );
      setFlow({ mode: "order", step: "pickup", draft });
    },
    [append],
  );

  const handleStartQuickReply = useCallback(
    (label: string) => {
      append(userMsg(label));

      if (label === "Heutige Specials zeigen") {
        append(assistantMsg(specialsInfoText()));
        setFlow({ mode: "idle" });
        return;
      }

      if (label === "Öffnungszeiten") {
        append(assistantMsg(openingHoursText()));
        setFlow({ mode: "idle" });
        return;
      }

      if (label === "6 normale Brötchen reservieren") {
        const draft: OrderDraft = {
          line: "6 normale Brötchen",
          quantity: 6,
        };
        goToPickup(draft);
        return;
      }

      if (label === "2 Buttercroissants") {
        const draft: OrderDraft = {
          line: "2 Buttercroissants",
          quantity: 2,
        };
        goToPickup(draft);
        return;
      }

      if (label === "Einen Kuchen bestellen") {
        append(
          assistantMsg(
            "Sehr gern! Für wie viele Personen oder wie viele Stückchen soll der Kuchen sein? Wähle eine Zahl oder schreib sie uns.",
          ),
        );
        setFlow({
          mode: "order",
          step: "quantity",
          draft: { line: "Kuchen" },
        });
      }
    },
    [append, goToPickup],
  );

  const handlePickupChoice = useCallback(
    (timeLabel: string) => {
      if (flow.mode !== "order" || flow.step !== "pickup") return;
      append(userMsg(`${timeLabel} Uhr`));
      append(
        assistantMsg(
          "Perfekt! Wie dürfen wir dich nennen? (Vorname reicht uns völlig.)",
        ),
      );
      setFlow({
        mode: "order",
        step: "name",
        draft: {
          ...flow.draft,
          pickupLabel: timeLabel,
        },
      });
    },
    [append, flow],
  );

  const handleQuantityChoice = useCallback(
    (label: string) => {
      if (flow.mode !== "order" || flow.step !== "quantity") return;
      const n = parseQuantityFromLabel(label);
      if (n == null) return;
      append(userMsg(label));
      const draft: OrderDraft = {
        ...flow.draft,
        quantity: n,
        line:
          flow.draft.line === "Kuchen"
            ? `Kuchen (${n} Stück)`
            : `${flow.draft.line} (${n} Stück)`,
      };
      goToPickup(draft);
    },
    [append, flow, goToPickup],
  );

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;

      if (flow.mode === "order" && flow.step === "quantity") {
        const n =
          parseQuantityFromLabel(trimmed) ??
          parseQuantityFromLabel(`${trimmed} Stück`) ??
          (/^\d{1,2}$/.test(trimmed) ? parseInt(trimmed, 10) : null);
        if (n != null) {
          append(userMsg(`${n} Stück`));
          const draft: OrderDraft = {
            ...flow.draft,
            quantity: n,
            line:
              flow.draft.line === "Kuchen"
                ? `Kuchen (${n} Stück)`
                : `${flow.draft.line} (${n} Stück)`,
          };
          setInput("");
          goToPickup(draft);
        }
        return;
      }

      if (flow.mode === "order" && flow.step === "pickup") {
        append(userMsg(trimmed));
        const timeMatch = /^(\d{1,2})[.:](\d{2})$/.exec(trimmed.replace(/\s*Uhr$/i, ""));
        let label: string;
        if (timeMatch) {
          const h = timeMatch[1].padStart(2, "0");
          const m = timeMatch[2];
          label = `${h}:${m}`;
        } else {
          label = trimmed.replace(/\s*Uhr$/i, "").trim();
        }
        append(
          assistantMsg(
            "Perfekt! Wie dürfen wir dich nennen? (Vorname reicht uns völlig.)",
          ),
        );
        setFlow({
          mode: "order",
          step: "name",
          draft: { ...flow.draft, pickupLabel: label },
        });
        setInput("");
        return;
      }

      if (flow.mode === "order" && flow.step === "name") {
        append(userMsg(trimmed));
        const pickup = flow.draft.pickupLabel ?? "";
        const confirm = `Super! Deine Bestellung ist notiert. Wir sehen uns um ${pickup} Uhr bei ${BAKERY_NAME} 😊`;
        append(assistantMsg(confirm));
        setFlow({ mode: "done" });
        setInput("");
        return;
      }

      append(userMsg(trimmed));
      append(
        assistantMsg(
          "Danke für deine Nachricht! Am schnellsten geht’s mit den Buttons oben – oder ruf uns kurz an, wenn du etwas Spezielles brauchst.",
        ),
      );
      setInput("");
    },
    [append, flow, goToPickup, input],
  );

  const pickupSlots = flow.mode === "order" && flow.step === "pickup" ? nextPickupSlots(4) : [];

  const showStartQuickReplies =
    flow.mode === "idle" &&
    messages.length <= 1 &&
    messages[0]?.id === "welcome";

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-[9999] flex min-w-[5.5rem] flex-col items-center gap-1 rounded-2xl border-2 border-white/30 bg-gradient-to-br from-orange-500 to-amber-700 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(194,65,12,0.45)] transition hover:from-orange-400 hover:to-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 md:bottom-8 md:right-8"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="baeckerei-chat-dialog"
        >
          <span className="text-xl leading-none" aria-hidden>
            🥐
          </span>
          <span>Chat</span>
        </button>
      ) : null}

      {open ? (
        <div
          className="fixed inset-0 z-[9998] flex items-end justify-center bg-black/45 p-4 sm:items-center"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            id="baeckerei-chat-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-title"
            className="flex max-h-[min(92vh,680px)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-amber-200/90 bg-[#fdf8f0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-3 border-b border-amber-200/80 bg-[#f5e6d3] px-4 py-3">
              <div>
                <h2 id="chat-title" className="font-serif text-lg text-stone-800">
                  Reservierung & Beratung
                </h2>
                <p className="text-xs text-stone-600">
                  In wenigen Schritten zur Abholung
                </p>
              </div>
              <div className="flex items-center gap-2">
                {flow.mode === "done" ? (
                  <button
                    type="button"
                    onClick={resetChat}
                    className="rounded-lg px-2 py-1 text-xs font-medium text-amber-900 underline-offset-2 hover:underline"
                  >
                    Neue Anfrage
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-2 text-stone-600 hover:bg-amber-100/80"
                  aria-label="Chat schließen"
                >
                  ✕
                </button>
              </div>
            </header>

            <div
              ref={scrollRef}
              className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-orange-600 to-amber-700 text-white"
                        : "rounded-bl-sm border border-amber-100 bg-white text-stone-800 shadow-sm"
                    }`}
                  >
                    {m.parts.map((part, i) =>
                      part.type === "text" ? (
                        <span key={`${m.id}-${i}`}>{part.text}</span>
                      ) : null,
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-amber-200/80 bg-[#faf5ed] px-3 py-3">
              {showStartQuickReplies ? (
                <>
                  <p className="mb-2 text-xs font-medium text-stone-500">
                    Schnell starten
                  </p>
                  <div className="flex flex-col gap-2">
                    {START_QUICK_REPLIES.map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => handleStartQuickReply(label)}
                        className="rounded-xl border border-amber-400/80 bg-white px-3 py-2.5 text-left text-sm font-medium text-stone-800 transition hover:border-orange-400 hover:bg-orange-50"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {flow.mode === "order" && flow.step === "quantity" ? (
                <>
                  <p className="mb-2 text-xs font-medium text-stone-500">
                    Stückzahl
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quantityQuickLabels().map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => handleQuantityChoice(label)}
                        className="rounded-full border border-amber-400/80 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-orange-400 hover:bg-orange-50"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {flow.mode === "order" && flow.step === "pickup" ? (
                <>
                  <p className="mb-2 text-xs font-medium text-stone-500">
                    Abholzeit (nächste Slots)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pickupSlots.map((s) => (
                      <button
                        key={s.iso}
                        type="button"
                        onClick={() => handlePickupChoice(s.label)}
                        className="rounded-full border border-orange-400/90 bg-white px-3 py-1.5 text-xs font-semibold text-orange-900 transition hover:bg-orange-100"
                      >
                        {s.label} Uhr
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {flow.mode === "idle" && !showStartQuickReplies ? (
                <p className="text-xs text-stone-500">
                  Schreib uns unten oder starte eine{" "}
                  <button
                    type="button"
                    className="font-medium text-amber-800 underline"
                    onClick={resetChat}
                  >
                    neue Anfrage
                  </button>
                  .
                </p>
              ) : null}
            </div>

            <form onSubmit={onSubmit} className="border-t border-amber-200/80 p-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    flow.mode === "order" && flow.step === "name"
                      ? "Dein Vorname …"
                      : flow.mode === "order" && flow.step === "quantity"
                        ? "Zahl eingeben …"
                        : flow.mode === "order" && flow.step === "pickup"
                          ? "Andere Uhrzeit (z. B. 14:30) …"
                          : "Nachricht …"
                  }
                  className="min-w-0 flex-1 rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/35"
                  disabled={flow.mode === "done"}
                />
                <button
                  type="submit"
                  disabled={flow.mode === "done" || !input.trim()}
                  className="rounded-xl bg-gradient-to-r from-orange-600 to-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-orange-500 hover:to-amber-600 disabled:opacity-50"
                >
                  Senden
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Opens the chat panel */
export function ChatOpenButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openChat } = useChatPanel();
  return (
    <button type="button" onClick={openChat} className={className}>
      {children}
    </button>
  );
}
