/**
 * Validates whether a string can be parsed into a valid JavaScript date.
 *
 * @param value - The date string to validate.
 * @returns `true` if the value represents a valid date, otherwise `false`.
 */
export const isValidDate = (value: string): boolean => {
  if (!value) return false;

  const parsedDate = new Date(value);
  return !Number.isNaN(parsedDate.getTime());
};
