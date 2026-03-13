import Timeline from '@/components/timeline/Timeline';
import { mockTimelineData } from '@/data/timelineData';
import { Space, Typography } from 'antd';
import '@/pages/TimelinePage.css';

const { Title, Text } = Typography;

const TimelinePage = () => {
  return (
    <div className="tp-wrapper">
      <Title level={2}>Project Timeline</Title>

      <Space orientation="vertical">
        <Text type="secondary">
          Use Left and Right arrow keys to move from an event within a day to the next or prev one.
        </Text>
        <Text type="secondary">Use Up and Down to move between events within a day.</Text>
      </Space>

      <Timeline data={mockTimelineData} />
    </div>
  );
};
export default TimelinePage;
