import type { ErrorField, FormEvent } from '@/interfaces/eventFromInterfaces';
import '@/components/eventForm/EventForm.css';
import { useRef, useState } from 'react';
import {
  type AlertProps,
  type FormProps,
  type InputRef,
  Typography,
  Button,
  Alert,
  Card,
  Form,
  Input,
  Space
} from 'antd';

const { Title, Text } = Typography;
const { Item: FormItem } = Form;

export default function EventForm() {
  const [form] = Form.useForm();
  const [alert, setAlert] = useState<AlertProps>();

  const titleInputRef = useRef<InputRef>(null);
  const dateInputRef = useRef<InputRef>(null);
  const timeInputRef = useRef<InputRef>(null);
  const locationInputRef = useRef<InputRef>(null);

  const focusFirstInvalidField = (errorFields: ErrorField[]): void => {
    const firstFieldName = errorFields[0]?.name?.[0];

    if (firstFieldName === 'title') {
      titleInputRef.current?.focus?.();
      return;
    }

    if (firstFieldName === 'date') {
      dateInputRef.current?.focus?.();
      return;
    }

    if (firstFieldName === 'time') {
      timeInputRef.current?.focus?.();
      return;
    }

    if (firstFieldName === 'location') {
      locationInputRef.current?.focus?.();
    }
  };

  const isValidDate = (value: string) => {
    if (!value) return false;

    const parsedDate = new Date(value);
    return !Number.isNaN(parsedDate.getTime());
  };

  const isValidTime = (value: string) => {
    if (!value) return false;

    return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value);
  };

  const handleFinish: FormProps<FormEvent>['onFinish'] = (values) => {
    const payload = {
      title: values.title.trim(),
      date: values.date,
      time: values.time,
      location: values.location?.trim() || '',
      description: values.description?.trim() || ''
    };

    console.log('Saved event:', payload);

    setAlert({ type: 'success', title: 'Event saved successfully.' });
    form.resetFields();
    titleInputRef.current?.focus?.();
  };

  const handleFinishFailed: FormProps<FormEvent>['onFinishFailed'] = (errorInfo) => {
    setAlert({ type: 'error', title: 'Plase fill all required fields' });
    focusFirstInvalidField(errorInfo.errorFields);
  };

  const handleCancel = () => {
    form.resetFields();
    setAlert(undefined);
    titleInputRef.current?.focus?.();
  };

  return (
    <Card>
      {alert ? <Alert type={alert.type} title={alert.title} showIcon /> : null}

      <Title>Add / Edit Event</Title>
      <Text type="secondary">Fill in the event details below.</Text>

      <Form
        form={form}
        layout="vertical"
        requiredMark
        onFinish={handleFinish}
        onFinishFailed={handleFinishFailed}>
        <FormItem
          label="Title"
          name="title"
          rules={[
            {
              required: true,
              message: 'Title is required'
            }
          ]}>
          <Input ref={titleInputRef} placeholder="Enter event title" maxLength={100} />
        </FormItem>

        <FormItem
          label="Date"
          name="date"
          rules={[
            {
              validator: async (_, value) => {
                if (!value) return;
                if (!isValidDate(value)) throw new Error('Please enter a valid date');
              }
            }
          ]}>
          <Input ref={dateInputRef} type="date" />
        </FormItem>

        <FormItem
          label="Time"
          name="time"
          rules={[
            {
              validator: async (_, value) => {
                if (!value) return;
                if (!isValidTime(value)) throw new Error('Please enter a valid time');
              }
            }
          ]}>
          <Input ref={timeInputRef} type="time" />
        </FormItem>

        <FormItem
          label="Location"
          name="location"
          rules={[
            {
              max: 150,
              message: 'Location must be 150 characters or less'
            }
          ]}>
          <Input ref={locationInputRef} placeholder="Enter event location" maxLength={150} />
        </FormItem>

        <FormItem
          label="Description"
          name="description"
          rules={[
            {
              max: 200,
              message: 'Description must be 200 characters or less'
            }
          ]}>
          <Input.TextArea placeholder="Enter event description" rows={6} />
        </FormItem>

        <FormItem className="ef-actions">
          <Space>
            <Button onClick={handleCancel}>Cancel</Button>

            <Button type="primary" htmlType="submit">
              Save
            </Button>
          </Space>
        </FormItem>
      </Form>
    </Card>
  );
}
