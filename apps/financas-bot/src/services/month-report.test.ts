import { monthReport } from "./month-report";

describe("monthReport", () => {
  it("mostra saldo do orçamento e potes", () => {
    const text = monthReport({
      month: "2026-12",
      entries: [
        { date: "2026-12-05", amountCents: 1000000, direction: "income", scope: "budget", category: "x", potId: null },
        { date: "2026-12-06", amountCents: 30000, direction: "expense", scope: "budget", category: "x", potId: null },
        { date: "2026-12-07", amountCents: 20000, direction: "expense", scope: "invoice_detail", category: "x", potId: "p1" },
      ],
      pots: [{ id: "p1", name: "Se Pagar", targetBps: 500 }],
    });
    expect(text).toBe(
      [
        "Dezembro de 2026",
        "Entradas: R$ 10.000,00",
        "Saídas: R$ 300,00",
        "Saldo: R$ 9.700,00",
        "",
        "Potes (gasto / meta):",
        "Se Pagar: R$ 200,00 / R$ 500,00 (40%)",
      ].join("\n"),
    );
  });
});
