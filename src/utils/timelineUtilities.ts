import type { GroupedTimeline, TimelineEvent } from '@/interfaces/timelineInterfaces';

export const formatDayLabel = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};

export const sortEvents = (events: TimelineEvent[]): TimelineEvent[] => {
  const eventsCopy = [...events];

  const sortFunction = (a: TimelineEvent, b: TimelineEvent) => {
    const aDateTime = new Date(`${a.date}T${a.time}`);
    const bDateTime = new Date(`${b.date}T${b.time}`);
    return aDateTime.getTime() - bDateTime.getTime();
  };

  return eventsCopy.sort(sortFunction);
};

export const groupEventsByDay = (events: TimelineEvent[]): GroupedTimeline[] => {
  const grouped = new Map<string, TimelineEvent[]>();

  for (const event of events) {
    if (!grouped.has(event.date)) grouped.set(event.date, []);

    grouped.get(event.date)!.push(event);
  }

  const groupedArrayCopy = [...grouped.entries()];

  const sortFunction = (
    [firstDay]: [string, TimelineEvent[]],
    [secondDay]: [string, TimelineEvent[]]
  ): number => new Date(firstDay).getTime() - new Date(secondDay).getTime();

  const mapperFunction = ([day, events]: [string, TimelineEvent[]]): GroupedTimeline => {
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
