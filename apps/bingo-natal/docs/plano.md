# Bingo de Natal no `paulinho-project` (`apps/bingo-natal`)

## Context

Bingo de família no Natal: o notebook vai ligado na TV por HDMI, o apresentador aperta uma tecla para sortear e o número aparece com bastante efeito visual e som. Cada pessoa joga com uma cartela **impressa** ou **no celular via QR code**.

Data de hoje: 23/12. O escopo é curto: sem banco, sem login, sem variáveis de ambiente.

## Onde o código vai

- **Somente** no seu repo pessoal `pauloVitor2123/paulinho-project`, branch `claude/quirky-goldberg-97wd6k`, sem abrir PR.
- **Nada** é alterado, commitado ou enviado no monorepo da empresa, e nenhum código dele é copiado. O app é escrito do zero, seguindo o `apps/blog-do-pv`.
- O repo pessoal é **público**: o app não terá nomes da família nem segredos no código.

## Abordagem

App Next.js (App Router, Tailwind 4, TS) em `apps/bingo-natal`, com as mesmas versões do blog e `tsconfig` estendendo `tsconfig.base.json`.

Decididas por você: Vercel, `framer-motion` + `canvas-confetti`, `react-qr-code`.

**Cartela sem servidor:** cada cartela é gerada de forma determinística a partir de um código curto (PRNG com seed). O celular, a impressão e a conferência do apresentador chegam à mesma cartela só com o código.

### Telas

| Rota              | Função                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | Tela da TV (16:9, tela cheia): globo girando, bola grande revelada, painel B-I-N-G-O de 1 a 75, últimos números, contador, QR "pegue sua cartela" |
| `/cartela`        | Celular: cria um código novo (ou reabre o salvo no aparelho) e redireciona                                                                        |
| `/cartela/[code]` | Cartela 5x5 com centro livre; toque para marcar; marcações salvas no aparelho                                                                     |
| `/imprimir`       | Escolhe a quantidade e imprime (2 por folha A4, com código e QR)                                                                                  |

O QR usa o próprio endereço aberto na TV. Abrindo o link da Vercel no notebook, os celulares funcionam de qualquer rede.

### Controles da TV

- `Espaço`/`Enter`/clique: sorteia (ignorado durante a animação)
- `F`: tela cheia
- `C`: conferir cartela (digita o código e mostra os acertos, linha/coluna/diagonal e cartela cheia)
- `Q`: mostrar/ocultar o QR
- `M`: silenciar
- `N`: nova rodada (com confirmação)

O sorteio fica salvo em `localStorage`, então recarregar a página não perde o jogo.

### Efeitos

- Suspense de uns 3 s: globo com bolas embaralhando e números piscando
- Bola sai do globo, cresce no centro com brilho e voa até o painel
- Neve, luzes piscando e tema vermelho/verde/dourado
- Confete a cada número (leve) e explosão na tela de BINGO
- Sons sintetizados com Web Audio (rufar, ding, fanfarra), sem arquivos

## Arquivos

```
apps/bingo-natal/
  package.json, next.config.ts, tsconfig.json, postcss.config.mjs,
  vitest.config.ts, vercel.json, README.md
  docs/plano.md       cópia deste plano
  src/lib/            bingo.ts + bingo.test.ts, sounds.ts, storage.ts
  src/components/     draw-stage, number-board, ball, snow, verify-dialog, join-qr, bingo-card
  src/app/            layout, globals.css, page, cartela/, imprimir/
package.json (raiz)   scripts dev:bingo e build:bingo
pnpm-lock.yaml        atualizado pelo pnpm install
```

`vercel.json` segue o do blog (instala na raiz e roda `pnpm --filter bingo-natal build`).

## Ordem de execução

1. Anexar o repo pessoal com permissão de push (pode aparecer um pedido de aprovação).
2. TDD de `src/lib/bingo.ts`: faixas por coluna, mesma cartela para o mesmo código, sorteio sem repetição até 75, conferência de linha, coluna, diagonal e cheia.
3. Telas, efeitos e sons.
4. `test`, `build` e checagem de tipos; conferir que o `pnpm install --frozen-lockfile` passa e que o blog não foi afetado.
5. Playwright: sortear, recarregar, conferir cartela, abrir a cartela em viewport de celular, gerar o PDF de impressão. Enviar screenshots.
6. Commit e push na branch.

## O que fica com você

1. Na Vercel: **Add New Project** → `paulinho-project` → Root Directory `apps/bingo-natal`.
2. Fazer merge da branch na `main` (ou me pedir para abrir o PR). Assim o link é o de **produção**; links de preview costumam exigir login na Vercel e os celulares não entrariam.
3. Ensaiar antes da ceia: TV no HDMI, som e o QR em um celular.

Se não der para publicar a tempo, dá para rodar no notebook com `pnpm build && pnpm start`; nesse caso os celulares precisam estar no mesmo Wi-Fi, abrindo o app pelo IP do notebook.
