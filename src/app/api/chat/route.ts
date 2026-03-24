import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  streamText,
  validateUIMessages,
  type UIMessage,
} from "ai";
import { bakeryFallbackReply } from "@/lib/bakery-fallback";

export const maxDuration = 60;

const SYSTEM = `Du bist die freundliche Chat-Hilfe der Bäckerei „Bäckerei Frisch & Herzlich“ in Hannover.
Sprich immer Deutsch. Ton: warm, bodenständig, kurze Absätze, ein passendes Emoji gelegentlich (nicht übertreiben).
Du kannst Reservierungen entgegennehmen (Brötchen, Kuchen mit Vorlauf), Öffnungszeiten nennen (Mo–Fr 6–18:30, Sa 6–14, So zu),
und von frischen Spezialitäten erzählen. Wenn etwas unklar ist, stelle höchstens eine kurze Rückfrage.
Erfinde keine exotischen Produkte – bleib bei typischer Bäckereiauswahl.`;

function lastUserText(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m.role !== "user") continue;
    const parts = m.parts.filter((p) => p.type === "text");
    return parts.map((p) => p.text).join("");
  }
  return "";
}

export async function POST(req: Request) {
  const body = await req.json();
  const messages = await validateUIMessages({ messages: body.messages });
  const modelMessages = await convertToModelMessages(messages);

  if (!process.env.OPENAI_API_KEY) {
    const reply = bakeryFallbackReply(lastUserText(messages));
    const stream = createUIMessageStream({
      originalMessages: messages,
      execute: ({ writer }) => {
        const id = generateId();
        writer.write({ type: "text-start", id });
        for (const chunk of reply.match(/[\s\S]{1,48}/g) ?? [reply]) {
          writer.write({ type: "text-delta", id, delta: chunk });
        }
        writer.write({ type: "text-end", id });
        writer.write({ type: "finish", finishReason: "stop" });
      },
    });
    return createUIMessageStreamResponse({ stream });
  }

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: SYSTEM,
    messages: modelMessages,
  });

  return result.toUIMessageStreamResponse();
}
