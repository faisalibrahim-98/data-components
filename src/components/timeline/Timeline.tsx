import { formatDayLabel, groupEventsByDay, isValidIndex } from '@/utils/timelineUtilities';
import TimelineEventItem from '@/components/timeline/TimelineEventItem';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { EventType } from '@/interfaces/eventInterfaces';
import { Card, Col, Row, Timeline as TimelineAnt } from 'antd';
import '@/components/timeline/Timeline.css';

interface TimelineProps {
  data: EventType[];
  editEvent: (event: EventType) => void;
}

const Timeline = ({ data, editEvent }: TimelineProps) => {
  const groupedEvents = useMemo(() => groupEventsByDay(data), [data]);

  const [focusedGroupIndex, setFocusedGroupIndex] = useState<number>(0);
  const [focusedItemIndex, setFocusedItemIndex] = useState<number>(0);

  const itemRefs = useRef<(HTMLButtonElement | null)[][]>([]);

  const currentGroup = groupedEvents[focusedGroupIndex];
  const currentItem = currentGroup?.events[focusedItemIndex];

  const announcement =
    currentGroup && currentItem
      ? `${formatDayLabel(currentGroup.day)}. Event ${focusedItemIndex + 1} of ${
          currentGroup.events.length
        }. ${currentItem.time}, ${currentItem.title}, ${currentItem.location}.`
      : '';

  useEffect(() => {
    itemRefs.current[focusedGroupIndex]?.[focusedItemIndex]?.focus();
  }, [focusedGroupIndex, focusedItemIndex]);

  const setFocus = (groupIndex: number, itemIndex: number): void => {
    setFocusedGroupIndex(groupIndex);
    setFocusedItemIndex(itemIndex);
  };

  const moveToGroup = (nextGroupIndex: number): void => {
    if (!groupedEvents.length) return;

    const maxGroupIndex = groupedEvents.length - 1;

    if (!isValidIndex(nextGroupIndex, maxGroupIndex)) return;

    const maxItemIndex = groupedEvents[nextGroupIndex].events.length - 1;
    let nextItemIndex = focusedItemIndex;

    if (!isValidIndex(nextItemIndex, maxItemIndex)) {
      nextItemIndex = maxItemIndex;
    }

    setFocus(nextGroupIndex, nextItemIndex);
  };

  const moveToItem = (nextItemIndex: number): void => {
    if (!currentGroup) return;

    const maxItemIndex = currentGroup.events.length - 1;

    if (!isValidIndex(nextItemIndex, maxItemIndex)) return;

    setFocusedItemIndex(nextItemIndex);
  };

  const setItemRef = (
    element: HTMLButtonElement | null,
    groupIndex: number,
    itemIndex: number
  ): void => {
    if (!itemRefs.current[groupIndex]) itemRefs.current[groupIndex] = [];

    itemRefs.current[groupIndex][itemIndex] = element;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        moveToGroup(focusedGroupIndex - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        moveToGroup(focusedGroupIndex + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveToItem(focusedItemIndex - 1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveToItem(focusedItemIndex + 1);
        break;
      default:
        break;
    }
  };

  return (
    <section className="t-wrapper" aria-labelledby="timeline-heading">
      <div className="t-sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Row gutter={[16, 16]}>
        {groupedEvents.map((group, groupIndex) => (
          <Col xs={24} md={12} lg={8} key={group.day}>
            <Card
              className="t-card"
              title={formatDayLabel(group.day)}
              aria-label={`Events for ${formatDayLabel(group.day)}`}>
              <TimelineAnt
                items={group.events.map((event, itemIndex) => {
                  const isFocused =
                    focusedGroupIndex === groupIndex && focusedItemIndex === itemIndex;

                  return {
                    content: (
                      <TimelineEventItem
                        event={event}
                        isFocused={isFocused}
                        onFocus={() => setFocus(groupIndex, itemIndex)}
                        onKeyDown={handleKeyDown}
                        setRef={(element) => setItemRef(element, groupIndex, itemIndex)}
                        onEdit={editEvent}
                      />
                    )
                  };
                })}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default Timeline;
