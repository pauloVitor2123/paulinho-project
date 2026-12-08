import { buildEntriesFromQuick } from "./build-entries";

const cards = [
  { id: "nu", closingDay: 13 },
  { id: "mp", closingDay: 9 },
];

describe("buildEntriesFromQuick", () => {
  it("gasto sem cartão entra no orçamento", () => {
    const result = buildEntriesFromQuick(
      { direction: "expense", amountCents: 3890, description: "almoço", cardId: null, installments: 1 },
      { date: "2026-12-08", cards },
    );
    expect(result.plan).toBeNull();
    expect(result.entries).toEqual([
      {
        date: "2026-12-08",
        description: "almoço",
        amountCents: 3890,
        direction: "expense",
        scope: "budget",
        cardId: null,
        invoiceMonth: null,
        installmentNumber: null,
      },
    ]);
  });

  it("gasto no cartão vira item da fatura certa", () => {
    const result = buildEntriesFromQuick(
      { direction: "expense", amountCents: 4500, description: "mercado", cardId: "nu", installments: 1 },
      { date: "2026-12-20", cards },
    );
    expect(result.entries[0]).toMatchObject({ scope: "invoice_detail", cardId: "nu", invoiceMonth: "2027-01" });
  });

  it("parcelado gera uma linha por parcela em faturas seguidas", () => {
    const result = buildEntriesFromQuick(
      { direction: "expense", amountCents: 10000, description: "tênis", cardId: "mp", installments: 3 },
      { date: "2026-12-08", cards },
    );
    expect(result.plan).toEqual({ description: "tênis", totalCents: 10000, installments: 3, cardId: "mp", purchaseDate: "2026-12-08" });
    expect(result.entries.map((e) => [e.invoiceMonth, e.amountCents, e.installmentNumber, e.description])).toEqual([
      ["2026-12", 3334, 1, "tênis (1/3)"],
      ["2027-01", 3333, 2, "tênis (2/3)"],
      ["2027-02", 3333, 3, "tênis (3/3)"],
    ]);
  });

  it("parcelado sem cartão é rejeitado", () => {
    expect(() =>
      buildEntriesFromQuick(
        { direction: "expense", amountCents: 10000, description: "x", cardId: null, installments: 2 },
        { date: "2026-12-08", cards },
      ),
    ).toThrow(/cartão/);
  });
});
