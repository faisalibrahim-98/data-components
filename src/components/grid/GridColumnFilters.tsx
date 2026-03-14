import GridFilterDropdown from '@/components/grid/GridFilterDropdown';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import type { EventType } from '@/interfaces/eventInterfaces';
import { SearchOutlined } from '@ant-design/icons';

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
