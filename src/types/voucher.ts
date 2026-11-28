export interface Customer {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface Product {
  id: string;
  code: string;
  name?: string;
  defaultPrice?: number;
}

export interface VoucherItem {
  id: string;
  productCode: string;
  qty: number;
  price: number;
  amount: number;
  remark?: string;
}

export interface VoucherData {
  customer: Customer | null;
  date: string; // YYYY-MM-DD
  items: VoucherItem[];
  advance: number;
  signName: string;
}

export type AppStep = 'entry' | 'product' | 'preview';
