import { describe, expect, it } from "vitest";
import { fizzBuzzSingle, fizzBuzzRange } from "./fizzBuzzer.js";

describe("Fizz Buzz single", () => {
  it.each([
    { input: 1, expected: "1" },
    { input: 2, expected: "2" },
    { input: 3, expected: "Fizz" },
    { input: 5, expected: "Buzz" },
    { input: 6, expected: "Fizz" },
    { input: 10, expected: "Buzz" },
    { input: 15, expected: "FizzBuzz" },
  ])(`$input should return $expected`, ({ input, expected }) => {
    expect(fizzBuzzSingle(input)).toBe(expected);
  });
});

describe("Fizz Buzz range", () => {
  it.each([
    { start: 1, end: 1, expected: "1" },
    { start: 1, end: 2, expected: "1, 2" },
    { start: 1, end: 3, expected: "1, 2, Fizz" },
    { start: 1, end: 15, expected: "1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz" },
    { start: 3, end: 6, expected: "Fizz, 4, Buzz, Fizz" },
  ])(`$start - $end should return $expected`, ({ start, end, expected }) => {
    expect(fizzBuzzRange(start, end)).toBe(expected);
  });
});
