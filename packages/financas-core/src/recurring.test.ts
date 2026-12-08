import { recurringDueOn } from "./recurring";

const items = [
  { id: "jg-5", dayOfMonth: 5, active: true },
  { id: "aluguel", dayOfMonth: 15, active: true },
  { id: "repasse", dayOfMonth: 1, active: false },
  { id: "dia-31", dayOfMonth: 31, active: true },
];

describe("recurringDueOn", () => {
  it("retorna os ativos do dia", () => {
    expect(recurringDueOn(items, "2026-12-15").map((i) => i.id)).toEqual(["aluguel"]);
  });

  it("ignora inativos", () => {
    expect(recurringDueOn(items, "2026-12-01")).toEqual([]);
  });

  it("dia que não existe no mês cai no último dia", () => {
    expect(recurringDueOn(items, "2027-02-28").map((i) => i.id)).toEqual(["dia-31"]);
    expect(recurringDueOn(items, "2026-12-30")).toEqual([]);
  });
});
