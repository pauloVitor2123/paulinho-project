import { formatCents, invoiceMonthFor, recurringDueOn } from "@paulinho-project/financas-core";
import type { FinanceRepository } from "./finance-repository";

/** Gera os lançamentos recorrentes do dia (idempotente) e monta os avisos para o Telegram. */
export async function runRecurring(
  repo: FinanceRepository,
  today: string,
): Promise<{ chatId: number; text: string }[]> {
  const due = recurringDueOn(await repo.listActiveRecurring(), today);

  const linesByUser = new Map<string, string[]>();
  for (const item of due) {
    const invoiceMonth =
      item.scope === "invoice_detail" && item.cardClosingDay !== null
        ? invoiceMonthFor(today, item.cardClosingDay)
        : null;
    const inserted = await repo.insertRecurringEntry(item, today, invoiceMonth);
    if (!inserted) continue;
    const sign = item.direction === "income" ? "+" : "-";
    const lines = linesByUser.get(item.userId) ?? [];
    lines.push(`${sign} ${formatCents(item.amountCents)} · ${item.description}`);
    linesByUser.set(item.userId, lines);
  }

  const messages: { chatId: number; text: string }[] = [];
  for (const [userId, lines] of linesByUser) {
    for (const chatId of await repo.listChatsByUser(userId)) {
      messages.push({ chatId, text: ["Lançado automaticamente:", ...lines].join("\n") });
    }
  }
  return messages;
}
