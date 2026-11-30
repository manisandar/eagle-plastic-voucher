import { DEFAULT_CUSTOMERS } from '../data/customers';
import type { Customer, Product } from '../types/voucher';

const CUSTOMERS_KEY = 'eagle_plastic_customers_v2';
const PRODUCTS_KEY = 'eagle_plastic_products_v3';
const SIGN_NAME_KEY = 'eagle_plastic_sign_name_v2';

const DEFAULT_PRODUCTS: Product[] = [
  { id: 'prod-005', code: '၀၀၅ ပြောင်', defaultPrice: 430 },
  { id: 'prod-008', code: '၀၀၈ ပရိက္ခရာ', defaultPrice: 450 },
  { id: 'prod-004', code: '၀၀၄ ပဋ္ဌာန်း', defaultPrice: 430 },
  { id: 'prod-101', code: '၁၀၁ ညောင်ရွက်', defaultPrice: 450 },
  { id: 'prod-105', code: '၁၀၅ စကြာဝိုင်း', defaultPrice: 700 },
  { id: 'prod-004-back', code: '၀၀၄ ပဋ္ဌာန်း အနောက်', defaultPrice: 300 },
  { id: 'prod-005-star', code: '၀၀၅ ပြောင် ★', defaultPrice: 430 },
  { id: 'prod-005-back', code: '၀၀၅ ပြောင် အနောက်', defaultPrice: 300 },
  { id: 'prod-006', code: '၀၀၆ ကိုရင်လေးပုံ', defaultPrice: 450 },
  { id: 'prod-009', code: '၀၀၉ ပန်းလိပ်ပြာ', defaultPrice: 450 },
  { id: 'prod-102', code: '၁၀၂ ကြာဖူးပုံ', defaultPrice: 450 },
  { id: 'prod-009-back', code: '၀၀၉ ပန်းလိပ်ပြာ အနောက်', defaultPrice: 300 },
  { id: 'prod-104-back', code: '၁၀၄ ပန်းငါးပွင့် အနောက်' },
  { id: 'prod-delivery', code: 'တန်ဆာခ' },
];

export function loadCustomers(): Customer[] {
  try {
    const raw = localStorage.getItem(CUSTOMERS_KEY);
    if (!raw) {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(DEFAULT_CUSTOMERS));
      return DEFAULT_CUSTOMERS;
    }
    return JSON.parse(raw) as Customer[];
  } catch {
    return DEFAULT_CUSTOMERS;
  }
}

export function saveCustomer(customer: Omit<Customer, 'id'>): Customer {
  const existing = loadCustomers();
  const newCustomer: Customer = {
    ...customer,
    id: `cust-${Date.now()}`,
  };
  const updated = [newCustomer, ...existing];
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(updated));
  return newCustomer;
}

export function updateCustomer(customer: Customer): Customer[] {
  const existing = loadCustomers();
  const updated = existing.map((c) => (c.id === customer.id ? customer : c));
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCustomer(id: string): Customer[] {
  const existing = loadCustomers();
  const updated = existing.filter((c) => c.id !== id);
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(updated));
  return updated;
}

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    return JSON.parse(raw) as Product[];
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

export function saveProduct(product: Omit<Product, 'id'>): Product {
  const existing = loadProducts();
  const newProduct: Product = {
    ...product,
    id: `prod-${Date.now()}`,
  };
  const updated = [newProduct, ...existing];
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(updated));
  return newProduct;
}

export function loadSignName(): string {
  return localStorage.getItem(SIGN_NAME_KEY) || 'Lwin';
}

export function saveSignName(name: string): void {
  localStorage.setItem(SIGN_NAME_KEY, name);
}
