import { Button, Checkbox, Dropdown, type CheckboxChangeEvent, type TableColumnsType } from 'antd';
import type { EventType } from '@/interfaces/eventInterfaces';
import { DownOutlined } from '@ant-design/icons';

interface GridColumnSelectProps {
  columns: TableColumnsType<EventType>;
  hiddenColumns: string[];
  handleHiddenColumnsChange: (newHiddenColumns: string[]) => void;
}

/**
 * Renders a dropdown control for showing or hiding grid columns.
 *
 * @param props - The component props.
 * @param props.columns - All available table columns.
 * @param props.hiddenColumns - Column keys currently hidden from the grid.
 * @param props.handleHiddenColumnsChange - Callback fired when hidden columns change.
 * @returns A dropdown button containing column visibility checkboxes.
 */
const GridColumnSelect = ({
  columns,
  hiddenColumns,
  handleHiddenColumnsChange
}: GridColumnSelectProps) => {
  const columnMenuItems = columns.map((columnObj) => {
    const columnKey = columnObj.key?.toString() ?? '';
    const title = (columnObj.title as React.JSX.Element).props.value.toString();

    /**
     * Handles checkbox changes for a column visibility toggle.
     *
     * @param event - The checkbox change event.
     * @returns Nothing.
     */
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
