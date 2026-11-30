import { useState } from 'react';
import { EntryScreen } from './components/EntryScreen';
import { PreviewScreen } from './components/PreviewScreen';
import { ProductScreen } from './components/ProductScreen';
import type { AppStep, Customer, Product, VoucherData, VoucherItem } from './types/voucher';
import {
  deleteCustomer,
  loadCustomers,
  loadProducts,
  loadSignName,
  saveCustomer,
  saveProduct,
  saveSignName,
  updateCustomer,
} from './utils/storage';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function App() {
  const [step, setStep] = useState<AppStep>('entry');
  const [customers, setCustomers] = useState<Customer[]>(() => loadCustomers());
  const [products, setProducts] = useState<Product[]>(() => loadProducts());

  const [voucher, setVoucher] = useState<VoucherData>(() => ({
    customer: null,
    date: getTodayIso(),
    items: [],
    advance: 0,
    signName: loadSignName(),
  }));

  const handleAddCustomer = (data: Omit<Customer, 'id'>): Customer => {
    const created = saveCustomer(data);
    setCustomers(loadCustomers());
    return created;
  };

  const handleUpdateCustomer = (updated: Customer) => {
    setCustomers(updateCustomer(updated));
    setVoucher((prev) =>
      prev.customer?.id === updated.id ? { ...prev, customer: updated } : prev
    );
  };

  const handleDeleteCustomer = (id: string) => {
    setCustomers(deleteCustomer(id));
    setVoucher((prev) =>
      prev.customer?.id === id ? { ...prev, customer: null } : prev
    );
  };

  const handleAddProductToCatalog = (data: Omit<Product, 'id'>): Product => {
    const created = saveProduct(data);
    setProducts(loadProducts());
    return created;
  };

  const handleAddItem = (item: VoucherItem) => {
    setVoucher((prev) => ({
      ...prev,
      items: [...prev.items, item],
    }));
  };

  const handleRemoveItem = (id: string) => {
    setVoucher((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const handleResetNewVoucher = () => {
    setVoucher((prev) => ({
      customer: null,
      date: getTodayIso(),
      items: [],
      advance: 0,
      signName: prev.signName,
    }));
    setStep('entry');
  };

  if (step === 'entry') {
    return (
      <EntryScreen
        customer={voucher.customer}
        date={voucher.date}
        customers={customers}
        onSelectCustomer={(customer) =>
          setVoucher((prev) => ({ ...prev, customer }))
        }
        onAddCustomer={handleAddCustomer}
        onUpdateCustomer={handleUpdateCustomer}
        onDeleteCustomer={handleDeleteCustomer}
        onChangeDate={(date) => setVoucher((prev) => ({ ...prev, date }))}
        onNext={() => setStep('product')}
      />
    );
  }

  if (step === 'product' && voucher.customer) {
    return (
      <ProductScreen
        customer={voucher.customer}
        date={voucher.date}
        items={voucher.items}
        products={products}
        onAddProductToCatalog={handleAddProductToCatalog}
        onAddItem={handleAddItem}
        onRemoveItem={handleRemoveItem}
        onBack={() => setStep('entry')}
        onCreateVoucher={() => setStep('preview')}
      />
    );
  }

  return (
    <PreviewScreen
      data={voucher}
      onChangeAdvance={(advance) =>
        setVoucher((prev) => ({ ...prev, advance }))
      }
      onChangeSignName={(signName) => {
        saveSignName(signName);
        setVoucher((prev) => ({ ...prev, signName }));
      }}
      onBackToProducts={() => setStep('product')}
      onBackToEntry={() => setStep('entry')}
      onResetNewVoucher={handleResetNewVoucher}
    />
  );
}

export default App;
