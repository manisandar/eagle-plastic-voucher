import React from 'react';
import { Phone } from 'lucide-react';
import type { VoucherData } from '../types/voucher';
import { formatDisplayDate, toBurmeseDigits } from '../utils/exportVoucher';

interface VoucherTemplateProps {
  data: VoucherData;
}

const MIN_ROWS = 14;

export const VoucherTemplate: React.FC<VoucherTemplateProps> = ({ data }) => {
  const { customer, date, items, advance, signName } = data;
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  const balance = Math.max(0, total - (advance || 0));
  const rowCount = Math.max(MIN_ROWS, items.length);

  return (
    <div
      className="relative flex min-h-[1123px] w-[794px] select-none flex-col justify-between overflow-hidden bg-white text-slate-900 shadow-lg"
      style={{
        fontFamily: "'Inter', 'Noto Sans Myanmar', sans-serif",
        background:
          'linear-gradient(180deg, #32b2ef 0%, #83d9ff 14%, #dbf4ff 26%, #e8f8ff 85%, #8fdcff 100%)',
      }}
    >
      <div>
        {/* Header Section */}
        <div className="px-8 pt-5 pb-3">
          <div className="flex flex-col items-center text-center">
            <img
              src="./assets/eagle-logo.png"
              alt="Eagle Plastic"
              className="h-[122px] w-auto object-contain drop-shadow-sm"
            />
            <div className="font-myanmar mt-1 text-center text-[22px] font-bold tracking-wide text-slate-900">
              ယပ်တောင်အမျိုးမျိုးဖြန့်ချိရေး
            </div>
          </div>

          {/* Addresses & Phones */}
          <div className="font-myanmar mt-3 flex flex-wrap items-center justify-between gap-x-4 text-[14.5px] font-medium text-slate-900">
            <span>လိပ်စာ(၁) (ဎ/၅၆)၊စက်မှုလမ်း၊အောင်မင်္ဂလာအဝေးပြေးဝန်း။</span>
            <span>လိပ်စာ(၂) (၃၃၂)၊ဆရာစံလမ်း၊(၂/ခ)ရပ်ကွက်၊မင်္ဂလာဒုံ။</span>
          </div>
          <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[16px] font-bold tracking-wide text-slate-900">
            <Phone className="h-4 w-4 shrink-0 fill-slate-900 text-slate-900" />
            <span>09 965054335, 09 5054335, 09 771180951</span>
          </div>

          {/* Customer & Date Meta — Fixed label widths for exact vertical alignment */}
          <div className="font-myanmar mt-4 grid grid-cols-12 gap-x-6 gap-y-3 text-[17px]">
            <div className="col-span-7 flex items-baseline">
              <span className="w-[74px] shrink-0 text-[16px] font-bold text-slate-800">
                အမည်
              </span>
              <div className="min-h-[28px] flex-1 border-b-2 border-dotted border-slate-700 px-2 text-[19px] font-extrabold text-slate-950">
                {customer?.name || ''}
              </div>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-[56px] shrink-0 text-[16px] font-bold text-slate-800">
                ရက်စွဲ
              </span>
              <div className="min-h-[28px] flex-1 border-b-2 border-dotted border-slate-700 px-2 text-center text-[18px] font-extrabold text-slate-950">
                {toBurmeseDigits(formatDisplayDate(date))}
              </div>
            </div>

            <div className="col-span-7 flex items-baseline">
              <span className="w-[74px] shrink-0 text-[16px] font-bold text-slate-800">
                လိပ်စာ
              </span>
              <div className="min-h-[28px] flex-1 border-b-2 border-dotted border-slate-700 px-2 text-[19px] font-extrabold text-slate-950">
                {customer?.address || ''}
              </div>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-[56px] shrink-0 text-[16px] font-bold text-slate-800">
                ဖုန်း
              </span>
              <div className="min-h-[28px] flex-1 border-b-2 border-dotted border-slate-700 px-2 text-center text-[18px] font-extrabold text-slate-950">
                {toBurmeseDigits(customer?.phone || '')}
              </div>
            </div>
          </div>
        </div>

        {/* 6-Column Table (reduced Remark column width) */}
        <div className="px-8 pt-2">
          <div className="overflow-hidden rounded-t-lg">
            {/* Table Header */}
            <div className="font-myanmar grid grid-cols-[52px_1fr_102px_88px_138px_112px] gap-[2px] bg-[#28a9e0] text-center text-[15px] font-bold text-white">
              <div className="py-2.5">စဉ်</div>
              <div className="py-2.5">အမျိုးအမည်</div>
              <div className="py-2.5">အရေအတွက်</div>
              <div className="py-2.5">နှုန်း</div>
              <div className="py-2.5">သင့်ငွေ</div>
              <div className="py-2.5">မှတ်ချက်</div>
            </div>

            {/* Table Rows */}
            <div className="mt-[4px] space-y-[4px]">
              {Array.from({ length: rowCount }).map((_, index) => {
                const item = items[index];
                return (
                  <div
                    key={item ? item.id : `empty-${index}`}
                    className="grid grid-cols-[52px_1fr_102px_88px_138px_112px] gap-[3px] text-[19px] font-bold text-slate-900"
                  >
                    <div className="font-myanmar flex h-[40px] items-center justify-center rounded-[4px] border border-[#38b6ff] bg-white">
                      {item ? toBurmeseDigits(index + 1) : ''}
                    </div>
                    <div className="font-myanmar flex h-[40px] items-center truncate rounded-[4px] border border-[#38b6ff] bg-white px-2.5">
                      {item ? item.productCode : ''}
                    </div>
                    <div className="font-myanmar flex h-[40px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-2.5">
                      {item ? toBurmeseDigits(item.qty.toLocaleString()) : ''}
                    </div>
                    <div className="font-myanmar flex h-[40px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-2.5">
                      {item ? toBurmeseDigits(item.price.toLocaleString()) : ''}
                    </div>
                    <div className="font-myanmar flex h-[40px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-2.5">
                      {item ? toBurmeseDigits(item.amount.toLocaleString()) : ''}
                    </div>
                    <div className="font-myanmar flex h-[40px] items-center truncate rounded-[4px] border border-[#38b6ff] bg-white px-2 text-[19px] font-medium text-slate-700">
                      {item?.remark || ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="px-8 pt-4 pb-6">
        <div className="flex items-end justify-between">
          {/* Signature */}
          <div className="pb-2">
            <div className="flex items-baseline gap-2">
              <span className="font-myanmar shrink-0 whitespace-nowrap text-[17px] font-bold text-slate-900">
                လတ်မှတ်:
              </span>
              <div
                className="min-w-[190px] border-b-2 border-dotted border-slate-800 px-3 text-center text-[28px] font-bold leading-none text-slate-900"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                {signName || ''}
              </div>
            </div>
          </div>

          {/* Summary Boxes with ကျပ် */}
          <div className="w-[330px] space-y-[5px]">
            <div className="grid grid-cols-[115px_1fr] gap-[5px]">
              <div className="font-myanmar flex h-[38px] items-center justify-center rounded-[4px] bg-[#28a9e0] text-[15px] font-bold text-white">
                စုစုပေါင်း
              </div>
              <div className="font-myanmar flex h-[38px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-3 text-[16.5px] font-extrabold text-slate-900">
                {toBurmeseDigits(total.toLocaleString())} ကျပ်
              </div>
            </div>

            <div className="grid grid-cols-[115px_1fr] gap-[5px]">
              <div className="font-myanmar flex h-[38px] items-center justify-center rounded-[4px] bg-[#28a9e0] text-[15px] font-bold text-white">
                စရန်ငွေ
              </div>
              <div className="font-myanmar flex h-[38px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-3 text-[16px] font-bold text-slate-900">
                {advance > 0 ? `${toBurmeseDigits(advance.toLocaleString())} ကျပ်` : ''}
              </div>
            </div>

            <div className="grid grid-cols-[115px_1fr] gap-[5px]">
              <div className="font-myanmar flex h-[38px] items-center justify-center rounded-[4px] bg-[#28a9e0] text-[15px] font-bold text-white">
                ကျန်ငွေ
              </div>
              <div className="font-myanmar flex h-[38px] items-center justify-end rounded-[4px] border border-[#38b6ff] bg-white px-3 text-[16.5px] font-extrabold text-slate-900">
                {toBurmeseDigits(balance.toLocaleString())} ကျပ်
              </div>
            </div>
          </div>
        </div>

        {/* Thank You at the bottom-most */}
        <p className="font-myanmar mt-5 text-center text-[18px] font-bold text-slate-900">
          ဝယ်ယူအားပေးမှုအတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။
        </p>
      </div>
    </div>
  );
};
