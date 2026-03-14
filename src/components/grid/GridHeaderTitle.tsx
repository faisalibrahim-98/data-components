import Text from 'antd/es/typography/Text';
import { useState } from 'react';

interface GridHeaderTitleProps {
  value: string;
}

const GridHeaderTitle = ({ value }: GridHeaderTitleProps) => {
  const [labelValue, setLabelValue] = useState(value);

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
