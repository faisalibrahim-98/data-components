import { Button, Checkbox, Dropdown, type TableColumnsType } from 'antd';
import type { EventType } from '@/interfaces/eventInterfaces';
import type { Dispatch, SetStateAction } from 'react';
import { DownOutlined } from '@ant-design/icons';

interface GridColumnSelectProps {
  columns: TableColumnsType<EventType>;
  hiddenColumns: string[];
  setHiddenColumns: Dispatch<SetStateAction<string[]>>;
}

const GridColumnSelect = ({ columns, hiddenColumns, setHiddenColumns }: GridColumnSelectProps) => {
  const columnMenuItems = columns.map((columnObj) => {
    const columnKey = columnObj.key?.toString() ?? '';
    const title = (columnObj.title as React.JSX.Element).props.value.toString();

    return {
      key: columnKey,
      label: (
        <Checkbox
          checked={!hiddenColumns.includes(columnKey)}
          onChange={(event) => {
            const checked = event.target.checked;

            setHiddenColumns((previous) =>
              checked
                ? previous.filter((columnKey) => columnKey !== columnKey)
                : [...previous, columnKey]
            );
          }}>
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
