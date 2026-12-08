import { daysInMonth, parseIsoDate } from "./dates";

export type RecurringRule = { dayOfMonth: number; active: boolean };

/** Recorrentes que vencem na data. Dia maior que o mês cai no último dia. */
export function recurringDueOn<T extends RecurringRule>(items: T[], date: string): T[] {
  const { year, month, day } = parseIsoDate(date);
  const lastDay = daysInMonth(year, month);
  return items.filter((item) => item.active && Math.min(item.dayOfMonth, lastDay) === day);
}
