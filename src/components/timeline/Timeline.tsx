import { formatDayLabel, groupEventsByDay, isValidIndex } from '@/utils/timelineUtilities';
import TimelineEventItem from '@/components/timeline/TimelineEventItem';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Card, Col, Row, Timeline as TimelineAnt } from 'antd';
import type { EventType } from '@/interfaces/eventInterfaces';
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

  useEffect(() => {
    itemRefs.current[focusedGroupIndex]?.[focusedItemIndex]?.focus();
  }, [focusedGroupIndex, focusedItemIndex]);

  const setFocus = (groupIndex: number, itemIndex: number): void => {
    setFocusedGroupIndex(groupIndex);
    setFocusedItemIndex(itemIndex);
  };

  const clearFocus = (): void => {
    setFocusedGroupIndex(-1);
    setFocusedItemIndex(-1);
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
    const currentGroup = groupedEvents[focusedGroupIndex];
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
    <div className="t-wrapper">
      <Row gutter={[16, 16]}>
        {groupedEvents.map((group, groupIndex) => (
          <Col xs={24} md={12} lg={8} key={group.day}>
            <Card
              className="t-card"
              title={formatDayLabel(group.day)}
              aria-label={`Events for ${formatDayLabel(group.day)}`}
              tabIndex={0}>
              <TimelineAnt
                items={group.events.map((event, itemIndex) => ({
                  content: (
                    <TimelineEventItem
                      event={event}
                      isFocused={focusedGroupIndex === groupIndex && focusedItemIndex === itemIndex}
                      onBlur={clearFocus}
                      onFocus={() => setFocus(groupIndex, itemIndex)}
                      onKeyDown={handleKeyDown}
                      setRef={(element) => setItemRef(element, groupIndex, itemIndex)}
                      onEdit={editEvent}
                    />
                  )
                }))}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Timeline;
