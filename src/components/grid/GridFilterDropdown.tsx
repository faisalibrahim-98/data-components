import type { FilterDropdownProps as GridFilterDropdownProps } from 'antd/es/table/interface';
import { useRef, useEffect, type ChangeEvent } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Space } from 'antd';
import type { InputRef } from 'antd';

/**
 * Renders a custom filter dropdown for grid columns.
 *
 * Provides search input, reset, apply, and close actions for
 * Ant Design table column filtering.
 *
 * @param props - Ant Design filter dropdown props.
 * @returns The custom filter dropdown UI.
 */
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

  /**
   * Updates the selected filter value as the user types.
   */
  const onChangeFilter = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    setSelectedKeys(e.target.value ? [e.target.value] : []);

  /**
   * Confirms the current filter selection and closes the dropdown.
   */
  const onClickConfirm = (): void => confirm();

  /**
   * Clears active filters and immediately reapplies the empty state.
   */
  const onClickReset = (): void => {
    clearFilters?.();
    confirm();
  };

  /**
   * Applies the current filter without closing the dropdown.
   */
  const onClickApply = (): void => confirm({ closeDropdown: false });

  /**
   * Closes the filter dropdown without changing the filter state.
   */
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
