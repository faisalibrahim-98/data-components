export interface TimelineEvent {
  id?: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export interface GroupedTimeline {
  day: string;
  events: TimelineEvent[];
}
