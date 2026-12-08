import { formatCents, monthlySummary, potsUsage, type Entry, type Pot } from "@paulinho-project/financas-core";

const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

/** Texto do comando /mes. */
export function monthReport(input: { month: string; entries: Entry[]; pots: Pot[] }): string {
  const [year, m] = input.month.split("-").map(Number);
  const summary = monthlySummary(input.entries, input.month);
  const lines = [
    `${MONTHS[(m ?? 1) - 1]} de ${year}`,
    `Entradas: ${formatCents(summary.incomeCents)}`,
    `Saídas: ${formatCents(summary.expenseCents)}`,
    `Saldo: ${formatCents(summary.balanceCents)}`,
  ];

  const usage = potsUsage(input.entries, input.pots, input.month);
  if (usage.length > 0) {
    lines.push("", "Potes (gasto / meta):");
    for (const pot of usage) {
      const pct = pot.targetCents > 0 ? Math.round((pot.spentCents / pot.targetCents) * 100) : 0;
      lines.push(`${pot.name}: ${formatCents(pot.spentCents)} / ${formatCents(pot.targetCents)} (${pct}%)`);
    }
  }
  return lines.join("\n");
}
