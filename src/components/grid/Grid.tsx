import { getColumnSearchProps } from '@/components/grid/GridColumnFilters';
import GridColumnSelect from '@/components/grid/GridColumnSelect';
import { capitalize, stringSorter } from '@/utils/gridUtilities';
import GridHeaderTitle from '@/components/grid/GridHeaderTitle';
import { Space, Table, type TablePaginationConfig } from 'antd';
import type { EventType } from '@/interfaces/eventInterfaces';
import Text from 'antd/es/typography/Text';
import { useState } from 'react';

// To fix: If a column has sorted option selected and is removed then sorting stays. Remove it.
// Make Events state common between grid and timelines.
// Maybe use redux.
// Fix styling
// Go over all the code.
// Think about optimisation.

interface GridProps {
  data: EventType[];
  isLoading: boolean;
}

const createColumnConfig = (data: EventType[], hiddenColumns: string[]) => {
  if (!data.length) return [];

  const dataObjectKeys = Object.keys(data[0]);

  return dataObjectKeys.map((key) => {
    return {
      title: <GridHeaderTitle value={capitalize(key)} />,
      dataIndex: key,
      key,
      hidden: hiddenColumns.includes(key),
      showSorterTooltip: false,
      sorter: stringSorter(key as keyof EventType),
      ...getColumnSearchProps(key as keyof EventType)
    };
  });
};

const Grid = ({ data, isLoading }: GridProps) => {
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    pageSize: 10,
    defaultCurrent: 1,
    showSizeChanger: true,
    pageSizeOptions: [10, 20, 30]
  });

  const columns = createColumnConfig(data, hiddenColumns);

  return (
    <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
        <Text strong>Grid</Text>

        <GridColumnSelect
          columns={columns}
          hiddenColumns={hiddenColumns}
          setHiddenColumns={setHiddenColumns}
        />
      </Space>

      <Table<EventType>
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={{
          ...pagination,
          total: data.length,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total}`,
          onChange: (page, pageSize) => {
            setPagination((previous) => ({
              ...previous,
              defaultCurrent: page,
              pageSize
            }));
          }
        }}
      />
    </Space>
  );
};

export default Grid;
