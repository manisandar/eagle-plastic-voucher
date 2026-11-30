import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Customer } from '../types/voucher';
import { formatDisplayDate, toBurmeseDigits } from '../utils/exportVoucher';
import { BurmeseDatePickerModal } from './BurmeseDatePickerModal';
import { CustomerPickerModal } from './CustomerPickerModal';

interface EntryScreenProps {
  customer: Customer | null;
  date: string;
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  onAddCustomer: (data: Omit<Customer, 'id'>) => Customer;
  onUpdateCustomer: (customer: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onChangeDate: (date: string) => void;
  onNext: () => void;
}

export const EntryScreen: React.FC<EntryScreenProps> = ({
  customer,
  date,
  customers,
  onSelectCustomer,
  onAddCustomer,
  onUpdateCustomer,
  onDeleteCustomer,
  onChangeDate,
  onNext,
}) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);

  const canProceed = Boolean(customer && date);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50">
      {/* Branded Header */}
      <header className="bg-gradient-to-b from-sky-600 via-sky-500 to-sky-400 px-5 pb-7 pt-6 text-center text-white shadow-md">
        <div className="mx-auto flex max-w-md flex-col items-center">
          <img
            src="./assets/eagle-logo.png"
            alt="Eagle Plastic"
            className="h-18 w-auto object-contain drop-shadow-sm"
          />
          <p className="font-myanmar mt-1 text-sm font-medium text-sky-50">
            ယပ်တောင်အမျိုးမျိုးဖြန့်ချိရေး
          </p>
        </div>
      </header>

      {/* Main Content: ONLY TWO EXTRA-BIG BUTTONS */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-5 py-6">
        {/* Big Button 1: Choose Customer Name */}
        <button
          type="button"
          onClick={() => setIsCustomerModalOpen(true)}
          className={`flex min-h-[175px] w-full flex-col items-center justify-center rounded-3xl border-2 px-6 py-11 text-center shadow-sm transition active:scale-[0.98] ${
            customer
              ? 'border-sky-500 bg-white ring-4 ring-sky-500/10'
              : 'border-slate-200 bg-white hover:border-sky-300'
          }`}
        >
          <span className="font-myanmar block text-[25px] font-extrabold leading-snug text-slate-900">
            {customer ? customer.name : 'ဝယ်သူအမည် ရွေးချယ်ရန်'}
          </span>
          {customer && (customer.address || customer.phone) && (
            <span className="font-myanmar mt-2 block text-sm font-medium text-slate-500">
              {[customer.address, customer.phone].filter(Boolean).join(' • ')}
            </span>
          )}
        </button>

        {/* Big Button 2: Choose Date (Opens Custom Burmese Calendar) */}
        <button
          type="button"
          onClick={() => setIsDateModalOpen(true)}
          className="flex min-h-[175px] w-full flex-col items-center justify-center rounded-3xl border-2 border-slate-200 bg-white px-6 py-11 text-center shadow-sm transition hover:border-sky-300 active:scale-[0.98]"
        >
          <span className="font-myanmar block text-[25px] font-extrabold leading-snug text-slate-900">
            ရက်စွဲ ရွေးချယ်ရန်
          </span>
          <span className="font-myanmar mt-2 block text-xl font-bold text-sky-700">
            {toBurmeseDigits(formatDisplayDate(date))}
          </span>
        </button>

        {/* Continue CTA once customer & date are chosen */}
        {canProceed && (
          <button
            type="button"
            onClick={onNext}
            className="font-myanmar mt-1 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-sky-600 py-5 text-lg font-bold text-white shadow-lg shadow-sky-600/25 transition active:scale-[0.98] active:bg-sky-700"
          >
            ရှေ့ဆက်ရန် (ပစ္စည်းထည့်မည်)
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </main>

      <CustomerPickerModal
        isOpen={isCustomerModalOpen}
        customers={customers}
        selectedCustomerId={customer?.id}
        onSelect={onSelectCustomer}
        onAddCustomer={onAddCustomer}
        onUpdateCustomer={onUpdateCustomer}
        onDeleteCustomer={onDeleteCustomer}
        onClose={() => setIsCustomerModalOpen(false)}
      />

      <BurmeseDatePickerModal
        isOpen={isDateModalOpen}
        selectedDate={date}
        onSelectDate={onChangeDate}
        onClose={() => setIsDateModalOpen(false)}
      />
    </div>
  );
};
