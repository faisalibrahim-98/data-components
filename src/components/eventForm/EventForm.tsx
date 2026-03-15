import type { EventType, FieldConfig } from '@/interfaces/eventInterfaces';
import { Form, Input, Result, type FormInstance } from 'antd';
import { isValidDate } from '@/utils/formUtilities';
import TextArea from 'antd/es/input/TextArea';
import FormItem from 'antd/es/form/FormItem';

interface EventFormProps {
  form: FormInstance<EventType>;
  isSubmitted: boolean;
}

/**
 * Renders the event form used for creating or editing an event.
 *
 * Displays a success result after submission, otherwise renders
 * a vertically aligned Ant Design form built from field config.
 *
 * @param props - The component props.
 * @param props.form - Ant Design form instance for managing event form state.
 * @param props.isSubmitted - Whether the form has been submitted successfully.
 * @returns The event form or a success result view.
 */
const EventForm = ({ form, isSubmitted }: EventFormProps) => {
  /**
   * Configuration describing how each form field should render.
   * This allows fields to be defined declaratively rather than
   * writing repetitive FormItem blocks.
   */
  const fields: FieldConfig[] = [
    {
      label: 'Title',
      name: 'title',
      rules: [
        {
          required: true,
          message: 'Title is required'
        }
      ],
      placeholder: 'Enter event title',
      maxLength: 100,
      type: 'input',
      inputType: 'text'
    },
    {
      label: 'Date',
      name: 'date',
      rules: [
        {
          required: true,
          message: 'Date is required'
        },
        {
          validator: async (_, value) => {
            if (!value) return;
            if (!isValidDate(value)) throw new Error('Please enter a valid date');
          }
        }
      ],
      type: 'input',
      inputType: 'date'
    },
    {
      label: 'Time',
      name: 'time',
      rules: [
        {
          required: true,
          message: 'Time is required'
        }
      ],
      type: 'input',
      inputType: 'time'
    },
    {
      label: 'Location',
      name: 'location',
      rules: [
        {
          max: 150,
          message: 'Location must be 150 characters or less'
        }
      ],
      placeholder: 'Enter event location',
      maxLength: 150,
      type: 'input',
      inputType: 'text'
    },
    {
      label: 'Description',
      name: 'description',
      rules: [
        {
          max: 200,
          message: 'Description must be 200 characters or less'
        }
      ],
      placeholder: 'Enter event description',
      type: 'textarea',
      rows: 6
    }
  ];

  if (isSubmitted) {
    return <Result status="success" title="Action Successfull" />;
  }

  return (
    <Form form={form} layout="vertical" requiredMark>
      {fields.map((field) => (
        <FormItem<EventType>
          key={String(field.name)}
          label={field.label}
          name={field.name}
          rules={field.rules}>
          {field.type === 'textarea' ? (
            <TextArea
              placeholder={field.placeholder}
              rows={field.rows}
              maxLength={field.maxLength}
            />
          ) : (
            <Input
              type={field.inputType}
              placeholder={field.placeholder}
              maxLength={field.maxLength}
            />
          )}
        </FormItem>
      ))}
    </Form>
  );
};
export default EventForm;
