export const daysOldHardDependency = (dateToCheck: Date) => {
  const now = new Date();

  const oneDay = 1000 * 60 * 60 * 24;
  const diffInTime = now.getTime() - dateToCheck.getTime();
  const diffInDays = Math.round(diffInTime / oneDay);

  return diffInDays;
}

export const daysOld = (dateToCheck: Date, now: Date) => {
  const oneDay = 1000 * 60 * 60 * 24;
  const diffInTime = now.getTime() - dateToCheck.getTime();
  const diffInDays = Math.round(diffInTime / oneDay);

  return diffInDays;
}