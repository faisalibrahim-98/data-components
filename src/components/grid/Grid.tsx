import { getColumnSearchProps } from '@/components/grid/GridColumnFilters';
import type { FilterValue, SorterResult } from 'antd/es/table/interface';
import GridColumnSelect from '@/components/grid/GridColumnSelect';
import { capitalize, stringSorter } from '@/utils/gridUtilities';
import GridHeaderTitle from '@/components/grid/GridHeaderTitle';
import type { EventType } from '@/interfaces/eventInterfaces';
import { Table, type TablePaginationConfig } from 'antd';
import '@/components/grid/Grid.css';
import { useState } from 'react';

interface GridProps {
  data: EventType[];
  isLoading: boolean;
}

/**
 * Creates the table column configuration from the event data shape and current grid state.
 *
 * Applies column visibility, filtering, and sorting settings for each key
 * found on the first data item.
 *
 * @param data - The grid row data.
 * @param hiddenColumns - Column keys currently hidden by the user.
 * @param filteredInfo - Active filter state keyed by column name.
 * @param sortedInfo - Active sorter state for the table.
 * @returns The generated Ant Design column configuration array.
 */
const createColumnConfig = (
  data: EventType[],
  hiddenColumns: string[],
  filteredInfo: Record<string, FilterValue | null>,
  sortedInfo: SorterResult<EventType>
) => {
  if (!data.length) return [];

  const dataObjectKeys = Object.keys(data[0]) as Array<keyof EventType>;

  return dataObjectKeys.map((key) => ({
    title: <GridHeaderTitle value={capitalize(String(key))} />,
    dataIndex: key,
    key,
    hidden: hiddenColumns.includes(String(key)),
    showSorterTooltip: false,
    sorter: stringSorter(key),
    filteredValue: filteredInfo[String(key)] ?? null,
    sortOrder: sortedInfo.columnKey === key ? sortedInfo.order : null,
    ...getColumnSearchProps(key)
  }));
};

/**
 * Renders the event data grid with sorting, filtering, pagination,
 * and column visibility controls.
 *
 * @param props - The component props.
 * @param props.data - Event records displayed in the table.
 * @param props.isLoading - Whether the table is in a loading state.
 * @returns The configured grid component.
 */
const Grid = ({ data, isLoading }: GridProps) => {
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filteredInfo, setFilteredInfo] = useState<Record<string, FilterValue | null>>({});
  const [sortedInfo, setSortedInfo] = useState<SorterResult<EventType>>({});

  /**
   * Handles table pagination, filtering, and sorting changes emitted by Ant Design.
   *
   * @param paginationConfig - Updated pagination state from the table.
   * @param filters - Active filter values keyed by column.
   * @param sorter - Current sorter state from the table.
   * @returns Nothing.
   */
  const handleTableChange = (
    paginationConfig: TablePaginationConfig,
    filters: Record<string, FilterValue | null>,
    sorter: SorterResult<EventType> | SorterResult<EventType>[]
  ): void => {
    setFilteredInfo(filters);

    if (!Array.isArray(sorter)) setSortedInfo(sorter);

    setCurrentPage(paginationConfig.current ?? 1);
    setPageSize(paginationConfig.pageSize ?? 10);
  };

  /**
   * Updates which columns are hidden and resets table state that may no longer
   * be valid after the visible column set changes.
   *
   * @param newHiddenColumns - The updated list of hidden column keys.
   * @returns Nothing.
   */
  const handleHiddenColumnsChange = (newHiddenColumns: string[]): void => {
    setHiddenColumns(newHiddenColumns);
    setFilteredInfo({});
    setSortedInfo({});
    setCurrentPage(1);
  };

  const columns = createColumnConfig(data, hiddenColumns, filteredInfo, sortedInfo);

  const visibleColumns = columns.filter((column) => !column.hidden);

  return (
    <div className="g-wrapper">
      <div className="g-bar">
        <GridColumnSelect
          columns={columns}
          hiddenColumns={hiddenColumns}
          handleHiddenColumnsChange={handleHiddenColumnsChange}
        />
      </div>

      <Table<EventType>
        rowKey="id"
        columns={visibleColumns}
        dataSource={data}
        loading={isLoading}
        onChange={handleTableChange}
        pagination={{
          current: currentPage,
          pageSize,
          total: data.length,
          showSizeChanger: true,
          pageSizeOptions: [10, 20, 30],
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total}`
        }}
      />
    </div>
  );
};

export default Grid;
