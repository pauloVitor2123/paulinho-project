import { Bot, InlineKeyboard } from "grammy";
import { monthReport } from "./services/month-report";
import { registerText } from "./services/register-text";
import { todayInSaoPaulo } from "./services/today";
import type { FinanceRepository } from "./services/finance-repository";

const HELP = [
  "Me mande um lançamento assim:",
  "45 mercado nubank",
  "38,90 almoço",
  "600 tênis mp 6x",
  "+5000 jg (entrada)",
  "",
  "Comandos: /mes (resumo do mês)",
].join("\n");

export function createBot(token: string, repo: FinanceRepository, botInfo?: Bot["botInfo"]) {
  const bot = new Bot(token, botInfo ? { botInfo } : {});

  bot.command("start", (ctx) => ctx.reply(`Oi! Seu chat_id é ${ctx.chat.id}.\n\n${HELP}`));
  bot.command("ajuda", (ctx) => ctx.reply(HELP));

  bot.command("mes", async (ctx) => {
    const userId = await repo.findUserIdByChat(ctx.chat.id);
    if (!userId) return ctx.reply(`Chat não vinculado. Seu chat_id é ${ctx.chat.id}.`);
    const month = todayInSaoPaulo().slice(0, 7);
    const [entries, pots] = await Promise.all([repo.listMonthEntries(userId, month), repo.listPots(userId)]);
    return ctx.reply(monthReport({ month, entries, pots }));
  });

  bot.on("message:text", async (ctx) => {
    const result = await registerText(repo, {
      chatId: ctx.chat.id,
      text: ctx.message.text,
      today: todayInSaoPaulo(),
    });

    switch (result.kind) {
      case "unlinked":
        return ctx.reply(`Chat não vinculado. Seu chat_id é ${result.chatId}.`);
      case "help":
        return ctx.reply(HELP);
      case "error":
        return ctx.reply(result.message);
      case "saved": {
        const keyboard = new InlineKeyboard();
        result.pots.forEach((pot, i) => {
          keyboard.text(pot.name, `pot:${result.entryId}:${pot.id}`);
          if (i % 2 === 1) keyboard.row();
        });
        keyboard.row().text("Desfazer", `undo:${result.entryId}`);
        const suffix = result.pots.length > 0 ? "\nDe qual pote saiu?" : "";
        return ctx.reply(result.message + suffix, { reply_markup: keyboard });
      }
    }
  });

  bot.callbackQuery(/^pot:([\w-]+):([\w-]+)$/, async (ctx) => {
    const userId = await repo.findUserIdByChat(ctx.chat?.id ?? 0);
    const [, entryId, potId] = ctx.match;
    if (!userId || !entryId || !potId) return ctx.answerCallbackQuery("Chat não vinculado");
    await repo.setEntryPot(userId, entryId, potId);
    const label = ctx.callbackQuery.message?.text?.split("\n")[0] ?? "Anotado";
    await ctx.editMessageText(`${label}\nPote definido.`);
    return ctx.answerCallbackQuery("Pote salvo");
  });

  bot.callbackQuery(/^undo:([\w-]+)$/, async (ctx) => {
    const userId = await repo.findUserIdByChat(ctx.chat?.id ?? 0);
    const [, entryId] = ctx.match;
    if (!userId || !entryId) return ctx.answerCallbackQuery("Chat não vinculado");
    const deleted = await repo.deleteEntry(userId, entryId);
    await ctx.editMessageText(deleted ? "Lançamento desfeito." : "Esse lançamento já não existe.");
    return ctx.answerCallbackQuery();
  });

  return bot;
}
