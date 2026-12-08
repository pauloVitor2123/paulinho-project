# financas-bot

Bot do Telegram para lançar gastos e entradas no app de finanças. Roda num Cloudflare Worker (grammY) e grava no Postgres do Supabase pelo schema Drizzle de `@paulinho-project/db`.

## Como usar no Telegram

| Mensagem | O que acontece |
|---|---|
| `45 mercado nubank` | Item da fatura do Nubank (mês da fatura calculado pelo dia de fechamento) |
| `38,90 almoço` | Gasto no orçamento (Pix, débito, boleto) |
| `600 tênis mp 6x` | Compra parcelada: 6 itens em faturas seguidas |
| `+5000 jg` | Entrada |
| `/mes` | Resumo do mês: entradas, saídas, saldo e potes (gasto / meta) |

Depois de cada gasto o bot pergunta de qual pote saiu e oferece **Desfazer**.
Todo dia às 9h (São Paulo) o cron gera os recorrentes do dia e avisa no chat.

## Camadas

- `src/services/` — regras e casos de uso, testados com Vitest e um repositório falso.
- `src/libs/drizzle-finance-repository.ts` — implementação Drizzle da porta `FinanceRepository`.
- `src/bot.ts` — handlers do grammY (só traduz Telegram ⇄ services).
- `src/index.ts` — entrada do Worker: `fetch` (webhook) e `scheduled` (cron).
- Regras de domínio puras ficam em `packages/financas-core`.

## Setup

1. Aplique a migration `packages/db/migrations/0001_finance.sql` no Supabase.
2. Crie o bot no @BotFather e guarde o token.
3. Secrets do Worker (não versionar):
   ```bash
   pnpm wrangler secret put TELEGRAM_BOT_TOKEN
   pnpm wrangler secret put TELEGRAM_WEBHOOK_SECRET   # qualquer string aleatória
   ```
4. Banco: crie o Hyperdrive e descomente o bloco em `wrangler.toml`
   ```bash
   pnpm wrangler hyperdrive create financas-db --connection-string="<URL do Postgres do Supabase>"
   ```
   ou, sem Hyperdrive, `pnpm wrangler secret put DATABASE_URL` com a URL do pooler.
5. Deploy: `pnpm deploy`
6. Registre o webhook (troque os valores):
   ```bash
   curl "https://api.telegram.org/bot<TOKEN>/setWebhook" \
     --data-urlencode "url=https://financas-bot.<sua-conta>.workers.dev" \
     --data-urlencode "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
   ```
7. Mande `/start` para o bot, pegue o `chat_id` e vincule o chat ao seu usuário em `finance_telegram_links`.

## Segurança

- As tabelas `finance_*` têm RLS ligado e nenhuma policy: a chave pública do Supabase não lê nada. Só a conexão direta (site e bot) acessa.
- O webhook confere o header `X-Telegram-Bot-Api-Secret-Token`.
- O bot só grava para chats vinculados a um usuário.
