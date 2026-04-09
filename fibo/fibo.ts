export const fibo = (index: number): number => {
  if (index <= 1) return index;
  return fibo(index - 1) + fibo(index - 2);
};