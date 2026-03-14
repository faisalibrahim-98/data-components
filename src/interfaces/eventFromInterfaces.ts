import type { InternalNamePath } from 'antd/es/form/interface';

export interface FormEvent {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export interface ErrorField {
  name: InternalNamePath;
  errors: string[];
}
