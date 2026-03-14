import { Button, Flex, Space, Typography, Modal, Form, type AlertProps, Alert } from 'antd';
import type { FormValidationError } from '@/interfaces/formInterfaces';
import type { EventType } from '@/interfaces/eventInterfaces';
import EventForm from '@/components/eventForm/EventForm';
import { mockTimelineData } from '@/data/timelineData';
import Timeline from '@/components/timeline/Timeline';
import '@/pages/TimelinePage.css';
import { useState } from 'react';

const { Title, Text } = Typography;

const TimelinePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alert, setAlert] = useState<AlertProps>();
  const [form] = Form.useForm<EventType>();

  const showModal = (): void => {
    setIsModalOpen(true);
  };

  const handleOk = async (): Promise<void> => {
    try {
      const values = await form.validateFields();

      const payload = {
        title: values.title,
        date: values.date,
        time: values.time,
        location: values.location,
        description: values.description
      };

      console.log('Saved event:', payload);
      setAlert({ type: 'success', title: 'Event saved successfully.' });

      form.resetFields();
      setIsModalOpen(false);
    } catch (error: unknown) {
      setAlert({ type: 'error', title: 'Plase fill all required fields' });

      const formError = error as FormValidationError;
      console.log('Validation failed', error);

      const firstField = formError.errorFields[0].name;
      if (firstField) form.scrollToField(firstField, { focus: true });
    }
  };

  const handleCancel = (): void => {
    form.resetFields();
    setIsModalOpen(false);
    setAlert(undefined);
  };

  return (
    <div className="tp-wrapper">
      <Title>Project Timeline</Title>

      <Flex justify="space-between">
        <Space orientation="vertical">
          <Text type="secondary">
            Use Left and Right arrow keys to move from an event within a day to the next or prev
            one.
          </Text>
          <Text type="secondary">Use Up and Down to move between events within a day.</Text>
        </Space>
        <Space orientation="vertical">
          <Button type="primary" onClick={showModal}>
            New Event
          </Button>
        </Space>
      </Flex>

      <Timeline data={mockTimelineData} />

      <Modal
        title="Add / Edit Event"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}>
        {alert ? (
          <Alert className="tp-alert" type={alert.type} title={alert.title} showIcon />
        ) : null}
        <EventForm form={form} />
      </Modal>
    </div>
  );
};
export default TimelinePage;
