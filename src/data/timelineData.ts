import type { TimelineEvent } from '@/interfaces/timelineInterfaces';

export const mockTimelineData: TimelineEvent[] = [
  {
    id: 'evt-1',
    title: 'Sprint Planning',
    description: 'Plan tasks for the next sprint with the product team.',
    date: '2026-03-15',
    time: '09:00',
    location: 'Meeting Room A'
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    description: 'Review updated UI designs for the dashboard.',
    date: '2026-03-15',
    time: '11:00',
    location: 'Zoom'
  },
  {
    id: 'evt-3',
    title: 'Lunch with Client',
    description: 'Discuss milestone progress and next steps.',
    date: '2026-03-15',
    time: '13:00',
    location: 'Canary Wharf'
  },
  {
    id: 'evt-4',
    title: 'Frontend Sync',
    description: 'Team sync on component work and blockers.',
    date: '2026-03-16',
    time: '10:00',
    location: 'Slack Huddle'
  },
  {
    id: 'evt-5',
    title: 'API Contract Review',
    description: 'Check payload structure and edge cases.',
    date: '2026-03-16',
    time: '14:30',
    location: 'Meeting Room C'
  },
  {
    id: 'evt-6',
    title: 'Accessibility QA',
    description: 'Test keyboard navigation and screen-reader support.',
    date: '2026-03-17',
    time: '09:30',
    location: 'Lab 2'
  },
  {
    id: 'evt-7',
    title: 'Release Prep',
    description: 'Validate release checklist before deployment.',
    date: '2026-03-17',
    time: '15:00',
    location: 'Zoom'
  },
  {
    id: 'evt-8',
    title: 'Retrospective',
    description: 'Discuss what went well and what to improve.',
    date: '2026-03-18',
    time: '16:00',
    location: 'Meeting Room B'
  }
];
