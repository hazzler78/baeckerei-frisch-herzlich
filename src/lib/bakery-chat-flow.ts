import { OPENING_HOURS_LINES } from "@/lib/site";

/** Start options shown under the greeting */
export const START_QUICK_REPLIES = [
  "6 normale Brötchen reservieren",
  "2 Buttercroissants",
  "Heutige Specials zeigen",
  "Öffnungszeiten",
  "Einen Kuchen bestellen",
] as const;

export type OrderStep = "quantity" | "pickup" | "name";

export type OrderDraft = {
  /** Human-readable order line */
  line: string;
  quantity?: number;
  pickupLabel?: string;
  pickupIso?: string;
  customerName?: string;
};

/** Next pickup slots ~30–75 min ahead, rounded to 5 minutes, German labels */
export function nextPickupSlots(count = 4): { iso: string; label: string }[] {
  const slots: { iso: string; label: string }[] = [];
  const base = Date.now();
  const minutes = [30, 45, 60, 75];
  const ms5 = 5 * 60 * 1000;

  for (const m of minutes.slice(0, count)) {
    const t = base + m * 60 * 1000;
    const rounded = Math.ceil(t / ms5) * ms5;
    const d = new Date(rounded);
    const time = d.toLocaleTimeString("de-DE", {
      hour: "2-digit",
      minute: "2-digit",
    });
    slots.push({
      iso: d.toISOString(),
      label: time,
    });
  }
  return slots;
}

export function openingHoursText(): string {
  const lines = OPENING_HOURS_LINES.map(
    (r) => `• ${r.days}: ${r.hours}`,
  ).join("\n");
  return `Unsere Öffnungszeiten:\n${lines}\n\nWir freuen uns auf deinen Besuch!`;
}

export function specialsInfoText(): string {
  return (
    "Heute frisch unter anderem: rustikales Landbrot, Buttercroissants und saisonales Gebäck. " +
    "Das genaue Tagesangebot findest du in der Auslage – oder frag einfach unsere Verkäuferinnen und Verkäufer, " +
    "die zeigen dir gern, was gerade aus dem Ofen kommt."
  );
}

const QUANTITY_CHOICES = [1, 2, 3, 4, 6, 8, 12] as const;

export function quantityQuickLabels(): string[] {
  return QUANTITY_CHOICES.map((n) => `${n} Stück`);
}

export function parseQuantityFromLabel(label: string): number | null {
  const m = /^(\d+)\s*Stück$/.exec(label.trim());
  if (m) return parseInt(m[1], 10);
  const n = parseInt(label.trim(), 10);
  return Number.isFinite(n) && n > 0 && n <= 99 ? n : null;
}
