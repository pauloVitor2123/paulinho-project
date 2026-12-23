# Bingo de Natal

Bingo de 75 números para a TV, com cartelas impressas ou no celular via QR code. Sem banco, login ou variáveis de ambiente.

## No dia

1. Ligue o notebook na TV pelo HDMI e **estenda** (ou duplique) a tela.
2. Abra o link da Vercel no navegador do notebook, arraste para a TV e aperte `F`.
3. Os participantes apontam a câmera para o QR code, ou recebem uma cartela impressa.
4. Aperte `Espaço` para sortear.
5. Alguém gritou bingo? Aperte `C`, digite o código da cartela e dê `Enter`.

| Tecla              | Ação                                               |
| ------------------ | -------------------------------------------------- |
| `Espaço` / `Enter` | Sortear                                            |
| `C`                | Conferir cartela (`Enter` com o campo vazio fecha) |
| `Q`                | QR code grande                                     |
| `M`                | Som                                                |
| `F`                | Tela cheia                                         |
| `N`                | Nova rodada                                        |

O sorteio fica salvo no navegador: recarregar a página não perde o jogo. Na nova rodada, cada pessoa toca em **Limpar marcações** no celular.

## Cartelas impressas

Abra `/imprimir` **pelo link da Vercel**, escolha a quantidade, clique em **Gerar** e depois em **Imprimir**. Saem 2 por folha A4. Ative "gráficos de plano de fundo" se as cores não aparecerem.

## Publicar na Vercel

**Add New Project** → este repositório → **Root Directory** `apps/bingo-natal`. O `vercel.json` cuida da instalação e do build. Use o link de produção (branch `main`): links de preview costumam exigir login.

## Rodar no notebook

```bash
pnpm install
pnpm build:bingo
pnpm --filter bingo-natal start   # porta 3002
```

Para os celulares entrarem, abra o app no notebook pelo IP da rede (ex.: `http://192.168.0.10:3002`), e não por `localhost`. Todos precisam estar no mesmo Wi-Fi e o firewall deve liberar a porta 3002.

## Desenvolvimento

```bash
pnpm dev:bingo
pnpm --filter bingo-natal test
pnpm --filter bingo-natal typecheck
```

A cartela é gerada de forma determinística a partir do código (`src/lib/bingo.ts`), por isso o celular, a impressão e a conferência não precisam de servidor. Mudar esse algoritmo muda as cartelas já impressas.
