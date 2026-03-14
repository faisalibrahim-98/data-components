import { mockEventsData } from '@/data/mockData';
import Grid from '@/components/grid/Grid';
import { Card } from 'antd';
import '@/pages/GridPage.css';

export const GridPage = () => {
  return (
    <div className="gp-wrapper">
      <Card className="gp-card">
        <Grid data={mockEventsData} isLoading={false} />
      </Card>
    </div>
  );
};
