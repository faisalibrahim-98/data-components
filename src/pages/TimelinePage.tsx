import { Button, Flex, Space, Typography, Modal, Form, type AlertProps, Alert } from 'antd';
import type { FormValidationError } from '@/interfaces/formInterfaces';
import type { EventType } from '@/interfaces/eventInterfaces';
import { addEvent, updateEvent } from '@/store/event.slice';
import { createNewEvent } from '@/utils/timelineUtilities';
import EventForm from '@/components/eventForm/EventForm';
import { useEventsData } from '@/hooks/useEventsData';
import Timeline from '@/components/timeline/Timeline';
import { useAppDispatch } from '@/store/hooks';
import '@/pages/TimelinePage.css';
import { useState } from 'react';

const { Title, Text } = Typography;

const TimelinePage = () => {
  const dispatch = useAppDispatch();
  const { data: events, isLoading, isError } = useEventsData();

  const [selectedEvent, setSelectedEvent] = useState<EventType | undefined>();
  const [modalTile, setModalTitle] = useState<string>('Add Event');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [alert, setAlert] = useState<AlertProps>();
  const [form] = Form.useForm<EventType>();

  const handleAddEvent = (): void => {
    setModalTitle('Add Event');
    setSelectedEvent(undefined);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEditEvent = (event: EventType): void => {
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

  const addOrUpdateEvent = (values: EventType): void => {
    if (selectedEvent) {
      const updatedEvent: EventType = { ...selectedEvent, ...values };

      dispatch(updateEvent(updatedEvent));
      setAlert({ type: 'success', title: 'Event successfully updated' });
    } else {
      const lastItemId = events.at(-1)?.id ?? '';

      const newEvent = createNewEvent(lastItemId, values);

      dispatch(addEvent(newEvent));
      setAlert({ type: 'success', title: 'Event successfully added' });
    }
  };

  const handleOk = async (): Promise<void> => {
    try {
      const values = await form.validateFields();

      addOrUpdateEvent(values);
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

      {!isLoading && !isError ? <Timeline data={events} editEvent={handleEditEvent} /> : null}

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
