import { Button, Checkbox, Dropdown, type CheckboxChangeEvent, type TableColumnsType } from 'antd';
import type { EventType } from '@/interfaces/eventInterfaces';
import { DownOutlined } from '@ant-design/icons';

interface GridColumnSelectProps {
  columns: TableColumnsType<EventType>;
  hiddenColumns: string[];
  handleHiddenColumnsChange: (newHiddenColumns: string[]) => void;
}

const GridColumnSelect = ({
  columns,
  hiddenColumns,
  handleHiddenColumnsChange
}: GridColumnSelectProps) => {
  const columnMenuItems = columns.map((columnObj) => {
    const columnKey = columnObj.key?.toString() ?? '';
    const title = (columnObj.title as React.JSX.Element).props.value.toString();

    const onClickCheckBox = (event: CheckboxChangeEvent): void => {
      const checked = event.target.checked;

      const newHiddenColumns = checked
        ? hiddenColumns.filter((hiddenColumnKey) => hiddenColumnKey !== columnKey)
        : [...hiddenColumns, columnKey];

      handleHiddenColumnsChange(newHiddenColumns);
    };

    return {
      key: columnKey,
      label: (
        <Checkbox checked={!hiddenColumns.includes(columnKey)} onChange={onClickCheckBox}>
          {title}
        </Checkbox>
      )
    };
  });

  return (
    <Dropdown menu={{ items: columnMenuItems }}>
      <Button>
        Columns <DownOutlined />
      </Button>
    </Dropdown>
  );
};

export default GridColumnSelect;
