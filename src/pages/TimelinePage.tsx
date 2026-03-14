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
  const [selectedEvent, setSelectedEvent] = useState<EventType | undefined>();
  const [alert, setAlert] = useState<AlertProps>();
  const [form] = Form.useForm<EventType>();
  const [modalTile, setModalTitle] = useState<string>('Add Event');

  const handleAddEvent = () => {
    setModalTitle('Add Event');
    setSelectedEvent(undefined);
    setIsModalOpen(true);
  };

  const handleEditEvent = (event: EventType) => {
    setModalTitle('Edit Event');
    setSelectedEvent(event);

    form.setFieldsValue({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description
    });

    setIsModalOpen(true);
  };

  const handleCancel = (): void => {
    form.resetFields();
    setSelectedEvent(undefined);
    setIsModalOpen(false);
    setTimeout(() => setAlert(undefined), 3000);
  };

  const handleOk = async (): Promise<void> => {
    try {
      const values = await form.validateFields();

      if (selectedEvent) {
        setEvents((previousEvents) =>
          previousEvents.map((event) =>
            event.id === selectedEvent.id
              ? {
                  ...event,
                  ...values
                }
              : event
          )
        );
        setAlert({ type: 'success', title: 'Event successfully updated' });
      } else {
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
        setAlert({ type: 'success', title: 'Event successfully added' });
      }

      handleCancel();
    } catch (error: unknown) {
      const formError = error as FormValidationError;

      const firstField = formError.errorFields[0].name;
      if (firstField) form.scrollToField(firstField, { focus: true });
    }
  };

  return (
    <div className="tp-wrapper">
      {alert ? <Alert className="tp-alert" type={alert.type} title={alert.title} showIcon /> : null}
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
          <Button type="primary" onClick={handleAddEvent}>
            New Event
          </Button>
        </Space>
      </Flex>

      <Timeline data={events} editEvent={handleEditEvent} />

      <Modal
        title={modalTile}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}>
        <EventForm form={form} />
      </Modal>
    </div>
  );
};
export default TimelinePage;
