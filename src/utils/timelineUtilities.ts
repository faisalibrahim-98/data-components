import type { EventType, GroupedEventType } from '@/interfaces/eventInterfaces';

/**
 * Formats a date string into a readable day label.
 *
 * @param dateString - The ISO date string.
 * @returns A formatted label such as "Monday, 1 January 2025".
 */
export const formatDayLabel = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

/**
 * Sorts events chronologically by combining their date and time values.
 *
 * @param events - The list of events to sort.
 * @returns A new array of events sorted by date and time.
 */
export const sortEvents = (events: EventType[]): EventType[] => {
  const eventsCopy = [...events];

  const sortFunction = (a: EventType, b: EventType) => {
    const aDateTime = new Date(`${a.date}T${a.time}`);
    const bDateTime = new Date(`${b.date}T${b.time}`);
    return aDateTime.getTime() - bDateTime.getTime();
  };

  return eventsCopy.sort(sortFunction);
};

/**
 * Groups events by day and sorts both the groups and the events within them.
 *
 * @param events - The list of events to group.
 * @returns An array of grouped events ordered by day.
 */
export const groupEventsByDay = (events: EventType[]): GroupedEventType[] => {
  const grouped = new Map<string, EventType[]>();

  for (const event of events) {
    if (!grouped.has(event.date)) grouped.set(event.date, []);

    grouped.get(event.date)!.push(event);
  }

  const groupedArrayCopy = [...grouped.entries()];

  const sortFunction = (
    [firstDay]: [string, EventType[]],
    [secondDay]: [string, EventType[]]
  ): number => new Date(firstDay).getTime() - new Date(secondDay).getTime();

  const mapperFunction = ([day, events]: [string, EventType[]]): GroupedEventType => {
    return {
      day,
      events: sortEvents(events)
    };
  };

  return groupedArrayCopy.sort(sortFunction).map(mapperFunction);
};

/**
 * Checks whether a numeric index is within a valid range.
 *
 * @param index - The index to validate.
 * @param max - The maximum allowed index.
 * @returns `true` if the index is within range.
 */
export const isValidIndex = (index: number, max: number): boolean => {
  return index >= 0 && index <= max;
};

/**
 * Generates the next sequential event id based on the last id.
 *
 * @param lastItem - The last event id in the sequence.
 * @returns A new event id.
 */
export const generateNextEventId = (lastItem: string): string => {
  const lastId = lastItem.split('-')[1];
  const newId = Number(lastId) + 1;

  return `evt-${newId}`;
};

/**
 * Creates a new event object using form values and a generated id.
 *
 * @param lastItemId - The last event id used for generating the next id.
 * @param values - The form values used to populate the event.
 * @returns A new event object.
 */
export const createNewEvent = (lastItemId: string, values: EventType) => ({
  id: generateNextEventId(lastItemId),
  title: values.title,
  date: values.date ?? '',
  time: values.time ?? '',
  location: values.location ?? '',
  description: values.description ?? ''
});
