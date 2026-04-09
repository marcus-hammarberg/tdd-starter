import { describe, it, expect } from "vitest";
import { fizzBuzzRange, fizzBuzzSingle } from "./fizz.js";

describe("FizzBuzz single number", () => {
  it("0 return ''", () => {
    expect(fizzBuzzSingle(0)).toBe("");
  });
  it("1 return '1'", () => {
    expect(fizzBuzzSingle(1)).toBe("1");
  });
  it("divisible by 3 return 'Fizz'", () => {
    expect(fizzBuzzSingle(3)).toBe("Fizz");
    expect(fizzBuzzSingle(6)).toBe("Fizz");
  });
  it("divisible by 5 return 'Buzz'", () => {
    expect(fizzBuzzSingle(5)).toBe("Buzz");
    expect(fizzBuzzSingle(10)).toBe("Buzz");
  });
  it("divisible with both 3 and 5 return 'FizzBuzz'", () => {
    expect(fizzBuzzSingle(15)).toBe("FizzBuzz");
  });
});

describe("FizzBuzz range", () => {
  it("1 to 1 return '1'", () => {
    expect(fizzBuzzRange(1, 1)).toBe("1");
  });
  it("1 to 2 return '1, 2'", () => {
    expect(fizzBuzzRange(1, 2)).toBe("1, 2");
  });
  it("1 to 3 return '1, 2, Fizz'", () => {
    expect(fizzBuzzRange(1, 3)).toBe("1, 2, Fizz");
  });
  it("1 to 15 return '1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz'", () => {
    expect(fizzBuzzRange(1, 15)).toBe("1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz");
  });
  it("1 to 150 return 'the correct string'", () => {
    expect(fizzBuzzRange(1, 150)).toBe("1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz, 16, 17, Fizz, 19, Buzz, Fizz, 22, 23, Fizz, Buzz, 26, Fizz, 28, 29, FizzBuzz, 31, 32, Fizz, 34, Buzz, Fizz, 37, 38, Fizz, Buzz, 41, Fizz, 43, 44, FizzBuzz, 46, 47, Fizz, 49, Buzz, Fizz, 52, 53, Fizz, Buzz, 56, Fizz, 58, 59, FizzBuzz, 61, 62, Fizz, 64, Buzz, Fizz, 67, 68, Fizz, Buzz, 71, Fizz, 73, 74, FizzBuzz, 76, 77, Fizz, 79, Buzz, Fizz, 82, 83, Fizz, Buzz, 86, Fizz, 88, 89, FizzBuzz, 91, 92, Fizz, 94, Buzz, Fizz, 97, 98, Fizz, Buzz, 101, Fizz, 103, 104, FizzBuzz, 106, 107, Fizz, 109, Buzz, Fizz, 112, 113, Fizz, Buzz, 116, Fizz, 118, 119, FizzBuzz, 121, 122, Fizz, 124, Buzz, Fizz, 127, 128, Fizz, Buzz, 131, Fizz, 133, 134, FizzBuzz, 136, 137, Fizz, 139, Buzz, Fizz, 142, 143, Fizz, Buzz, 146, Fizz, 148, 149, FizzBuzz");
  });
});
