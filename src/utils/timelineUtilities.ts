import type { EventType, GroupedEventType } from '@/interfaces/eventInterfaces';

export const formatDayLabel = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

export const sortEvents = (events: EventType[]): EventType[] => {
  const eventsCopy = [...events];

  const sortFunction = (a: EventType, b: EventType) => {
    const aDateTime = new Date(`${a.date}T${a.time}`);
    const bDateTime = new Date(`${b.date}T${b.time}`);
    return aDateTime.getTime() - bDateTime.getTime();
  };

  return eventsCopy.sort(sortFunction);
};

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

export const isValidIndex = (index: number, max: number): boolean => {
  return index >= 0 && index <= max;
};

export const generateNextEventId = (lastItem: string): string => {
  const lastId = lastItem.split('-')[1];
  const newId = Number(lastId) + 1;

  return `evt-${newId}`;
};

export const createNewEvent = (lastItemId: string, values: EventType) => ({
  id: generateNextEventId(lastItemId),
  title: values.title,
  date: values.date ?? '',
  time: values.time ?? '',
  location: values.location ?? '',
  description: values.description ?? ''
});
