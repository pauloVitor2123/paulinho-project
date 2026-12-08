export type Entry = {
  date: string;
  amountCents: number;
  direction: "income" | "expense";
  /** "budget" entra no orçamento; "invoice_detail" só detalha uma fatura já lançada. */
  scope: "budget" | "invoice_detail";
  category: string;
  potId: string | null;
};

export type Pot = { id: string; name: string; targetBps: number };

const inMonth = (entry: Entry, month: string) => entry.date.startsWith(`${month}-`);

export function monthlySummary(entries: Entry[], month: string) {
  let incomeCents = 0;
  let expenseCents = 0;
  for (const entry of entries) {
    if (entry.scope !== "budget" || !inMonth(entry, month)) continue;
    if (entry.direction === "income") incomeCents += entry.amountCents;
    else expenseCents += entry.amountCents;
  }
  return { incomeCents, expenseCents, balanceCents: incomeCents - expenseCents };
}

/** Meta de cada pote = % da renda do mês; gasto = despesas do mês ligadas ao pote (itens de fatura incluídos). */
export function potsUsage(entries: Entry[], pots: Pot[], month: string) {
  const { incomeCents } = monthlySummary(entries, month);
  return pots.map((pot) => ({
    potId: pot.id,
    name: pot.name,
    targetCents: Math.round((incomeCents * pot.targetBps) / 10000),
    spentCents: entries
      .filter((e) => e.potId === pot.id && e.direction === "expense" && inMonth(e, month))
      .reduce((sum, e) => sum + e.amountCents, 0),
  }));
}
