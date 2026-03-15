import type { EventType } from '@/interfaces/eventInterfaces';
import { formatDayLabel } from '@/utils/timelineUtilities';
import '@/components/timeline/TimelineEventItem.css';
import { EditOutlined } from '@ant-design/icons';
import { type KeyboardEvent } from 'react';
import { Typography } from 'antd';

const { Text, Paragraph } = Typography;

interface TimelineEventItemProps {
  event: EventType;
  isFocused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  setRef: (element: HTMLButtonElement | null) => void;
  onEdit: (event: EventType) => void;
}

const TimelineEventItem = ({
  event,
  isFocused,
  onFocus,
  onBlur,
  onKeyDown,
  setRef,
  onEdit
}: TimelineEventItemProps) => {
  return (
    <button
      ref={setRef}
      type="button"
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      className="tei-event-button"
      aria-current={isFocused ? 'true' : undefined}
      aria-label={`${formatDayLabel(event.date) + ', '}${event.time}, ${event.title}, ${event.location}`}>
      <EditOutlined
        className="tei-edit"
        onClick={(eventObject) => {
          eventObject.stopPropagation();
          onEdit(event);
        }}
      />
      <div className="tei-event-content">
        <Text strong>{event.time}</Text>
        <Text strong>{event.title}</Text>
        <Text type="secondary">{event.location}</Text>
        <Paragraph className="tei-event-description">{event.description}</Paragraph>
      </div>
    </button>
  );
};

export default TimelineEventItem;
