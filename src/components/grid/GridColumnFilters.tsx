import type { FilterDropdownProps } from 'antd/es/table/interface';
import GridFilterDropdown from '@/components/grid/GridFilterDropdown';
import type { Product } from '@/interfaces/gridInterfaces';
import { SearchOutlined } from '@ant-design/icons';

export const getColumnSearchProps = (dataIndex: keyof Product) => ({
  filterDropdown: (props: FilterDropdownProps) => (
    <GridFilterDropdown {...props} />
  ),
  filterIcon: (filtered: boolean) => (
    <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
  ),
  onFilter: (value: React.Key | boolean, record: Product) => {
    const convertedValue = value.toString();
    return record[dataIndex].toString().toLowerCase().includes(convertedValue.toLowerCase());
  }
});
