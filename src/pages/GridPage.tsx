import { useEventsData } from '@/hooks/useEventsData';
import Grid from '@/components/grid/Grid';
import { Card, Result } from 'antd';
import '@/pages/GridPage.css';

export const GridPage = () => {
  const { data, isLoading, isError } = useEventsData();

  return (
    <div className="gp-wrapper">
      <Card className="gp-card">
        {isError && <Result status="error" title="Something went wrong" />}

        {!isError && <Grid data={data} isLoading={isLoading} />}
      </Card>
    </div>
  );
};
