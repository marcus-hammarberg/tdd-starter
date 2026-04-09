const isFizz = (num: number): boolean => num % 3 === 0;
const isBuzz = (num: number): boolean => num % 5 === 0;
const isFizzBuzz = (num: number): boolean => isFizz(num) && isBuzz(num);
const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, k) => k + start);

export const fizzBuzzSingle = (num: number): string => {
  if (isFizzBuzz(num)) return "FizzBuzz";
  if (isFizz(num)) return "Fizz";
  if (isBuzz(num)) return "Buzz";
  return num.toString();
};


export const fizzBuzzRange = (start: number, end: number): string => {
  return range(start, end).map(fizzBuzzSingle).join(", ");
};

