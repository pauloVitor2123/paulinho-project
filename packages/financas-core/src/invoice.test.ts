import { invoiceMonthFor, addMonths } from "./invoice";

describe("invoiceMonthFor", () => {
  it("compra antes do fechamento cai na fatura do mesmo mês", () => {
    expect(invoiceMonthFor("2026-12-05", 13)).toBe("2026-12");
  });

  it("compra no dia do fechamento ou depois vai para a fatura seguinte", () => {
    expect(invoiceMonthFor("2026-12-13", 13)).toBe("2027-01");
    expect(invoiceMonthFor("2026-12-20", 13)).toBe("2027-01");
  });

  it("fechamento depois do fim do mês usa o último dia", () => {
    expect(invoiceMonthFor("2027-02-27", 30)).toBe("2027-02");
    expect(invoiceMonthFor("2027-02-28", 30)).toBe("2027-03");
  });
});

describe("addMonths", () => {
  it("soma meses atravessando o ano", () => {
    expect(addMonths("2026-11", 3)).toBe("2027-02");
    expect(addMonths("2027-01", -1)).toBe("2026-12");
  });
});
