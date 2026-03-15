import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { EventType } from '@/interfaces/eventInterfaces';
import { storeEventsData } from '@/store/event.slice';
import { mockEventsData } from '@/data/mockData';
import { useEffect, useState } from 'react';

interface UseEventsDataResult {
  data: EventType[];
  isLoading: boolean;
  isError: boolean;
}

/**
 * Loads and returns event data from the store, populating it with mock data
 * when no events are available.
 *
 * Exposes loading and error state for consumers while keeping the data-loading
 * logic encapsulated inside a reusable hook.
 *
 * @returns The current event data along with loading and error state.
 */
export const useEventsData = (): UseEventsDataResult => {
  const data = useAppSelector((state) => state.events.eventData);
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const loadEvents = async (): Promise<void> => {
      if (data.length) return;

      setIsLoading(true);
      setIsError(false);

      try {
        // API call can be placed here. But since none. Assume
        dispatch(storeEventsData(mockEventsData));
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, [data.length, dispatch]);

  return {
    data,
    isLoading,
    isError
  };
};
