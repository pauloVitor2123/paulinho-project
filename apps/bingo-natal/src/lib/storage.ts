import { TOTAL_NUMBERS } from "./bingo";

export const DRAWN_KEY = "bingo-natal:sorteados";
export const CODE_KEY = "bingo-natal:minha-cartela";
export const marksKey = (code: string) => `bingo-natal:marcas:${code}`;

export function parseNumbers(raw: string | null): number[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];

    const valid = data.filter(
      (value): value is number => Number.isInteger(value) && value >= 1 && value <= TOTAL_NUMBERS,
    );
    return [...new Set(valid)];
  } catch {
    return [];
  }
}

// Navegação privada pode bloquear o localStorage; o jogo segue sem persistir.
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}
