const THOUSANDS_DOT = /^\d{1,3}(\.\d{3})+$/;
const THOUSANDS_COMMA = /^\d{1,3}(,\d{3})+$/;

/**
 * Converte um valor digitado (formato BR ou US) em centavos.
 * Retorna null quando o texto é ambíguo ou inválido.
 */
export function parseAmountToCents(raw: string): number | null {
  const text = raw.replace(/R\$/gi, "").replace(/\s/g, "");
  if (!/^[\d.,]+$/.test(text) || !/\d/.test(text)) return null;

  const lastComma = text.lastIndexOf(",");
  const lastDot = text.lastIndexOf(".");

  let integerPart: string;
  let decimalPart = "";

  if (lastComma >= 0 && lastDot >= 0) {
    const decimalSep = lastComma > lastDot ? "," : ".";
    const thousandsSep = decimalSep === "," ? THOUSANDS_DOT : THOUSANDS_COMMA;
    const idx = Math.max(lastComma, lastDot);
    integerPart = text.slice(0, idx);
    decimalPart = text.slice(idx + 1);
    if (!thousandsSep.test(integerPart) && !/^\d+$/.test(integerPart)) return null;
  } else if (lastComma >= 0) {
    integerPart = text.slice(0, lastComma);
    decimalPart = text.slice(lastComma + 1);
    if (!/^\d+$/.test(integerPart)) return null;
  } else if (lastDot >= 0) {
    if (THOUSANDS_DOT.test(text)) {
      integerPart = text;
    } else {
      integerPart = text.slice(0, lastDot);
      decimalPart = text.slice(lastDot + 1);
      if (!/^\d+$/.test(integerPart)) return null;
    }
  } else {
    integerPart = text;
  }

  if (!/^\d{0,2}$/.test(decimalPart)) return null;

  const integer = Number(integerPart.replace(/[.,]/g, ""));
  const decimal = Number(decimalPart.padEnd(2, "0"));
  return integer * 100 + decimal;
}

const BRL = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function formatCents(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  return `${sign}R$ ${BRL.format(Math.abs(cents) / 100)}`;
}

/** Divide um total em parcelas inteiras; os centavos que sobram vão nas primeiras. */
export function splitInstallments(totalCents: number, count: number): number[] {
  if (!Number.isInteger(count) || count < 1) {
    throw new Error("Número de parcelas deve ser um inteiro maior que zero");
  }
  const base = Math.floor(totalCents / count);
  const remainder = totalCents - base * count;
  return Array.from({ length: count }, (_, i) => base + (i < remainder ? 1 : 0));
}
