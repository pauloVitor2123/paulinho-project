import { monthlySummary, potsUsage, type Entry } from "./reports";

const base = { category: "geral", potId: null } as const;

const entries: Entry[] = [
  { ...base, date: "2026-12-05", amountCents: 500000, direction: "income", scope: "budget" },
  { ...base, date: "2026-12-20", amountCents: 500000, direction: "income", scope: "budget" },
  // fatura entra no orçamento; os itens só detalham
  { ...base, date: "2026-12-10", amountCents: 150000, direction: "expense", scope: "budget" },
  { ...base, date: "2026-12-02", amountCents: 100000, direction: "expense", scope: "invoice_detail", potId: "contas" },
  { ...base, date: "2026-12-03", amountCents: 50000, direction: "expense", scope: "invoice_detail", potId: "se-pagar" },
  // boleto com pote conta no orçamento e no pote
  { ...base, date: "2026-12-16", amountCents: 20000, direction: "expense", scope: "budget", potId: "contas" },
  // outro mês
  { ...base, date: "2027-01-05", amountCents: 500000, direction: "income", scope: "budget" },
];

describe("monthlySummary", () => {
  it("soma só o escopo orçamento para não contar fatura duas vezes", () => {
    expect(monthlySummary(entries, "2026-12")).toEqual({
      incomeCents: 1000000,
      expenseCents: 170000,
      balanceCents: 830000,
    });
  });
});

describe("potsUsage", () => {
  const pots = [
    { id: "contas", name: "Pagas as Contas", targetBps: 4500 },
    { id: "se-pagar", name: "Se Pagar", targetBps: 500 },
    { id: "investir", name: "Investir", targetBps: 2000 },
  ];

  it("calcula meta pela renda do mês e gasto pelos lançamentos com pote", () => {
    expect(potsUsage(entries, pots, "2026-12")).toEqual([
      { potId: "contas", name: "Pagas as Contas", targetCents: 450000, spentCents: 120000 },
      { potId: "se-pagar", name: "Se Pagar", targetCents: 50000, spentCents: 50000 },
      { potId: "investir", name: "Investir", targetCents: 200000, spentCents: 0 },
    ]);
  });
});
