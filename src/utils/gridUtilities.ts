import type { EventType } from '@/interfaces/eventInterfaces';

/**
 * Creates a string-based sorter function for Ant Design table columns.
 *
 * Uses locale-aware comparison with numeric sorting enabled to ensure
 * values such as "evt-2" sort correctly before "evt-10".
 *
 * @param key - The event object key used for sorting.
 * @returns A comparator function compatible with Ant Design table sorting.
 */
export const stringSorter =
  (key: keyof EventType) =>
  (a: EventType, b: EventType): number => {
    const valueA = String(a[key]);
    const valueB = String(b[key]);
    return valueA.localeCompare(valueB, undefined, { numeric: true });
  };

/**
 * Capitalizes the first character of a string.
 *
 * @param value - The string to transform.
 * @returns The string with its first character capitalized.
 */
export const capitalize = (value: string): string => value[0].toUpperCase() + value.slice(1);
