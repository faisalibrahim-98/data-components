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

/**
 * Renders events grouped by day in a keyboard-navigable timeline layout.
 *
 * Supports moving focus between groups and items with arrow keys and
 * allows editing individual events from the timeline.
 *
 * @param props - The component props.
 * @param props.data - Event records displayed in the timeline.
 * @param props.editEvent - Callback triggered when an event edit is requested.
 * @returns The grouped timeline UI.
 */
const Timeline = ({ data, editEvent }: TimelineProps) => {
  const groupedEvents = useMemo(() => groupEventsByDay(data), [data]);

  const [focusedGroupIndex, setFocusedGroupIndex] = useState<number>(0);
  const [focusedItemIndex, setFocusedItemIndex] = useState<number>(0);

  const itemRefs = useRef<(HTMLButtonElement | null)[][]>([]);

  useEffect(() => {
    itemRefs.current[focusedGroupIndex]?.[focusedItemIndex]?.focus();
  }, [focusedGroupIndex, focusedItemIndex]);

  /**
   * Sets the currently focused timeline group and item index.
   */
  const setFocus = (groupIndex: number, itemIndex: number): void => {
    setFocusedGroupIndex(groupIndex);
    setFocusedItemIndex(itemIndex);
  };

  /**
   * Clears the current timeline focus state.
   */
  const clearFocus = (): void => {
    setFocusedGroupIndex(-1);
    setFocusedItemIndex(-1);
  };

  /**
   * Moves focus horizontally to another event group while preserving the
   * current item index where possible.
   */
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

  /**
   * Moves focus vertically to another item within the current group.
   */
  const moveToItem = (nextItemIndex: number): void => {
    const currentGroup = groupedEvents[focusedGroupIndex];
    if (!currentGroup) return;

    const maxItemIndex = currentGroup.events.length - 1;

    if (!isValidIndex(nextItemIndex, maxItemIndex)) return;

    setFocusedItemIndex(nextItemIndex);
  };

  /**
   * Stores button element refs so focus can be moved programmatically.
   */
  const setItemRef = (
    element: HTMLButtonElement | null,
    groupIndex: number,
    itemIndex: number
  ): void => {
    if (!itemRefs.current[groupIndex]) itemRefs.current[groupIndex] = [];

    itemRefs.current[groupIndex][itemIndex] = element;
  };

  /**
   * Handles keyboard navigation between timeline groups and items.
   *
   * Supported keys:
   * - ArrowLeft: previous group
   * - ArrowRight: next group
   * - ArrowUp: previous item
   * - ArrowDown: next item
   */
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
