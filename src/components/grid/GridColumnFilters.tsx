import GridFilterDropdown from '@/components/grid/GridFilterDropdown';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import type { EventType } from '@/interfaces/eventInterfaces';
import { SearchOutlined } from '@ant-design/icons';

/**
 * Generates Ant Design column search configuration for a given data field.
 *
 * Adds a custom filter dropdown, filter icon, and filtering logic
 * for the specified column.
 *
 * @param dataIndex - The event field key used for filtering.
 * @returns Column filter configuration compatible with Ant Design Table.
 */
export const getColumnSearchProps = (dataIndex: keyof EventType) => ({
  filterDropdown: (props: FilterDropdownProps) => <GridFilterDropdown {...props} />,
  filterIcon: (filtered: boolean) => (
    <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
  ),
  onFilter: (value: React.Key | boolean, record: EventType) => {
    const convertedValue = value.toString();
    return record[dataIndex].toString().toLowerCase().includes(convertedValue.toLowerCase());
  }
});
