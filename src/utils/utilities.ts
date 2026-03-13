import type { Product } from '@/interfaces/gridInterfaces';

export const stringSorter = (key: keyof Product) => (a: Product, b: Product) => {
  const valueA = String(a[key] ?? '');
  const valueB = String(b[key] ?? '');
  return valueA.localeCompare(valueB);
};

export const numberSorter = (key: keyof Product) => (a: Product, b: Product) => {
  const valueA = Number(a[key] ?? 0);
  const valueB = Number(b[key] ?? 0);
  return valueA - valueB;
};
