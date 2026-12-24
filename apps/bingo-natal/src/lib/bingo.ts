export const LETTERS = ["B", "I", "N", "G", "O"] as const;
export const TOTAL_NUMBERS = 75;
export const CODE_LENGTH = 6;

// Sem 0/O, 1/I/L: o código é lido em voz alta e digitado pelo apresentador.
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** Linhas x colunas; `null` é o centro livre. */
export type Card = (number | null)[][];

/** Devolve um número em [0, 1). */
export type Random = () => number;

export type CardResult = {
  wins: string[];
  full: boolean;
  missingForLine: number;
  missingForFull: number;
};

export function randomFraction(): number {
  // getRandomValues funciona também em HTTP na rede local, ao contrário de randomUUID.
  const [value = 0] = crypto.getRandomValues(new Uint32Array(1));
  return value / 2 ** 32;
}

export function letterFor(value: number): (typeof LETTERS)[number] {
  return LETTERS[Math.floor((value - 1) / 15)] ?? "O";
}

export function createCode(random: Random): string {
  return Array.from(
    { length: CODE_LENGTH },
    () => CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)],
  ).join("");
}

export function normalizeCode(input: string): string | null {
  const code = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const valid = code.length === CODE_LENGTH && [...code].every((c) => CODE_ALPHABET.includes(c));
  return valid ? code : null;
}

/** PRNG determinístico (FNV-1a + mulberry32): o mesmo código gera sempre a mesma cartela. */
function seededRandom(seed: string): Random {
  let state = 2166136261;
  for (const char of seed) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  }

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

export function createCard(code: string): Card {
  const random = seededRandom(code);

  const columns = LETTERS.map((_, column) => {
    const pool = Array.from({ length: 15 }, (_, i) => column * 15 + i + 1);
    const picked = Array.from(
      { length: 5 },
      () => pool.splice(Math.floor(random() * pool.length), 1)[0] as number,
    );
    return picked.sort((a, b) => a - b);
  });

  return Array.from({ length: 5 }, (_, row) =>
    columns.map((values, column) => (row === 2 && column === 2 ? null : (values[row] as number))),
  );
}

export function drawNumber(drawn: readonly number[], random: Random): number | null {
  const taken = new Set(drawn);
  const remaining = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1).filter(
    (value) => !taken.has(value),
  );
  return remaining[Math.floor(random() * remaining.length)] ?? null;
}

export function checkCard(card: Card, drawn: readonly number[]): CardResult {
  const taken = new Set(drawn);
  const missing = (cells: (number | null)[]) =>
    cells.filter((value) => value !== null && !taken.has(value)).length;
  const column = (index: number) => card.map((row) => row[index] ?? null);

  const lines = [
    ...card.map((cells, i) => ({ name: `Linha ${i + 1}`, cells })),
    ...LETTERS.map((letter, i) => ({ name: `Coluna ${letter}`, cells: column(i) })),
    { name: "Diagonal", cells: card.map((row, i) => row[i] ?? null) },
    { name: "Diagonal", cells: card.map((row, i) => row[4 - i] ?? null) },
  ].map((line) => ({ name: line.name, missing: missing(line.cells) }));

  const missingForFull = missing(card.flat());

  return {
    wins: lines.filter((line) => line.missing === 0).map((line) => line.name),
    full: missingForFull === 0,
    missingForLine: Math.min(...lines.map((line) => line.missing)),
    missingForFull,
  };
}
