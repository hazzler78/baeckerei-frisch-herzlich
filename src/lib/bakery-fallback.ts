/**
 * Einfache Musterantworten ohne LLM (wenn kein OPENAI_API_KEY gesetzt ist).
 */
export function bakeryFallbackReply(userText: string): string {
  const t = userText.toLowerCase().trim();

  if (/öffnung|offen|wann|zeit|uhr/.test(t)) {
    return (
      "Unsere Öffnungszeiten: Mo–Fr 6:00–18:30 Uhr, Sa 6:00–14:00 Uhr, So geschlossen. " +
      "Komm gern vorbei – am Samstag ist’s besonders lebendig am Markt! 🥐"
    );
  }

  if (/brötchen|semmel|wecken|reserv|bestell|6\s|sechs/.test(t)) {
    return (
      "Sehr gern! Für 6 Brötchen nehmen wir deine Reservierung auf. " +
      "Sag uns kurz, wann du vorbeikommst (und ob du lieber klassisch oder mit Körnern magst) – " +
      "dann legen wir sie warm zur Abholung bereit. 🍞"
    );
  }

  if (/frisch|heute|angebot|spezial|sortiment/.test(t)) {
    return (
      "Heute frisch aus dem Ofen: rustikales Landbrot, zarte Buttercroissants und unser " +
      "Hausgebäck mit saisonalen Zutaten. Frag ruhig nach dem Tagesstück – da verstecken sich oft die kleinen Lieblinge! ✨"
    );
  }

  if (/kuchen|torte|geburtstag|süß|torte/.test(t)) {
    return (
      "Ja, Kuchen geht! Für kleine Torten und Blechkuchen nimm bitte ein paar Tage Vorlauf – " +
      "dann können wir deinen Wunsch sauber einplanen. Erzähl uns kurz Anlass und Größe, " +
      "dann melden wir uns mit Ideen. 🎂"
    );
  }

  if (/hallo|hi|hey|moin|servus|guten tag/.test(t) || t.length < 2) {
    return (
      "Hallo! 👋 Schön, dass du da bist. Sag mir, ob du etwas reservieren, " +
      "Öffnungszeiten wissen oder Inspiration fürs Frühstück brauchst – ich helfe gern."
    );
  }

  return (
    "Danke für deine Nachricht! Am besten rufst du kurz an oder schreibst, " +
    "was du brauchst – z. B. Brötchenmenge, Uhrzeit und ob du Kuchen möchtest. " +
    "Dann kümmern wir uns darum wie in der Backstube nebenan. 🧡"
  );
}
