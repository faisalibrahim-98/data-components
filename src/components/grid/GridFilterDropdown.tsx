import type { FilterDropdownProps } from 'antd/es/table/interface';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space } from 'antd';
import { useRef, useEffect } from 'react';
import type { InputRef } from 'antd';

interface GridFilterDropdownProps extends FilterDropdownProps {
  placeholder?: string;
}

const GridFilterDropdown = ({
  selectedKeys,
  setSelectedKeys,
  confirm,
  clearFilters,
  close
}: GridFilterDropdownProps) => {
  const inputRef = useRef<InputRef>(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  return (
    <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
      <Input
        ref={inputRef}
        placeholder="Search..."
        value={(selectedKeys[0] as string) ?? ''}
        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
        onPressEnter={() => confirm()}
        style={{ marginBottom: 8, display: 'block' }}
      />

      <Space>
        <Button type="primary" onClick={() => confirm()} icon={<SearchOutlined />} size="small">
          Search
        </Button>

        <Button
          onClick={() => {
            clearFilters?.();
            confirm();
          }}
          size="small">
          Reset
        </Button>

        <Button
          type="link"
          size="small"
          onClick={() => {
            confirm({ closeDropdown: false });
          }}>
          Apply
        </Button>

        <Button type="link" size="small" onClick={() => close()}>
          Close
        </Button>
      </Space>
    </div>
  );
};
export default GridFilterDropdown;
