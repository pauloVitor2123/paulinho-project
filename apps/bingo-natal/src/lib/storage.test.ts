import { describe, expect, it } from "vitest";
import { parseNumbers } from "./storage";

describe("parseNumbers", () => {
  it("returns an empty list for missing or broken data", () => {
    expect(parseNumbers(null)).toEqual([]);
    expect(parseNumbers("{oops")).toEqual([]);
    expect(parseNumbers('{"a":1}')).toEqual([]);
  });

  it("keeps only unique bingo numbers, in order", () => {
    expect(parseNumbers('[7, 7, 0, 76, "3", 2.5, 75]')).toEqual([7, 75]);
  });
});
