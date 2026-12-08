import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import { webhookCallback } from "grammy";
import { createBot } from "./bot";
import { createDrizzleFinanceRepository } from "./libs/drizzle-finance-repository";
import { runRecurring } from "./services/run-recurring";
import { todayInSaoPaulo } from "./services/today";

export interface Env {
  TELEGRAM_BOT_TOKEN: string;
  /** Valor enviado pelo Telegram no header X-Telegram-Bot-Api-Secret-Token. */
  TELEGRAM_WEBHOOK_SECRET: string;
  /** Hyperdrive, se configurado; senão usa DATABASE_URL (pooler do Supabase). */
  HYPERDRIVE?: Hyperdrive;
  DATABASE_URL?: string;
}

async function withRepo<T>(env: Env, fn: (repo: ReturnType<typeof createDrizzleFinanceRepository>) => Promise<T>) {
  const connectionString = env.HYPERDRIVE?.connectionString ?? env.DATABASE_URL;
  if (!connectionString) throw new Error("Configure HYPERDRIVE ou DATABASE_URL");
  // Em Workers a conexão é por request; o Hyperdrive faz o pool do lado da Cloudflare.
  const client = new Client({ connectionString });
  await client.connect();
  try {
    return await fn(createDrizzleFinanceRepository(drizzle(client)));
  } finally {
    await client.end();
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") return new Response("ok");
    return withRepo(env, (repo) => {
      const bot = createBot(env.TELEGRAM_BOT_TOKEN, repo);
      return webhookCallback(bot, "cloudflare-mod", { secretToken: env.TELEGRAM_WEBHOOK_SECRET })(request);
    });
  },

  async scheduled(_event: ScheduledController, env: Env): Promise<void> {
    await withRepo(env, async (repo) => {
      const messages = await runRecurring(repo, todayInSaoPaulo());
      const bot = createBot(env.TELEGRAM_BOT_TOKEN, repo);
      for (const message of messages) {
        await bot.api.sendMessage(message.chatId, message.text);
      }
    });
  },
} satisfies ExportedHandler<Env>;
