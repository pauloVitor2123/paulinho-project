import { daysInMonth, formatMonth, parseIsoDate } from "./dates";

/** Soma meses a um mês "YYYY-MM". */
export function addMonths(month: string, delta: number): string {
  const [year, m] = month.split("-").map(Number);
  if (!year || !m) throw new Error(`Mês inválido: ${month}`);
  const index = year * 12 + (m - 1) + delta;
  return formatMonth(Math.floor(index / 12), (index % 12) + 1);
}

/**
 * Mês da fatura em que uma compra cai. Compras no dia do fechamento ou depois
 * vão para a fatura seguinte. Fechamento maior que o mês usa o último dia.
 */
export function invoiceMonthFor(purchaseDate: string, closingDay: number): string {
  const { year, month, day } = parseIsoDate(purchaseDate);
  const effectiveClosing = Math.min(closingDay, daysInMonth(year, month));
  const current = formatMonth(year, month);
  return day < effectiveClosing ? current : addMonths(current, 1);
}
