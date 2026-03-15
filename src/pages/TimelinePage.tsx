import type { FormValidationError } from '@/interfaces/formInterfaces';
import type { EventType } from '@/interfaces/eventInterfaces';
import { addEvent, updateEvent } from '@/store/event.slice';
import { createNewEvent } from '@/utils/timelineUtilities';
import EventForm from '@/components/eventForm/EventForm';
import { useEventsData } from '@/hooks/useEventsData';
import Timeline from '@/components/timeline/Timeline';
import { Button, Modal, Form, Card } from 'antd';
import { useAppDispatch } from '@/store/hooks';
import Title from 'antd/es/typography/Title';
import '@/pages/TimelinePage.css';
import { useState } from 'react';

/**
 * Page component displaying events in a timeline view with the ability
 * to create and edit events via a modal form.
 *
 * Integrates the timeline UI with the global event store and manages
 * modal state, form validation, and event updates.
 *
 * @returns The timeline page layout.
 */
const TimelinePage = () => {
  const dispatch = useAppDispatch();
  const { data: events, isLoading, isError } = useEventsData();

  const [selectedEvent, setSelectedEvent] = useState<EventType | undefined>();
  const [modalTile, setModalTitle] = useState<string>('Add Event');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [form] = Form.useForm<EventType>();

  /**
   * Opens the modal in "Add Event" mode and resets the form state.
   */
  const handleAddEvent = (): void => {
    setModalTitle('Add Event');
    setSelectedEvent(undefined);
    form.resetFields();
    setIsModalOpen(true);
  };

  /**
   * Opens the modal in "Edit Event" mode and pre-fills the form
   * with the selected event data.
   */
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

  /**
   * Closes the modal and resets the form and submission state.
   */
  const handleCancel = (): void => {
    form.resetFields();
    setSelectedEvent(undefined);
    setIsModalOpen(false);
    setIsSubmitted(false);
  };

  /**
   * Dispatches either an add or update action depending on whether
   * an event is currently selected for editing.
   */
  const addOrUpdateEvent = (values: EventType): void => {
    if (selectedEvent) {
      const updatedEvent: EventType = { ...selectedEvent, ...values };
      dispatch(updateEvent(updatedEvent));
    } else {
      const lastItemId = events.at(-1)?.id ?? '';
      const newEvent = createNewEvent(lastItemId, values);
      dispatch(addEvent(newEvent));
    }
  };

  /**
   * Handles modal confirmation by validating the form and either
   * adding or updating an event.
   *
   * If validation fails, the first invalid field is focused.
   */
  const handleOk = async (): Promise<void> => {
    try {
      const values = await form.validateFields();

      addOrUpdateEvent(values);
      setIsSubmitted(true);
      form.resetFields();
      setSelectedEvent(undefined);
    } catch (error: unknown) {
      const formError = error as FormValidationError;

      const firstField = formError.errorFields[0].name;
      if (firstField) form.scrollToField(firstField, { focus: true });
    }
  };

  return (
    <div className="tp-wrapper">
      <Card className="tp-card">
        <Title className="tp-title">Timeline Page</Title>

        <div className="tp-bar">
          <Button type="primary" onClick={handleAddEvent}>
            New Event
          </Button>
        </div>

        {!isLoading && !isError ? <Timeline data={events} editEvent={handleEditEvent} /> : null}
      </Card>

      <Modal
        title={modalTile}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okButtonProps={{ disabled: isSubmitted }}>
        <EventForm form={form} isSubmitted={isSubmitted} />
      </Modal>
    </div>
  );
};
export default TimelinePage;
