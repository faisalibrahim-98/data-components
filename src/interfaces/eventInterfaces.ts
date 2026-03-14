import type { Rule } from 'antd/es/form';

export interface EventType {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export interface FieldConfig {
  label: string;
  name: keyof EventType;
  rules?: Rule[];
  placeholder?: string;
  maxLength?: number;
  type: 'input' | 'textarea';
  inputType?: 'text' | 'date' | 'time';
  rows?: number;
}

export interface GroupedEventType {
  day: string;
  events: EventType[];
}
