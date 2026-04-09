const isFizz = (num:number):boolean => num % 3 ===0;
const isBuzz = (num:number):boolean => num % 5 ===0;

export const fizzBuzzSingle = (num: number): string => {
  if (num === 0) return "";
  if (num % 3 === 0 && num % 5 === 0) return "FizzBuzz";
  if (isFizz(num)) return "Fizz";
  if (num % 5 === 0) return "Buzz";
  return num.toString();
};

export const fizzBuzzRange = (start: number, stop: number): string => {
  if (start === stop) return fizzBuzzSingle(start);
  const result = [];
  for (let i = start; i <= stop; i++) {
    result.push(fizzBuzzSingle(i));
  }
  return result.join(", ");
};
