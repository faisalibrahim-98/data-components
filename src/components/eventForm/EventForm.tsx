import type { EventType, FieldConfig } from '@/interfaces/eventInterfaces';
import { Form, Input, type FormInstance } from 'antd';
import { isValidDate } from '@/utils/formUtilities';

const { Item: FormItem } = Form;
const { TextArea } = Input;

interface EventFormProps {
  form: FormInstance<EventType>;
}

/**
 * EventForm
 *
 * Renders a reusable event form using Ant Design's Form component.
 * The form fields are generated dynamically from a configuration array (`fields`),
 * allowing the form structure to remain declarative and easy to maintain.
 *
 * Supported field types:
 * - Text inputs (e.g., title, location)
 * - Date input
 * - Time input
 * - Textarea (description)
 *
 * Validation rules are defined per field using Ant Design Form rules.
 * A custom validator is applied to the `date` field to ensure the value
 * passes the `isValidDate` utility check.
 *
 * The form instance is provided by the parent component so that submission,
 * validation, and state management (e.g., inside a modal) can be controlled externally.
 *
 * @component
 *
 * @param {EventFormProps} props - Component props
 * @param {FormInstance<EventType>} props.form - Ant Design form instance used to control the form state and validation
 */
export default function EventForm({ form }: EventFormProps) {
  /**
   * Configuration describing how each form field should render.
   * This allows fields to be defined declaratively rather than
   * writing repetitive Form.Item blocks.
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
}
