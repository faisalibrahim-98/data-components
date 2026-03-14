import type { FilterDropdownProps as GridFilterDropdownProps } from 'antd/es/table/interface';
import { useRef, useEffect, type ChangeEvent } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space } from 'antd';
import type { InputRef } from 'antd';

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

  const onChangeFilter = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    setSelectedKeys(e.target.value ? [e.target.value] : []);

  const onClickConfirm = (): void => confirm();

  const onClickReset = (): void => {
    clearFilters?.();
    confirm();
  };

  const onClickApply = (): void => confirm({ closeDropdown: false });

  const onClickClose = (): void => close();

  return (
    <div style={{ padding: 10 }} onKeyDown={(e) => e.stopPropagation()}>
      <Input
        ref={inputRef}
        placeholder="Search..."
        value={selectedKeys[0] ?? ''}
        onChange={onChangeFilter}
        onPressEnter={onClickConfirm}
        style={{ marginBottom: 8, display: 'block' }}
      />

      <Space>
        <Button type="primary" size="small" onClick={onClickConfirm} icon={<SearchOutlined />}>
          Search
        </Button>

        <Button size="small" onClick={onClickReset}>
          Reset
        </Button>

        <Button type="link" size="small" onClick={onClickApply}>
          Apply
        </Button>

        <Button type="link" size="small" onClick={onClickClose}>
          Close
        </Button>
      </Space>
    </div>
  );
};
export default GridFilterDropdown;
