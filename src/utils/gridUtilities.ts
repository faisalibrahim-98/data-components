import type { EventType } from '@/interfaces/eventInterfaces';

export const stringSorter =
  (key: keyof EventType) =>
  (a: EventType, b: EventType): number => {
    const valueA = String(a[key]);
    const valueB = String(b[key]);
    return valueA.localeCompare(valueB, undefined, { numeric: true });
  };

export const capitalize = (value: string): string => value[0].toUpperCase() + value.slice(1);
