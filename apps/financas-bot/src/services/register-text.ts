import { formatCents, parseQuickEntry } from "@paulinho-project/financas-core";
import { buildEntriesFromQuick } from "./build-entries";
import type { FinanceRepository } from "./finance-repository";

export type RegisterResult =
  | { kind: "unlinked"; chatId: number }
  | { kind: "help" }
  | { kind: "error"; message: string }
  | { kind: "saved"; entryId: string; message: string; pots: { id: string; name: string }[] };

const formatInvoice = (month: string) => {
  const [year, m] = month.split("-");
  return `${m}/${year}`;
};

/** Interpreta uma mensagem do Telegram e grava o lançamento. */
export async function registerText(
  repo: FinanceRepository,
  input: { chatId: number; text: string; today: string },
): Promise<RegisterResult> {
  const userId = await repo.findUserIdByChat(input.chatId);
  if (!userId) return { kind: "unlinked", chatId: input.chatId };

  const cards = await repo.listCards(userId);
  const quick = parseQuickEntry(input.text, cards);
  if (!quick) return { kind: "help" };

  let built;
  try {
    built = buildEntriesFromQuick(quick, { date: input.today, cards });
  } catch (error) {
    return { kind: "error", message: (error as Error).message };
  }

  const { entryIds } = await repo.insertEntries(userId, built.plan, built.entries);
  const entryId = entryIds[0];
  if (!entryId) return { kind: "error", message: "Não consegui salvar o lançamento" };

  const amount = formatCents(quick.amountCents);
  if (quick.direction === "income") {
    return { kind: "saved", entryId, message: `Entrada anotada: ${amount} · ${quick.description}`, pots: [] };
  }

  const card = cards.find((c) => c.id === quick.cardId);
  const first = built.entries[0];
  const parts = [`Anotado: ${amount}`, quick.description];
  if (card && first?.invoiceMonth) {
    const installments = quick.installments > 1 ? ` em ${quick.installments}x` : "";
    parts.push(`${card.name}${installments} (fatura ${formatInvoice(first.invoiceMonth)})`);
  }

  const pots = (await repo.listPots(userId)).map(({ id, name }) => ({ id, name }));
  return { kind: "saved", entryId, message: parts.join(" · "), pots };
}
