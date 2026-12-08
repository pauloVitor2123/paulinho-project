import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  date,
  timestamp,
  pgEnum,
  bigint,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { user } from "./auth";

// Todas as tabelas têm RLS ligado e nenhuma policy: o Data API do Supabase (chave anon)
// não enxerga nada; só a conexão direta do site e do bot (Drizzle) acessa.
export const financeDirectionEnum = pgEnum("finance_direction", ["income", "expense"]);
// budget: entra no orçamento (boletos, faturas, entradas).
// invoice_detail: item de cartão que só detalha uma fatura; não soma no orçamento.
export const financeScopeEnum = pgEnum("finance_scope", ["budget", "invoice_detail"]);
export const financeSourceEnum = pgEnum("finance_source", ["bot", "web", "recurring", "import"]);

const ownerId = () =>
  text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const financeCards = pgTable(
  "finance_cards",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: ownerId(),
    name: text("name").notNull(),
    aliases: text("aliases").array().notNull().default(sql`'{}'::text[]`),
    closingDay: integer("closing_day").notNull(),
    dueDay: integer("due_day").notNull(),
    ...timestamps,
  },
  (t) => [
    check("finance_cards_closing_day", sql`${t.closingDay} between 1 and 31`),
    check("finance_cards_due_day", sql`${t.dueDay} between 1 and 31`),
  ],
).enableRLS();

export const financePots = pgTable("finance_pots", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: ownerId(),
  name: text("name").notNull(),
  // meta em pontos-base: 4500 = 45%
  targetBps: integer("target_bps").notNull(),
  ...timestamps,
}).enableRLS();

export const financeInstallmentPlans = pgTable("finance_installment_plans", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: ownerId(),
  description: text("description").notNull(),
  totalCents: bigint("total_cents", { mode: "number" }).notNull(),
  installments: integer("installments").notNull(),
  cardId: uuid("card_id")
    .notNull()
    .references(() => financeCards.id),
  purchaseDate: date("purchase_date").notNull(),
  ...timestamps,
}).enableRLS();

export const financeEntries = pgTable(
  "finance_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: ownerId(),
    date: date("date").notNull(),
    description: text("description").notNull(),
    amountCents: bigint("amount_cents", { mode: "number" }).notNull(),
    direction: financeDirectionEnum("direction").notNull(),
    scope: financeScopeEnum("scope").notNull().default("budget"),
    category: text("category").notNull().default("outros"),
    potId: uuid("pot_id").references(() => financePots.id, { onDelete: "set null" }),
    cardId: uuid("card_id").references(() => financeCards.id),
    // "YYYY-MM" da fatura em que o item cai
    invoiceMonth: text("invoice_month"),
    installmentPlanId: uuid("installment_plan_id").references(() => financeInstallmentPlans.id, {
      onDelete: "cascade",
    }),
    installmentNumber: integer("installment_number"),
    // preenchido quando o lançamento veio de um recorrente; evita gerar duas vezes no mesmo dia
    recurringId: uuid("recurring_id"),
    source: financeSourceEnum("source").notNull().default("web"),
    ...timestamps,
  },
  (t) => [
    index("finance_entries_user_date_idx").on(t.userId, t.date),
    uniqueIndex("finance_entries_recurring_date_uq").on(t.recurringId, t.date),
    check("finance_entries_amount_positive", sql`${t.amountCents} > 0`),
    // item de fatura precisa de cartão e mês da fatura
    check(
      "finance_entries_invoice_detail_card",
      sql`${t.scope} <> 'invoice_detail' or (${t.cardId} is not null and ${t.invoiceMonth} is not null)`,
    ),
  ],
).enableRLS();

export const financeRecurring = pgTable("finance_recurring", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: ownerId(),
  description: text("description").notNull(),
  amountCents: bigint("amount_cents", { mode: "number" }).notNull(),
  direction: financeDirectionEnum("direction").notNull(),
  dayOfMonth: integer("day_of_month").notNull(),
  scope: financeScopeEnum("scope").notNull().default("budget"),
  // assinatura no cartão: gera item de fatura nesse cartão
  cardId: uuid("card_id").references(() => financeCards.id, { onDelete: "cascade" }),
  category: text("category").notNull().default("outros"),
  potId: uuid("pot_id").references(() => financePots.id, { onDelete: "set null" }),
  active: boolean("active").notNull().default(true),
  ...timestamps,
}).enableRLS();

// Liga um chat do Telegram a um usuário do site. O bot só responde a chats ligados.
export const financeTelegramLinks = pgTable("finance_telegram_links", {
  chatId: bigint("chat_id", { mode: "number" }).primaryKey(),
  userId: ownerId(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();
