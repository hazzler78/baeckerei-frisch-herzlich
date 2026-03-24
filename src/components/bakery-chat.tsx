"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useChatPanel } from "./chat-provider";

const WELCOME =
  "Hallo! 👋 Brauchst du frische Brötchen oder ein Stück Kuchen?";

const QUICK_REPLIES = [
  "Was habt ihr heute frisch?",
  "6 Brötchen reservieren",
  "Öffnungszeiten",
  "Kann ich einen Kuchen bestellen?",
];

export function BakeryChat() {
  const { open, setOpen } = useChatPanel();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const initialMessages: UIMessage[] = [
    {
      id: "welcome",
      role: "assistant",
      parts: [{ type: "text", text: WELCOME, state: "done" }],
    },
  ];

  const { messages, sendMessage, status, stop } = useChat({
    id: "baeckerei-chat",
    messages: initialMessages,
  });

  const busy = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open, status]);

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed || busy) return;
      sendMessage({ text: trimmed });
      setInput("");
    },
    [input, busy, sendMessage],
  );

  const sendQuick = useCallback(
    (text: string) => {
      if (busy) return;
      sendMessage({ text });
    },
    [busy, sendMessage],
  );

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
            className="flex max-h-[min(92vh,640px)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-amber-200/90 bg-[#fdf8f0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-3 border-b border-amber-200/80 bg-[#f5e6d3] px-4 py-3">
              <div>
                <h2 id="chat-title" className="font-serif text-lg text-stone-800">
                  Bäckerei-Chat
                </h2>
                <p className="text-xs text-stone-600">
                  Wir freuen uns auf deine Nachricht
                </p>
              </div>
              <div className="flex items-center gap-2">
                {busy ? (
                  <button
                    type="button"
                    onClick={() => void stop()}
                    className="rounded-lg px-2 py-1 text-xs text-stone-600 underline-offset-2 hover:underline"
                  >
                    Stop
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
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-gradient-to-br from-orange-600 to-amber-700 text-white"
                        : "rounded-bl-sm border border-amber-100 bg-white text-stone-800 shadow-sm"
                    }`}
                  >
                    {m.parts.map((part, i) =>
                      part.type === "text" ? (
                        <span key={`${m.id}-${i}`}>
                          {part.text}
                          {part.state === "streaming" ? (
                            <span className="ml-0.5 inline-block h-3 w-0.5 animate-pulse bg-amber-600" />
                          ) : null}
                        </span>
                      ) : null,
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-amber-200/80 bg-[#faf5ed] px-3 py-3">
              <p className="mb-2 text-xs font-medium text-stone-500">
                Schnellantworten
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_REPLIES.map((label) => (
                  <button
                    key={label}
                    type="button"
                    disabled={busy}
                    onClick={() => sendQuick(label)}
                    className="rounded-full border border-amber-400/80 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-orange-400 hover:bg-orange-50 disabled:opacity-50"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={onSubmit} className="border-t border-amber-200/80 p-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Schreib uns etwas…"
                  className="min-w-0 flex-1 rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/35"
                  disabled={busy}
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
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

/** Primary CTA: opens the chat */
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
