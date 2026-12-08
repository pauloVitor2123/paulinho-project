import { addMonths, invoiceMonthFor, splitInstallments, type QuickEntry } from "@paulinho-project/financas-core";

export type CardClosing = { id: string; closingDay: number };

export type NewEntry = {
  date: string;
  description: string;
  amountCents: number;
  direction: "income" | "expense";
  scope: "budget" | "invoice_detail";
  cardId: string | null;
  invoiceMonth: string | null;
  installmentNumber: number | null;
};

export type NewPlan = {
  description: string;
  totalCents: number;
  installments: number;
  cardId: string;
  purchaseDate: string;
};

/** Transforma um lançamento rápido nas linhas que vão para o banco. */
export function buildEntriesFromQuick(
  quick: QuickEntry,
  ctx: { date: string; cards: CardClosing[] },
): { plan: NewPlan | null; entries: NewEntry[] } {
  const base = { date: ctx.date, direction: quick.direction };

  if (!quick.cardId) {
    if (quick.installments > 1) throw new Error("Parcelamento precisa de um cartão");
    return {
      plan: null,
      entries: [
        {
          ...base,
          description: quick.description,
          amountCents: quick.amountCents,
          scope: "budget",
          cardId: null,
          invoiceMonth: null,
          installmentNumber: null,
        },
      ],
    };
  }

  const card = ctx.cards.find((c) => c.id === quick.cardId);
  if (!card) throw new Error("Cartão não encontrado");
  const firstInvoice = invoiceMonthFor(ctx.date, card.closingDay);

  if (quick.installments === 1) {
    return {
      plan: null,
      entries: [
        {
          ...base,
          description: quick.description,
          amountCents: quick.amountCents,
          scope: "invoice_detail",
          cardId: card.id,
          invoiceMonth: firstInvoice,
          installmentNumber: null,
        },
      ],
    };
  }

  const parts = splitInstallments(quick.amountCents, quick.installments);
  return {
    plan: {
      description: quick.description,
      totalCents: quick.amountCents,
      installments: quick.installments,
      cardId: card.id,
      purchaseDate: ctx.date,
    },
    entries: parts.map((amountCents, i) => ({
      ...base,
      description: `${quick.description} (${i + 1}/${parts.length})`,
      amountCents,
      scope: "invoice_detail",
      cardId: card.id,
      invoiceMonth: addMonths(firstInvoice, i),
      installmentNumber: i + 1,
    })),
  };
}
