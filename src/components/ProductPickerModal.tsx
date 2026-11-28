import React, { useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import type { Product } from '../types/voucher';

interface ProductPickerModalProps {
  isOpen: boolean;
  products: Product[];
  selectedCode?: string;
  onSelect: (product: Product) => void;
  onAddProduct: (data: Omit<Product, 'id'>) => Product;
  onClose: () => void;
}

const BURMESE_TO_ASCII: Record<string, string> = {
  '၀': '0',
  '၁': '1',
  '၂': '2',
  '၃': '3',
  '၄': '4',
  '၅': '5',
  '၆': '6',
  '၇': '7',
  '၈': '8',
  '၉': '9',
};

function extractLeadingNumber(code: string): number {
  const normalized = code.replace(/[၀-၉]/g, (ch) => BURMESE_TO_ASCII[ch] ?? ch);
  const match = normalized.match(/\d+/);
  return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER;
}

export const ProductPickerModal: React.FC<ProductPickerModalProps> = ({
  isOpen,
  products,
  selectedCode,
  onSelect,
  onAddProduct,
  onClose,
}) => {
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = !q
      ? [...products]
      : products.filter(
          (p) =>
            p.code.toLowerCase().includes(q) ||
            (p.name && p.name.toLowerCase().includes(q))
        );
    return list.sort((a, b) => {
      const numDiff = extractLeadingNumber(a.code) - extractLeadingNumber(b.code);
      if (numDiff !== 0) return numDiff;
      return a.code.localeCompare(b.code);
    });
  }, [products, search]);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    const created = onAddProduct({
      code: newCode.trim(),
      name: `Fan ${newCode.trim()}`,
      defaultPrice: newPrice ? Number(newPrice) : undefined,
    });
    setNewCode('');
    setNewPrice('');
    setShowAddForm(false);
    setSearch('');
    onSelect(created);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
      <div className="flex items-center justify-between bg-sky-600 px-4 py-3.5 text-white shadow-sm">
        <h2 className="font-myanmar text-lg font-bold">ပစ္စည်း ရွေးချယ်ရန်</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
          aria-label="ပိတ်ရန်"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-slate-200 bg-white p-4 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ပစ္စည်းကုဒ် သို့မဟုတ် အမည် ရှာရန်..."
            className="font-myanmar w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            if (!newCode && search.trim()) setNewCode(search.trim());
          }}
          className="font-myanmar flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sky-400 bg-sky-50 py-3 text-base font-semibold text-sky-700 active:bg-sky-100"
        >
          <Plus className="h-5 w-5" />
          {showAddForm ? 'ပယ်ဖျက်ရန်' : 'ပစ္စည်းအသစ် ထည့်ရန်'}
        </button>

        {showAddForm && (
          <form
            onSubmit={handleCreate}
            className="font-myanmar rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  ပစ္စည်းကုဒ် / အမည် *
                </label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="ဥပမာ - ၁၀၆"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  ပုံသေဈေးနှုန်း
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="ဥပမာ - ၄၅၀"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-sky-600 py-3 text-base font-bold text-white active:bg-sky-700"
            >
              သိမ်းဆည်းပြီး ရွေးချယ်မည်
            </button>
          </form>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 content-start">
        {filtered.map((product) => {
          const isSelected = product.code === selectedCode;
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => {
                onSelect(product);
                onClose();
              }}
              className={`flex items-center justify-center rounded-2xl border p-5 text-center transition active:scale-[0.98] ${
                isSelected
                  ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20'
                  : 'border-slate-200 bg-white hover:border-sky-300'
              }`}
            >
              <span className="font-myanmar text-base font-bold leading-snug text-slate-900">
                {product.code}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
