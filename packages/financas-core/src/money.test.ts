import { parseAmountToCents, formatCents, splitInstallments } from "./money";

describe("parseAmountToCents", () => {
  it.each([
    ["45", 4500],
    ["38,90", 3890],
    ["38.90", 3890],
    ["1.200", 120000],
    ["1.200,50", 120050],
    ["1,200.50", 120050],
    ["0,5", 50],
    ["R$ 12,30", 1230],
  ])("converte %s em %i centavos", (input, expected) => {
    expect(parseAmountToCents(input)).toBe(expected);
  });

  it.each(["", "abc", "-", "12,345"])("retorna null para %s", (input) => {
    expect(parseAmountToCents(input)).toBeNull();
  });
});

describe("formatCents", () => {
  it("formata em reais", () => {
    expect(formatCents(120050)).toBe("R$ 1.200,50");
    expect(formatCents(-3890)).toBe("-R$ 38,90");
  });
});

describe("splitInstallments", () => {
  it("divide igualmente quando exato", () => {
    expect(splitInstallments(60000, 6)).toEqual([10000, 10000, 10000, 10000, 10000, 10000]);
  });

  it("joga os centavos que sobram nas primeiras parcelas", () => {
    expect(splitInstallments(10000, 3)).toEqual([3334, 3333, 3333]);
  });

  it("rejeita número de parcelas inválido", () => {
    expect(() => splitInstallments(1000, 0)).toThrow();
  });
});
