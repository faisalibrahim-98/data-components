export interface Product {
  id: number;
  productName: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  manufacturer: string;
  sku: number;
}

export type RecordValue = string | number | boolean | null | undefined;
