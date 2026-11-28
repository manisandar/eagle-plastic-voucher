import React, { useState } from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import type { Customer, Product, VoucherItem } from '../types/voucher';
import { formatDisplayDate, normalizeNumericInput, toBurmeseDigits } from '../utils/exportVoucher';
import { ProductPickerModal } from './ProductPickerModal';

interface ProductScreenProps {
  customer: Customer;
  date: string;
  items: VoucherItem[];
  products: Product[];
  onAddProductToCatalog: (data: Omit<Product, 'id'>) => Product;
  onAddItem: (item: VoucherItem) => void;
  onRemoveItem: (id: string) => void;
  onBack: () => void;
  onCreateVoucher: () => void;
}

const QTY_PRESETS = [500, 1000, 1500, 2000, 3000, 5000];

export const ProductScreen: React.FC<ProductScreenProps> = ({
  customer,
  date,
  items,
  products,
  onAddProductToCatalog,
  onAddItem,
  onRemoveItem,
  onBack,
  onCreateVoucher,
}) => {
  const [productCode, setProductCode] = useState('');
  const [qtyStr, setQtyStr] = useState('');
  const [priceStr, setPriceStr] = useState('');
  const [remark, setRemark] = useState('');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const qtyNum = Number(qtyStr) || 0;
  const priceNum = Number(priceStr) || 0;
  const lineAmount = qtyNum * priceNum;
  const hasValidCurrentItem = Boolean(productCode.trim() && qtyNum > 0 && priceNum > 0);

  const runningTotal = items.reduce((sum, item) => sum + item.amount, 0);

  const stepQty = (delta: number) => {
    const next = Math.max(0, qtyNum + delta);
    setQtyStr(next === 0 ? '' : String(next));
  };

  const stepPrice = (delta: number) => {
    const next = Math.max(0, priceNum + delta);
    setPriceStr(next === 0 ? '' : String(next));
  };

  const resetForm = () => {
    setProductCode('');
    setQtyStr('');
    setPriceStr('');
    setRemark('');
  };

  const buildCurrentItem = (): VoucherItem | null => {
    if (!hasValidCurrentItem) return null;
    return {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productCode: productCode.trim(),
      qty: qtyNum,
      price: priceNum,
      amount: lineAmount,
      remark: remark.trim() || undefined,
    };
  };

  const handleAddNextProduct = () => {
    const newItem = buildCurrentItem();
    if (!newItem) {
      setFeedback('ပစ္စည်း၊ အရေအတွက်နှင့် ဈေးနှုန်း ပြည့်စုံစွာ ဖြည့်ပါ။');
      setTimeout(() => setFeedback(null), 2500);
      return;
    }
    onAddItem(newItem);
    resetForm();
  };

  const handleCreateVoucher = () => {
    const newItem = buildCurrentItem();
    if (newItem) {
      onAddItem(newItem);
      resetForm();
      onCreateVoucher();
      return;
    }
    if (items.length > 0) {
      onCreateVoucher();
      return;
    }
    setFeedback('ဘောင်ချာမထုတ်မီ အနည်းဆုံး ပစ္စည်းတစ်မျိုး ထည့်ပါ။');
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="font-myanmar flex min-h-dvh flex-col bg-slate-50">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-sky-600 px-4 py-3 text-white shadow-sm">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-sm font-semibold active:bg-white/25"
          >
            <ArrowLeft className="h-4 w-4" />
            နောက်သို့
          </button>
          <div className="min-w-0 flex-1 text-center">
            <div className="truncate text-sm font-bold">{customer.name}</div>
            <div className="text-xs text-sky-100">{toBurmeseDigits(formatDisplayDate(date))}</div>
          </div>
          <span className="rounded-xl bg-white/20 px-3 py-2 text-xs font-bold">
            {toBurmeseDigits(items.length)} မျိုး
          </span>
        </div>
      </header>

      {/* Added Items List at Top */}
      {items.length > 0 && (
        <div className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="mx-auto max-w-md space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>ထည့်ပြီးသော ပစ္စည်းများ ({toBurmeseDigits(items.length)})</span>
              <span>စုစုပေါင်း - {toBurmeseDigits(runningTotal.toLocaleString())} ကျပ်</span>
            </div>
            <div className="space-y-1.5">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="truncate font-bold text-slate-900">
                      {toBurmeseDigits(idx + 1)}. {item.productCode}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">
                      ({toBurmeseDigits(item.qty.toLocaleString())} × {toBurmeseDigits(item.price.toLocaleString())})
                    </div>
                    {item.remark && (
                      <div className="mt-0.5 truncate text-xs text-slate-500">
                        မှတ်ချက် - {item.remark}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sky-700">
                      {toBurmeseDigits(item.amount.toLocaleString())}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                      aria-label="ဖျက်ရန်"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main 3 Big Inputs + Remark */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-5">
        {feedback && (
          <div className="rounded-xl bg-slate-800 px-4 py-2.5 text-center text-sm font-medium text-white shadow">
            {feedback}
          </div>
        )}

        {/* 1. Choose Product (No Icons, No Duplicate Label) */}
        <button
          type="button"
          onClick={() => setIsProductModalOpen(true)}
          className={`flex min-h-[76px] w-full flex-col items-center justify-center rounded-2xl border-2 px-5 py-4 text-center shadow-xs transition active:scale-[0.99] ${
            productCode
              ? 'border-sky-500 bg-white ring-2 ring-sky-500/10'
              : 'border-slate-200 bg-white hover:border-sky-300'
          }`}
        >
          <span className="block text-xl font-extrabold text-slate-900">
            {productCode || 'ပစ္စည်း ရွေးချယ်ရန်'}
          </span>
        </button>

        {/* 2. Amount (Qty) with Big Left (-) & Right (+) Toggles (step 10) */}
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-xs focus-within:border-sky-500">
          <label
            htmlFor="qty-input"
            className="mb-2 block text-center text-xs font-bold text-slate-400"
          >
            အရေအတွက်
          </label>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepQty(-10)}
              aria-label="အရေအတွက် ၁၀ လျှော့ရန်"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-3xl font-extrabold text-slate-700 transition active:scale-95 active:bg-slate-200"
            >
              −
            </button>

            <input
              id="qty-input"
              type="text"
              inputMode="numeric"
              value={qtyStr}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setQtyStr(normalizeNumericInput(e.target.value))}
              placeholder="0"
              className="h-16 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-2 text-center text-2xl font-extrabold text-slate-900 placeholder:text-slate-300 focus:border-sky-500 focus:bg-white focus:outline-none"
            />

            <button
              type="button"
              onClick={() => stepQty(10)}
              aria-label="အရေအတွက် ၁၀ တိုးရန်"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-3xl font-extrabold text-sky-700 transition active:scale-95 active:bg-sky-200"
            >
              +
            </button>
          </div>

          {/* Quick Select: 500, 1000, 1500, 2000, 3000, 5000 in one line */}
          <div className="mt-2.5 grid grid-cols-6 gap-1">
            {QTY_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQtyStr(String(preset))}
                className={`rounded-lg py-1.5 px-0.5 text-[11px] font-bold transition ${
                  qtyStr === String(preset)
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 active:bg-slate-200'
                }`}
              >
                {toBurmeseDigits(preset.toLocaleString())}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Price with Big Left (-) & Right (+) Toggles (step 1) */}
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 shadow-xs focus-within:border-sky-500">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="flex-1" />
            <label
              htmlFor="price-input"
              className="text-center text-xs font-bold text-slate-400"
            >
              ဈေးနှုန်း
            </label>
            <span className="flex-1 text-right text-xs font-extrabold text-sky-700">
              {lineAmount > 0 ? `${toBurmeseDigits(lineAmount.toLocaleString())} ကျပ်` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => stepPrice(-1)}
              aria-label="ဈေးနှုန်း ၁ လျှော့ရန်"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-3xl font-extrabold text-slate-700 transition active:scale-95 active:bg-slate-200"
            >
              −
            </button>

            <input
              id="price-input"
              type="text"
              inputMode="numeric"
              value={priceStr}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setPriceStr(normalizeNumericInput(e.target.value))}
              placeholder="0"
              className="h-16 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-2 text-center text-2xl font-extrabold text-slate-900 placeholder:text-slate-300 focus:border-sky-500 focus:bg-white focus:outline-none"
            />

            <button
              type="button"
              onClick={() => stepPrice(1)}
              aria-label="ဈေးနှုန်း ၁ တိုးရန်"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-3xl font-extrabold text-sky-700 transition active:scale-95 active:bg-sky-200"
            >
              +
            </button>
          </div>
        </div>

        {/* Optional Remark Field (No Icon) */}
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs focus-within:border-sky-500">
          <input
            type="text"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="မှတ်ချက် (ထည့်လိုပါက)"
            className="w-full bg-transparent text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </main>

      {/* Bottom Two Big Buttons (No Icons) */}
      <footer className="sticky bottom-0 border-t border-slate-200 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleAddNextProduct}
            className="flex items-center justify-center rounded-2xl border-2 border-sky-600 bg-sky-50 py-4.5 text-sm font-bold text-sky-700 transition active:scale-[0.98] active:bg-sky-100"
          >
            ထည့်မည်
          </button>

          <button
            type="button"
            onClick={handleCreateVoucher}
            className="flex items-center justify-center rounded-2xl bg-sky-600 py-4.5 text-sm font-bold text-white shadow-md shadow-sky-600/20 transition active:scale-[0.98] active:bg-sky-700"
          >
            ဘောင်ချာ ထုတ်မည်
          </button>
        </div>
      </footer>

      <ProductPickerModal
        isOpen={isProductModalOpen}
        products={products}
        selectedCode={productCode}
        onSelect={(p) => {
          setProductCode(p.code);
          setPriceStr(p.defaultPrice !== undefined ? String(p.defaultPrice) : '');
        }}
        onAddProduct={onAddProductToCatalog}
        onClose={() => setIsProductModalOpen(false)}
      />
    </div>
  );
};
