import { getColumnSearchProps } from '@/components/grid/GridColumnFilters';
import GridColumnSelect from '@/components/grid/GridColumnSelect';
import GridHeaderTitle from '@/components/grid/GridHeaderTitle';
import { Space, Table, type TablePaginationConfig } from 'antd';
import { numberSorter, stringSorter } from '@/utils/utilities';
import type { Product } from '@/interfaces/gridInterfaces';
import Text from 'antd/es/typography/Text';
import { useState } from 'react';

// To fix: If a column has sorted option selected and is removed then sorting stays. Remove it.
// Think about dyanmaic objects.
// Think about using a mock api to get data.
// Fix styling

interface GridProps {
  data: Product[];
  isLoading: boolean;
}

const createColumnConfig = (hiddenColumns: string[]) => {
  const columnDefinitions = [
    { key: 'id', label: 'Id', type: 'number' },
    { key: 'productName', label: 'Product Name', type: 'string' },
    { key: 'description', label: 'Description', type: 'string' },
    { key: 'category', label: 'Category', type: 'string' },
    { key: 'price', label: 'Price', type: 'number' },
    { key: 'stock', label: 'Stock', type: 'number' },
    { key: 'manufacturer', label: 'Manufacturer', type: 'string' },
    { key: 'sku', label: 'Sku', type: 'number' }
  ];

  return columnDefinitions.map((col) => {
    const key = col.key as keyof Product;
    return {
      title: <GridHeaderTitle value={col.label} />,
      dataIndex: col.key,
      key: col.key,
      hidden: hiddenColumns.includes(col.key),
      showSorterTooltip: false,
      sorter: col.type === 'number' ? numberSorter(key) : stringSorter(key),
      ...getColumnSearchProps(key)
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

  const columns = createColumnConfig(hiddenColumns);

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

      <Table<Product>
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
