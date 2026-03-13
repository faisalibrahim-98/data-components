import { mockProductData } from '@/data/gridData';
import Grid from '@/components/grid/Grid';
import { Card } from 'antd';
import '@/pages/GridPage.css';

export const GridPage = () => {
  return (
    <div className="gp-wrapper">
      <Card className="gp-card">
        <Grid data={mockProductData} isLoading={false} />
      </Card>
    </div>
  );
};
