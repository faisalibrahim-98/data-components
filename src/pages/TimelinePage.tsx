import { Button, Flex, Space, Typography, Modal, Form, type AlertProps, Alert } from 'antd';
import type { FormValidationError } from '@/interfaces/formInterfaces';
import { generateNextEventId } from '@/utils/timelineUtilities';
import type { EventType } from '@/interfaces/eventInterfaces';
import EventForm from '@/components/eventForm/EventForm';
import Timeline from '@/components/timeline/Timeline';
import { mockEventsData } from '@/data/mockData';
import '@/pages/TimelinePage.css';
import { useState } from 'react';

const { Title, Text } = Typography;

const TimelinePage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [events, setEvents] = useState<EventType[]>(mockEventsData);
  const [alert, setAlert] = useState<AlertProps>();
  const [form] = Form.useForm<EventType>();

  const showModal = (): void => {
    setIsModalOpen(true);
  };

  const handleOk = async (): Promise<void> => {
    try {
      const values = await form.validateFields();
      const lastItemID = mockEventsData.at(-1)?.id ?? '';

      const newEvent = {
        id: generateNextEventId(lastItemID),
        title: values.title,
        date: values.date ?? '',
        time: values.time ?? '',
        location: values.location ?? '',
        description: values.description ?? ''
      };

      setEvents((prev) => [...prev, newEvent]);
      setAlert({ type: 'success', title: 'Event saved successfully.' });

      form.resetFields();
      setIsModalOpen(false);
    } catch (error: unknown) {
      const formError = error as FormValidationError;
      setAlert({ type: 'error', title: formError.message });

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

      <Timeline data={events} />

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
