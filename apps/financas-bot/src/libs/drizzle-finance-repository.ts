import { and, eq, gte, lt } from "drizzle-orm";
import { addMonths } from "@paulinho-project/financas-core";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import {
  financeCards,
  financeEntries,
  financeInstallmentPlans,
  financePots,
  financeRecurring,
  financeTelegramLinks,
} from "@paulinho-project/db/schema";
import type { FinanceRepository } from "../services/finance-repository";

export function createDrizzleFinanceRepository(db: NodePgDatabase): FinanceRepository {
  return {
    async findUserIdByChat(chatId) {
      const [row] = await db
        .select({ userId: financeTelegramLinks.userId })
        .from(financeTelegramLinks)
        .where(eq(financeTelegramLinks.chatId, chatId));
      return row?.userId ?? null;
    },

    async listChatsByUser(userId) {
      const rows = await db
        .select({ chatId: financeTelegramLinks.chatId })
        .from(financeTelegramLinks)
        .where(eq(financeTelegramLinks.userId, userId));
      return rows.map((r) => r.chatId);
    },

    async listCards(userId) {
      return db
        .select({
          id: financeCards.id,
          name: financeCards.name,
          closingDay: financeCards.closingDay,
          aliases: financeCards.aliases,
        })
        .from(financeCards)
        .where(eq(financeCards.userId, userId));
    },

    async listPots(userId) {
      return db
        .select({ id: financePots.id, name: financePots.name, targetBps: financePots.targetBps })
        .from(financePots)
        .where(eq(financePots.userId, userId))
        .orderBy(financePots.name);
    },

    async insertEntries(userId, plan, entries) {
      return db.transaction(async (tx) => {
        let installmentPlanId: string | null = null;
        if (plan) {
          const [created] = await tx
            .insert(financeInstallmentPlans)
            .values({ ...plan, userId })
            .returning({ id: financeInstallmentPlans.id });
          installmentPlanId = created?.id ?? null;
        }
        const rows = await tx
          .insert(financeEntries)
          .values(entries.map((e) => ({ ...e, userId, installmentPlanId, source: "bot" as const })))
          .returning({ id: financeEntries.id });
        return { entryIds: rows.map((r) => r.id) };
      });
    },

    async setEntryPot(userId, entryId, potId) {
      const rows = await db
        .update(financeEntries)
        .set({ potId, updatedAt: new Date() })
        .where(and(eq(financeEntries.id, entryId), eq(financeEntries.userId, userId)))
        .returning({ id: financeEntries.id });
      return rows.length > 0;
    },

    async deleteEntry(userId, entryId) {
      const [entry] = await db
        .select({ planId: financeEntries.installmentPlanId })
        .from(financeEntries)
        .where(and(eq(financeEntries.id, entryId), eq(financeEntries.userId, userId)));
      if (!entry) return false;
      // parcelado: apagar o plano leva junto todas as parcelas (on delete cascade)
      if (entry.planId) {
        await db
          .delete(financeInstallmentPlans)
          .where(and(eq(financeInstallmentPlans.id, entry.planId), eq(financeInstallmentPlans.userId, userId)));
      } else {
        await db.delete(financeEntries).where(eq(financeEntries.id, entryId));
      }
      return true;
    },

    async listMonthEntries(userId, month) {
      return db
        .select({
          date: financeEntries.date,
          amountCents: financeEntries.amountCents,
          direction: financeEntries.direction,
          scope: financeEntries.scope,
          category: financeEntries.category,
          potId: financeEntries.potId,
        })
        .from(financeEntries)
        .where(
          and(
            eq(financeEntries.userId, userId),
            gte(financeEntries.date, `${month}-01`),
            lt(financeEntries.date, `${addMonths(month, 1)}-01`),
          ),
        );
    },

    async listActiveRecurring() {
      return db
        .select({
          id: financeRecurring.id,
          userId: financeRecurring.userId,
          description: financeRecurring.description,
          amountCents: financeRecurring.amountCents,
          direction: financeRecurring.direction,
          dayOfMonth: financeRecurring.dayOfMonth,
          scope: financeRecurring.scope,
          cardId: financeRecurring.cardId,
          cardClosingDay: financeCards.closingDay,
          category: financeRecurring.category,
          potId: financeRecurring.potId,
          active: financeRecurring.active,
        })
        .from(financeRecurring)
        .leftJoin(financeCards, eq(financeCards.id, financeRecurring.cardId))
        .where(eq(financeRecurring.active, true));
    },

    async insertRecurringEntry(item, date, invoiceMonth) {
      const rows = await db
        .insert(financeEntries)
        .values({
          userId: item.userId,
          date,
          description: item.description,
          amountCents: item.amountCents,
          direction: item.direction,
          category: item.category,
          potId: item.potId,
          scope: item.scope,
          cardId: item.cardId,
          invoiceMonth,
          recurringId: item.id,
          source: "recurring",
        })
        .onConflictDoNothing()
        .returning({ id: financeEntries.id });
      return rows.length > 0;
    },
  };
}

