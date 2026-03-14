import { mockEventsData } from '@/data/mockData';
import Grid from '@/components/grid/Grid';
import { Card, Result } from 'antd';
import '@/pages/GridPage.css';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useEffect, useState } from 'react';
import { storeEventsData } from '@/store/event.slice';

export const GridPage = () => {
  const data = useAppSelector((state) => state.events.eventData);
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const loadEvents = async (): Promise<void> => {
      if (data.length) return;

      setIsLoading(true);

      try {
        // API call to be placed here. Since there is none. Leaving this here as a comment.
        dispatch(storeEventsData(mockEventsData));
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadEvents();
  }, [data, dispatch]);

  return (
    <div className="gp-wrapper">
      <Card className="gp-card">
        {isError && <Result status="error" title="Something went wrong" />}

        {!isError && <Grid data={data} isLoading={isLoading} />}
      </Card>
    </div>
  );
};
