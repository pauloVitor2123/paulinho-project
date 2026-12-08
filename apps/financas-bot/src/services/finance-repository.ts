import type { Entry, Pot } from "@paulinho-project/financas-core";
import type { NewEntry, NewPlan } from "./build-entries";

export type Card = { id: string; name: string; closingDay: number; aliases: string[] };

export type RecurringItem = {
  id: string;
  userId: string;
  description: string;
  amountCents: number;
  direction: "income" | "expense";
  dayOfMonth: number;
  scope: "budget" | "invoice_detail";
  cardId: string | null;
  /** dia de fechamento do cartão, quando é assinatura no cartão */
  cardClosingDay: number | null;
  category: string;
  potId: string | null;
  active: boolean;
};

/** Porta de acesso a dados usada pelos services; a implementação Drizzle fica em libs/. */
export interface FinanceRepository {
  findUserIdByChat(chatId: number): Promise<string | null>;
  listChatsByUser(userId: string): Promise<number[]>;
  listCards(userId: string): Promise<Card[]>;
  listPots(userId: string): Promise<Pot[]>;
  insertEntries(userId: string, plan: NewPlan | null, entries: NewEntry[]): Promise<{ entryIds: string[] }>;
  setEntryPot(userId: string, entryId: string, potId: string): Promise<boolean>;
  deleteEntry(userId: string, entryId: string): Promise<boolean>;
  listMonthEntries(userId: string, month: string): Promise<Entry[]>;
  listActiveRecurring(): Promise<RecurringItem[]>;
  insertRecurringEntry(item: RecurringItem, date: string, invoiceMonth: string | null): Promise<boolean>;
}
