CREATE TYPE "public"."finance_direction" AS ENUM('income', 'expense');--> statement-breakpoint
CREATE TYPE "public"."finance_scope" AS ENUM('budget', 'invoice_detail');--> statement-breakpoint
CREATE TYPE "public"."finance_source" AS ENUM('bot', 'web', 'recurring', 'import');--> statement-breakpoint
CREATE TABLE "finance_cards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"name" text NOT NULL,
	"aliases" text[] DEFAULT '{}'::text[] NOT NULL,
	"closing_day" integer NOT NULL,
	"due_day" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "finance_cards_closing_day" CHECK ("finance_cards"."closing_day" between 1 and 31),
	CONSTRAINT "finance_cards_due_day" CHECK ("finance_cards"."due_day" between 1 and 31)
);
--> statement-breakpoint
ALTER TABLE "finance_cards" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "finance_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"date" date NOT NULL,
	"description" text NOT NULL,
	"amount_cents" bigint NOT NULL,
	"direction" "finance_direction" NOT NULL,
	"scope" "finance_scope" DEFAULT 'budget' NOT NULL,
	"category" text DEFAULT 'outros' NOT NULL,
	"pot_id" uuid,
	"card_id" uuid,
	"invoice_month" text,
	"installment_plan_id" uuid,
	"installment_number" integer,
	"recurring_id" uuid,
	"source" "finance_source" DEFAULT 'web' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "finance_entries_amount_positive" CHECK ("finance_entries"."amount_cents" > 0),
	CONSTRAINT "finance_entries_invoice_detail_card" CHECK ("finance_entries"."scope" <> 'invoice_detail' or ("finance_entries"."card_id" is not null and "finance_entries"."invoice_month" is not null))
);
--> statement-breakpoint
ALTER TABLE "finance_entries" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "finance_installment_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"description" text NOT NULL,
	"total_cents" bigint NOT NULL,
	"installments" integer NOT NULL,
	"card_id" uuid NOT NULL,
	"purchase_date" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "finance_installment_plans" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "finance_pots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"name" text NOT NULL,
	"target_bps" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "finance_pots" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "finance_recurring" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"description" text NOT NULL,
	"amount_cents" bigint NOT NULL,
	"direction" "finance_direction" NOT NULL,
	"day_of_month" integer NOT NULL,
	"scope" "finance_scope" DEFAULT 'budget' NOT NULL,
	"card_id" uuid,
	"category" text DEFAULT 'outros' NOT NULL,
	"pot_id" uuid,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "finance_recurring" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "finance_telegram_links" (
	"chat_id" bigint PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "finance_telegram_links" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "finance_cards" ADD CONSTRAINT "finance_cards_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_pot_id_finance_pots_id_fk" FOREIGN KEY ("pot_id") REFERENCES "public"."finance_pots"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_card_id_finance_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."finance_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_entries" ADD CONSTRAINT "finance_entries_installment_plan_id_finance_installment_plans_id_fk" FOREIGN KEY ("installment_plan_id") REFERENCES "public"."finance_installment_plans"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_installment_plans" ADD CONSTRAINT "finance_installment_plans_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_installment_plans" ADD CONSTRAINT "finance_installment_plans_card_id_finance_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."finance_cards"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_pots" ADD CONSTRAINT "finance_pots_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_recurring" ADD CONSTRAINT "finance_recurring_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_recurring" ADD CONSTRAINT "finance_recurring_card_id_finance_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."finance_cards"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_recurring" ADD CONSTRAINT "finance_recurring_pot_id_finance_pots_id_fk" FOREIGN KEY ("pot_id") REFERENCES "public"."finance_pots"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finance_telegram_links" ADD CONSTRAINT "finance_telegram_links_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "finance_entries_user_date_idx" ON "finance_entries" USING btree ("user_id","date");--> statement-breakpoint
CREATE UNIQUE INDEX "finance_entries_recurring_date_uq" ON "finance_entries" USING btree ("recurring_id","date");