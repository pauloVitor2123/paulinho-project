import { registerText } from "./register-text";
import type { FinanceRepository } from "./finance-repository";

function fakeRepo(overrides: Partial<FinanceRepository> = {}): FinanceRepository {
  return {
    findUserIdByChat: vi.fn(async (chatId: number) => (chatId === 42 ? "user-1" : null)),
    listChatsByUser: vi.fn(async () => [42]),
    listCards: vi.fn(async () => [{ id: "nu", name: "Nubank", closingDay: 13, aliases: ["nubank"] }]),
    listPots: vi.fn(async () => [{ id: "p1", name: "Se Pagar", targetBps: 500 }]),
    insertEntries: vi.fn<FinanceRepository["insertEntries"]>(async (_u, _p, entries) => ({
      entryIds: entries.map((_e, i) => `e${i + 1}`),
    })),
    setEntryPot: vi.fn(async () => true),
    deleteEntry: vi.fn(async () => true),
    listMonthEntries: vi.fn(async () => []),
    listActiveRecurring: vi.fn(async () => []),
    insertRecurringEntry: vi.fn(async () => true),
    ...overrides,
  };
}

describe("registerText", () => {
  it("recusa chat não vinculado e informa o chat_id", async () => {
    const result = await registerText(fakeRepo(), { chatId: 7, text: "45 mercado", today: "2026-12-08" });
    expect(result).toEqual({ kind: "unlinked", chatId: 7 });
  });

  it("devolve ajuda quando não entende", async () => {
    const result = await registerText(fakeRepo(), { chatId: 42, text: "oi", today: "2026-12-08" });
    expect(result.kind).toBe("help");
  });

  it("salva gasto no cartão e oferece os potes", async () => {
    const repo = fakeRepo();
    const result = await registerText(repo, { chatId: 42, text: "45 mercado nubank", today: "2026-12-08" });
    expect(repo.insertEntries).toHaveBeenCalledWith(
      "user-1",
      null,
      [expect.objectContaining({ scope: "invoice_detail", cardId: "nu", invoiceMonth: "2026-12" })],
    );
    expect(result).toEqual({
      kind: "saved",
      entryId: "e1",
      message: "Anotado: R$ 45,00 · mercado · Nubank (fatura 12/2026)",
      pots: [{ id: "p1", name: "Se Pagar" }],
    });
  });

  it("não oferece potes para entrada", async () => {
    const result = await registerText(fakeRepo(), { chatId: 42, text: "+5000 jg", today: "2026-12-05" });
    expect(result).toMatchObject({ kind: "saved", message: "Entrada anotada: R$ 5.000,00 · jg", pots: [] });
  });

  it("explica erro de parcelado sem cartão", async () => {
    const result = await registerText(fakeRepo(), { chatId: 42, text: "300 sofa 3x", today: "2026-12-08" });
    expect(result).toEqual({ kind: "error", message: "Parcelamento precisa de um cartão" });
  });
});
