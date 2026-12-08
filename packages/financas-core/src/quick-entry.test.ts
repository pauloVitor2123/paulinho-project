import { parseQuickEntry } from "./quick-entry";

const cards = [
  { id: "nu", aliases: ["nubank", "nu", "roxinho"] },
  { id: "pj", aliases: ["pj", "nubank pj"] },
  { id: "mp", aliases: ["mp", "mercado pago"] },
];

describe("parseQuickEntry", () => {
  it("entende gasto simples no cartão", () => {
    expect(parseQuickEntry("45 mercado nubank", cards)).toEqual({
      direction: "expense",
      amountCents: 4500,
      description: "mercado",
      cardId: "nu",
      installments: 1,
    });
  });

  it("entende entrada com +", () => {
    expect(parseQuickEntry("+5000 jg", cards)).toEqual({
      direction: "income",
      amountCents: 500000,
      description: "jg",
      cardId: null,
      installments: 1,
    });
  });

  it("entende parcelado e cartão com duas palavras", () => {
    expect(parseQuickEntry("600 tênis mercado pago 6x", cards)).toEqual({
      direction: "expense",
      amountCents: 60000,
      description: "tênis",
      cardId: "mp",
      installments: 6,
    });
  });

  it("aceita valor com vírgula e sem cartão", () => {
    expect(parseQuickEntry("38,90 almoço", cards)).toMatchObject({
      amountCents: 3890,
      description: "almoço",
      cardId: null,
    });
  });

  it("retorna null quando não começa com valor", () => {
    expect(parseQuickEntry("almocei 38 no nubank", cards)).toBeNull();
  });
});
