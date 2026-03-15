import { useEventsData } from '@/hooks/useEventsData';
import Title from 'antd/es/typography/Title';
import Grid from '@/components/grid/Grid';
import { Card, Result } from 'antd';
import '@/pages/GridPage.css';

/**
 * Page component displaying the event data grid.
 *
 * Fetches event data through the `useEventsData` hook and renders
 * the grid along with loading and error states.
 *
 * @returns The grid page layout.
 */
export const GridPage = () => {
  const { data, isLoading, isError } = useEventsData();

  return (
    <div className="gp-wrapper">
      <Card className="gp-card">
        <Title className="gp-title">Grid Page</Title>

        {isError && <Result status="error" title="Something went wrong" />}

        {!isError && <Grid data={data} isLoading={isLoading} />}
      </Card>
    </div>
  );
};
