import type { EventType } from '@/interfaces/eventInterfaces';
import { formatDayLabel } from '@/utils/timelineUtilities';
import '@/components/timeline/TimelineEventItem.css';
import Paragraph from 'antd/es/typography/Paragraph';
import { EditOutlined } from '@ant-design/icons';
import { type KeyboardEvent } from 'react';
import Text from 'antd/es/typography/Text';

interface TimelineEventItemProps {
  event: EventType;
  isFocused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  setRef: (element: HTMLButtonElement | null) => void;
  onEdit: (event: EventType) => void;
}

/**
 * Renders a single event item within the timeline.
 *
 * The component is keyboard-focusable and accessible, announcing
 * event details to screen readers and supporting navigation through
 * the parent timeline component.
 *
 * @param props - The component props.
 * @param props.event - The event data displayed in the timeline item.
 * @param props.isFocused - Whether this item is currently focused.
 * @param props.onFocus - Handler triggered when the item receives focus.
 * @param props.onBlur - Handler triggered when the item loses focus.
 * @param props.onKeyDown - Keyboard handler for timeline navigation.
 * @param props.setRef - Ref callback used for managing focus programmatically.
 * @param props.onEdit - Callback triggered when the edit icon is clicked.
 * @returns A focusable timeline event item.
 */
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
