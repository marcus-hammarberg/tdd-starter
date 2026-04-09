import { describe, it, expect } from "vitest";
import { fibo } from "./fibo.js";

// 0, 1, 1, 2, 3, 5, 8, 13
describe("The Fibonacci sequence", () => {
  it.each([
    { index: 0, expected: 0 },
    { index: 1, expected: 1 },
    { index: 2, expected: 1 },
    { index: 3, expected: 2 },
    { index: 4, expected: 3 },
    { index: 5, expected: 5 },
    { index: 6, expected: 8 },
    { index: 7, expected: 13 },
    { index: 15, expected: 610 },
  ])(
    "fibo($index) -> $expected",
    ({ index, expected }: { index: number; expected: number }) => {
      expect(fibo(index)).toBe(expected);
    },
  );
  it("index 0 -> 0", () => expect(fibo(0)).toBe(0));
  it("index 1 -> 1", () => expect(fibo(1)).toBe(1));
  it("index 2 -> 1", () => expect(fibo(2)).toBe(1));
  it("index 3 -> 2", () => expect(fibo(3)).toBe(2));
  it("index 4 -> 3", () => expect(fibo(4)).toBe(3));
  it("index 5 -> 5", () => expect(fibo(5)).toBe(5));
  it("index 6 -> 8", () => expect(fibo(6)).toBe(8));
  it("index 7 -> 13", () => expect(fibo(7)).toBe(13));
  it("index 15 -> 610", () => expect(fibo(15)).toBe(610));
});
