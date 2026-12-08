import { parseAmountToCents } from "./money";

export type CardAliases = { id: string; aliases: string[] };

export type QuickEntry = {
  direction: "income" | "expense";
  amountCents: number;
  description: string;
  cardId: string | null;
  installments: number;
};

const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

/**
 * Formato rápido do bot: "<valor> <descrição> [cartão] [Nx]".
 * "+" no valor marca entrada. Frases livres retornam null e ficam para o LLM.
 */
export function parseQuickEntry(text: string, cards: CardAliases[]): QuickEntry | null {
  const tokens = text.trim().split(/\s+/);
  const first = tokens.shift();
  if (!first) return null;

  const direction = first.startsWith("+") ? "income" : "expense";
  const amountCents = parseAmountToCents(first.replace(/^[+-]/, ""));
  if (amountCents === null || amountCents === 0) return null;

  let installments = 1;
  const last = tokens.at(-1);
  const installmentMatch = last ? /^(\d{1,2})x$/i.exec(last) : null;
  if (installmentMatch) {
    installments = Number(installmentMatch[1]);
    tokens.pop();
  }

  let cardId: string | null = null;
  const candidates = cards
    .flatMap((card) => card.aliases.map((alias) => ({ id: card.id, words: normalize(alias).split(/\s+/) })))
    .sort((a, b) => b.words.length - a.words.length);

  for (const candidate of candidates) {
    if (candidate.words.length >= tokens.length) continue;
    const tail = tokens.slice(-candidate.words.length).map(normalize);
    if (tail.join(" ") === candidate.words.join(" ")) {
      cardId = candidate.id;
      tokens.splice(-candidate.words.length);
      break;
    }
  }

  const description = tokens.join(" ");
  if (!description) return null;

  return { direction, amountCents, description, cardId, installments };
}
