import { describe, expect, it } from "vitest";
import {
  checkCard,
  createCard,
  createCode,
  drawNumber,
  letterFor,
  normalizeCode,
  randomFraction,
  type Card,
} from "./bingo";

const card: Card = [
  [1, 16, 31, 46, 61],
  [2, 17, 32, 47, 62],
  [3, 18, null, 48, 63],
  [4, 19, 34, 49, 64],
  [5, 20, 35, 50, 65],
];

describe("letterFor", () => {
  it("maps each range of 15 numbers to a letter", () => {
    expect([1, 15, 16, 30, 31, 45, 46, 60, 61, 75].map(letterFor).join("")).toBe("BBIINNGGOO");
  });
});

describe("codes", () => {
  it("creates a 6 character code without ambiguous characters", () => {
    for (let i = 0; i < 200; i++) {
      expect(createCode(randomFraction)).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/);
    }
  });

  it("normalizes what the host types", () => {
    expect(normalizeCode(" abc-d23 ")).toBe("ABCD23");
  });

  it("rejects codes with the wrong size or ambiguous characters", () => {
    expect(normalizeCode("ABC")).toBeNull();
    expect(normalizeCode("ABCD10")).toBeNull();
    expect(normalizeCode("ABCD234")).toBeNull();
  });
});

describe("createCard", () => {
  it("returns the same card for the same code", () => {
    expect(createCard("ABCD23")).toEqual(createCard("ABCD23"));
    expect(createCard("ABCD23")).not.toEqual(createCard("ABCD24"));
  });

  it("keeps each column in its range, sorted, without repeats, with a free center", () => {
    for (let i = 0; i < 100; i++) {
      const generated = createCard(createCode(randomFraction));
      expect(generated).toHaveLength(5);
      expect(generated[2]?.[2]).toBeNull();

      for (let column = 0; column < 5; column++) {
        const values = generated
          .map((row) => row[column])
          .filter((value): value is number => typeof value === "number");
        expect(values).toHaveLength(column === 2 ? 4 : 5);
        expect(new Set(values).size).toBe(values.length);
        expect(values).toEqual([...values].sort((a, b) => a - b));
        expect(values.every((v) => v > column * 15 && v <= column * 15 + 15)).toBe(true);
      }
    }
  });
});

describe("drawNumber", () => {
  it("draws every number from 1 to 75 exactly once and then stops", () => {
    const drawn: number[] = [];
    for (let i = 0; i < 75; i++) {
      const next = drawNumber(drawn, randomFraction);
      expect(next).not.toBeNull();
      drawn.push(next as number);
    }
    expect([...drawn].sort((a, b) => a - b)).toEqual(Array.from({ length: 75 }, (_, i) => i + 1));
    expect(drawNumber(drawn, randomFraction)).toBeNull();
  });
});

describe("checkCard", () => {
  it("has no win and reports what is missing when nothing was drawn", () => {
    const result = checkCard(card, []);
    expect(result.wins).toEqual([]);
    expect(result.full).toBe(false);
    expect(result.missingForFull).toBe(24);
    expect(result.missingForLine).toBe(4);
  });

  it("detects a row", () => {
    expect(checkCard(card, [1, 16, 31, 46, 61]).wins).toEqual(["Linha 1"]);
  });

  it("detects a column that uses the free center", () => {
    expect(checkCard(card, [31, 32, 34, 35]).wins).toEqual(["Coluna N"]);
  });

  it("detects both diagonals", () => {
    expect(checkCard(card, [1, 17, 49, 65]).wins).toEqual(["Diagonal"]);
    expect(checkCard(card, [61, 47, 19, 5]).wins).toEqual(["Diagonal"]);
  });

  it("detects a full card", () => {
    const all = card.flat().filter((value): value is number => value !== null);
    const result = checkCard(card, all);
    expect(result.full).toBe(true);
    expect(result.missingForFull).toBe(0);
    expect(result.wins).toHaveLength(12);
  });
});
