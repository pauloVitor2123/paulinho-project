import { todayInSaoPaulo } from "./today";

describe("todayInSaoPaulo", () => {
  it("usa o fuso de São Paulo, não UTC", () => {
    expect(todayInSaoPaulo(new Date("2026-12-09T02:30:00Z"))).toBe("2026-12-08");
    expect(todayInSaoPaulo(new Date("2026-12-09T03:30:00Z"))).toBe("2026-12-09");
  });
});
