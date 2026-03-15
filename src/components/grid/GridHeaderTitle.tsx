import Text from 'antd/es/typography/Text';
import { useState } from 'react';

interface GridHeaderTitleProps {
  value: string;
}

/**
 * Renders an editable table column header label.
 *
 * Allows users to rename a column title inline without triggering
 * table sorting when clicked.
 *
 * @param props - The component props.
 * @param props.value - The initial header label value.
 * @returns The editable column header title.
 */
const GridHeaderTitle = ({ value }: GridHeaderTitleProps) => {
  const [labelValue, setLabelValue] = useState(value);

  /**
   * Updates the header label when the inline edit value changes.
   */
  const updateLabel = (newValue: string) => setLabelValue(newValue);

  return (
    <Text
      strong
      style={{ marginRight: 10 }}
      editable={{ tooltip: false, onChange: updateLabel }}
      onClick={(e) => e.stopPropagation()}>
      {labelValue}
    </Text>
  );
};
export default GridHeaderTitle;
