import Text from 'antd/es/typography/Text';

interface GridHeaderTitleProps {
  value: string;
}

const GridHeaderTitle = ({ value }: GridHeaderTitleProps) => {
  return (
    <Text strong editable={{ tooltip: false }} onClick={(e) => e.stopPropagation()}>
      {value}
    </Text>
  );
};
export default GridHeaderTitle;
