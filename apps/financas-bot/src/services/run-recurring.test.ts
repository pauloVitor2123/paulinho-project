import { runRecurring } from "./run-recurring";
import type { FinanceRepository, RecurringItem } from "./finance-repository";

const item = (id: string, dayOfMonth: number): RecurringItem => ({
  id,
  userId: "u1",
  description: id,
  amountCents: 120000,
  direction: "income",
  dayOfMonth,
  scope: "budget",
  cardId: null,
  cardClosingDay: null,
  category: "aluguel",
  potId: null,
  active: true,
});

describe("runRecurring", () => {
  it("grava os recorrentes do dia e avisa os chats do dono", async () => {
    const insertRecurringEntry = vi.fn(async (i: RecurringItem) => i.id !== "duplicado");
    const repo = {
      listActiveRecurring: vi.fn(async () => [item("aluguel", 15), item("duplicado", 15), item("jg", 5)]),
      insertRecurringEntry,
      listChatsByUser: vi.fn(async () => [42]),
    } as unknown as FinanceRepository;

    const messages = await runRecurring(repo, "2026-12-15");

    expect(insertRecurringEntry).toHaveBeenCalledTimes(2);
    expect(insertRecurringEntry).toHaveBeenCalledWith(expect.objectContaining({ id: "aluguel" }), "2026-12-15", null);
    expect(messages).toEqual([{ chatId: 42, text: "Lançado automaticamente:\n+ R$ 1.200,00 · aluguel" }]);
  });

  it("assinatura no cartão cai na fatura pelo fechamento", async () => {
    const insertRecurringEntry = vi.fn(async () => true);
    const repo = {
      listActiveRecurring: vi.fn(async () => [
        { ...item("TotalPass", 13), direction: "expense", scope: "invoice_detail", cardId: "mp", cardClosingDay: 9 },
      ]),
      insertRecurringEntry,
      listChatsByUser: vi.fn(async () => [42]),
    } as unknown as FinanceRepository;

    const messages = await runRecurring(repo, "2026-12-13");

    expect(insertRecurringEntry).toHaveBeenCalledWith(expect.objectContaining({ id: "TotalPass" }), "2026-12-13", "2027-01");
    expect(messages[0]?.text).toBe("Lançado automaticamente:\n- R$ 1.200,00 · TotalPass");
  });
});
