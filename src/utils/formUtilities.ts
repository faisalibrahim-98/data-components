export const isValidDate = (value: string): boolean => {
  if (!value) return false;

  const parsedDate = new Date(value);
  return !Number.isNaN(parsedDate.getTime());
};
