import { MapPin, Pencil, Phone, Plus, Search, Trash2, User, X } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Customer } from '../types/voucher';

interface CustomerPickerModalProps {
  isOpen: boolean;
  customers: Customer[];
  selectedCustomerId?: string;
  onSelect: (customer: Customer) => void;
  onAddCustomer: (data: Omit<Customer, 'id'>) => Customer;
  onUpdateCustomer: (customer: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onClose: () => void;
}

export const CustomerPickerModal: React.FC<CustomerPickerModalProps> = ({
  isOpen,
  customers,
  selectedCustomerId,
  onSelect,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  onClose,
}) => {
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const [pendingDeleteCustomer, setPendingDeleteCustomer] = useState<Customer | null>(null);
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (pendingDeleteCustomer && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [pendingDeleteCustomer]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = !q
      ? [...customers]
      : customers.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          c.address.toLowerCase().includes(q)
      );
    return list.sort((a, b) => a.name.localeCompare(b.name, ['my', 'en']));
  }, [customers, search]);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = onAddCustomer({
      name: newName.trim(),
      address: newAddress.trim(),
      phone: newPhone.trim(),
    });
    setNewName('');
    setNewAddress('');
    setNewPhone('');
    setShowAddForm(false);
    setSearch('');
    onSelect(created);
    onClose();
  };

  const startEdit = (customer: Customer, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(customer.id);
    setEditName(customer.name);
    setEditAddress(customer.address);
    setEditPhone(customer.phone);
  };

  const handleSaveEdit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!editName.trim()) return;
    onUpdateCustomer({
      id,
      name: editName.trim(),
      address: editAddress.trim(),
      phone: editPhone.trim(),
    });
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
      {/* Header */}
      <div className="flex items-center justify-between bg-sky-600 px-4 py-3.5 text-white shadow-sm">
        <h2 className="font-myanmar text-lg font-bold">ဝယ်သူ ရွေးချယ်ရန်</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
          aria-label="ပိတ်ရန်"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Search Bar + Add New Customer directly below */}
      <div className="border-b border-slate-200 bg-white p-4 space-y-3 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ဝယ်သူအမည် သို့မဟုတ် ဖုန်းနံပါတ် ရှာရန်..."
            className="font-myanmar w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        {/* Add New Customer Button right below search bar */}
        <button
          type="button"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            if (!newName && search.trim()) {
              setNewName(search.trim());
            }
          }}
          className="font-myanmar flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sky-400 bg-sky-50 py-3.5 text-base font-semibold text-sky-700 transition active:scale-[0.99] active:bg-sky-100"
        >
          <Plus className="h-5 w-5" />
          {showAddForm ? 'ပယ်ဖျက်ရန်' : 'ဝယ်သူအသစ် ထည့်ရန်'}
        </button>

        {/* Inline Add New Customer Form */}
        {showAddForm && (
          <form
            onSubmit={handleCreate}
            className="font-myanmar rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 space-y-3"
          >
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                ဝယ်သူအမည် *
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="ဥပမာ - နှင်းပွင့်"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  လိပ်စာ
                </label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="ဥပမာ - တောင်ဒဂုံ"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  ဖုန်းနံပါတ်
                </label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="ဥပမာ - 09799618704"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-sky-600 py-3 text-base font-bold text-white shadow-sm active:bg-sky-700"
            >
              သိမ်းဆည်းပြီး ရွေးချယ်မည်
            </button>
          </form>
        )}
      </div>

      {/* Customer List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {filtered.length === 0 ? (
          <div className="font-myanmar py-12 text-center text-slate-500">
            <p className="text-base font-medium">ကိုက်ညီသော ဝယ်သူ မတွေ့ပါ။</p>
            <p className="mt-1 text-sm">အသစ်ထည့်ရန် အပေါ်ရှိ &ldquo;ဝယ်သူအသစ် ထည့်ရန်&rdquo; ကို နှိပ်ပါ။</p>
          </div>
        ) : (
          filtered.map((customer) => {
            const isSelected = customer.id === selectedCustomerId;
            const isEditing = editingId === customer.id;

            if (isEditing) {
              return (
                <form
                  key={customer.id}
                  onSubmit={(e) => handleSaveEdit(e, customer.id)}
                  className="font-myanmar rounded-2xl border-2 border-sky-500 bg-sky-50/70 p-4 space-y-2.5"
                >
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      ဝယ်သူအမည် *
                    </label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        လိပ်စာ
                      </label>
                      <input
                        type="text"
                        value={editAddress}
                        onChange={(e) => setEditAddress(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        ဖုန်းနံပါတ်
                      </label>
                      <input
                        type="tel"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="flex-1 rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-bold text-slate-700 active:bg-slate-100"
                    >
                      ပယ်ဖျက်ရန်
                    </button>
                    <button
                      type="submit"
                      className="flex-1 rounded-xl bg-sky-600 py-2.5 text-sm font-bold text-white active:bg-sky-700"
                    >
                      သိမ်းဆည်းမည်
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDeleteCustomer(customer)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-sm font-bold text-rose-600 transition active:bg-rose-100"
                  >
                    <Trash2 className="h-4 w-4" />
                    ဖျက်ရန်
                  </button>
                </form>
              );
            }

            return (
              <div
                key={customer.id}
                onClick={() => {
                  onSelect(customer);
                  onClose();
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelect(customer);
                    onClose();
                  }
                }}
                className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition active:scale-[0.99] ${isSelected
                    ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-500/20'
                    : 'border-slate-200 bg-white hover:border-sky-300'
                  }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-base font-bold text-slate-900">
                        {customer.name}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        {customer.address && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {customer.address}
                          </span>
                        )}
                        {customer.phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5" />
                            {customer.phone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => startEdit(customer, e)}
                    aria-label={`${customer.name} ပြင်ရန်`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-sky-100 hover:text-sky-700 active:bg-sky-200"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
      {/* Delete Customer Confirmation Dialog */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-customer-dialog-title"
        onClose={(e) => {
          const action = e.currentTarget.returnValue;
          e.currentTarget.returnValue = '';
          if (action === 'delete' && pendingDeleteCustomer) {
            onDeleteCustomer(pendingDeleteCustomer.id);
            setEditingId(null);
          }
          setPendingDeleteCustomer(null);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-transparent p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-xs"
      >
        {pendingDeleteCustomer && (
          <div className="font-myanmar rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="space-y-1">
              <h1
                id="delete-customer-dialog-title"
                className="text-base font-bold text-slate-900"
              >
                ဝယ်သူ ဖျက်ရန် သေချာပါသလား?
              </h1>
              <p className="text-sm font-semibold text-slate-700">
                {pendingDeleteCustomer.name}
                {pendingDeleteCustomer.address ? ` (${pendingDeleteCustomer.address})` : ''}
              </p>
            </div>
            <form method="dialog" className="flex gap-2 pt-1">
              <button
                type="submit"
                value="cancel"
                autoFocus
                className="flex-1 rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-bold text-slate-700 active:bg-slate-100"
              >
                ပယ်ဖျက်ရန်
              </button>
              <button
                type="submit"
                value="delete"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-rose-600 py-2.5 text-sm font-bold text-white active:bg-rose-700"
              >
                <Trash2 className="h-4 w-4" />
                ဖျက်မည်
              </button>
            </form>
          </div>
        )}
      </dialog>
    </div>
  );
};
