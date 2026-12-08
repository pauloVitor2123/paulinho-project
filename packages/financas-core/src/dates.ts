/** Datas como strings ISO ("YYYY-MM-DD") e meses como "YYYY-MM", sem fuso horário. */

export function parseIsoDate(date: string): { year: number; month: number; day: number } {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) throw new Error(`Data inválida: ${date}`);
  return { year, month, day };
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function formatMonth(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, "0")}`;
}
