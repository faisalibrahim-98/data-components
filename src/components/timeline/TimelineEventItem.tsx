import type { TimelineEvent } from '@/interfaces/timelineInterfaces';
import '@/components/timeline/TimelineEventItem.css';
import { Typography } from 'antd';
import React from 'react';

const { Text, Paragraph } = Typography;

interface TimelineEventItemProps {
  event: TimelineEvent;
  isFocused: boolean;
  onFocus: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  setRef: (element: HTMLButtonElement | null) => void;
}

const TimelineEventItem = ({
  event,
  isFocused,
  onFocus,
  onKeyDown,
  setRef
}: TimelineEventItemProps) => {
  return (
    <button
      ref={setRef}
      type="button"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      className={`t-event-button ${isFocused ? 't-event-button-active' : ''}`}
      aria-current={isFocused ? 'true' : undefined}
      aria-label={`${event.time}, ${event.title}, ${event.location}`}>
      <div className="t-event-content">
        <Text strong>{event.time}</Text>
        <Text strong>{event.title}</Text>
        <Text type="secondary">{event.location}</Text>
        <Paragraph className="t-event-description">{event.description}</Paragraph>
      </div>
    </button>
  );
};

export default TimelineEventItem;
