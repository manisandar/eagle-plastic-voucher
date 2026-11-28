import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { toBurmeseDigits } from '../utils/exportVoucher';

interface BurmeseDatePickerModalProps {
  isOpen: boolean;
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (isoDate: string) => void;
  onClose: () => void;
}

const BURMESE_MONTHS = [
  'ဇန်နဝါရီ',
  'ဖေဖော်ဝါရီ',
  'မတ်',
  'ဧပြီ',
  'မေ',
  'ဇွန်',
  'ဇူလိုင်',
  'ဩဂုတ်',
  'စက်တင်ဘာ',
  'အောက်တိုဘာ',
  'နိုဝင်ဘာ',
  'ဒီဇင်ဘာ',
];

const BURMESE_WEEKDAYS = ['တနင်္ဂ', 'တနင်္လာ', 'အင်္ဂါ', 'ဗုဒ္ဓ', 'ကြာသ', 'သောကြာ', 'စနေ'];

// Fixed annual Myanmar public holidays (MM-DD)
const FIXED_MYANMAR_HOLIDAYS = new Set([
  '01-01', // International New Year
  '01-04', // Independence Day
  '02-12', // Union Day
  '03-02', // Peasants' Day
  '03-27', // Armed Forces Day
  '04-13', // Thingyan
  '04-14', // Thingyan
  '04-15', // Thingyan
  '04-16', // Thingyan
  '04-17', // Myanmar New Year
  '05-01', // Labour Day
  '07-19', // Martyrs' Day
  '12-25', // Christmas Day
  '12-31', // New Year's Eve
]);

// Lunar / variable Myanmar public holidays (YYYY-MM-DD)
const LUNAR_MYANMAR_HOLIDAYS = new Set([
  // 2025
  '2025-03-13', // Full Moon of Tabaung
  '2025-05-11', // Full Moon of Kason
  '2025-07-09', // Start of Buddhist Lent (Waso)
  '2025-10-06', // Thadingyut
  '2025-11-04', // Tazaungdaing
  '2025-11-14', // National Day
  '2025-12-19', // Kayin New Year
  // 2026
  '2026-03-02', // Full Moon of Tabaung
  '2026-04-30', // Full Moon of Kason
  '2026-07-29', // Start of Buddhist Lent (Waso)
  '2026-10-25', // Thadingyut (Eve)
  '2026-10-26', // Thadingyut Full Moon
  '2026-10-27', // Thadingyut
  '2026-11-23', // Tazaungdaing (Eve)
  '2026-11-24', // Tazaungdaing Full Moon
  '2026-12-04', // National Day
  // 2027
  '2027-01-08', // Kayin New Year
  '2027-03-21', // Full Moon of Tabaung
  '2027-05-19', // Full Moon of Kason
  '2027-07-18', // Start of Buddhist Lent (Waso)
  '2027-10-15', // Thadingyut Full Moon
  '2027-11-13', // Tazaungdaing Full Moon
  '2027-11-23', // National Day
  '2027-12-28', // Kayin New Year
]);

function isMyanmarHoliday(iso: string): boolean {
  const mmdd = iso.slice(5);
  return FIXED_MYANMAR_HOLIDAYS.has(mmdd) || LUNAR_MYANMAR_HOLIDAYS.has(iso);
}

function parseIso(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
    };
  }
  return { year: y, month: m - 1, day: d };
}

function toIso(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export const BurmeseDatePickerModal: React.FC<BurmeseDatePickerModalProps> = ({
  isOpen,
  selectedDate,
  onSelectDate,
  onClose,
}) => {
  const initial = parseIso(selectedDate);
  const [viewYear, setViewYear] = useState(initial.year);
  const [viewMonth, setViewMonth] = useState(initial.month);

  const todayIso = useMemo(() => {
    const now = new Date();
    return toIso(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const days = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push(d);
    }
    return cells;
  }, [viewYear, viewMonth]);

  if (!isOpen) return null;

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectToday = () => {
    onSelectDate(todayIso);
    onClose();
  };

  return (
    <div className="font-myanmar fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-3 sm:items-center">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-sky-600 px-5 py-4 text-white">
          <h2 className="text-lg font-bold">ရက်စွဲ ရွေးချယ်ရန်</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSelectToday}
              className="rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold active:bg-white/30"
            >
              ယနေ့
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 active:bg-white/25"
              aria-label="ပိတ်ရန်"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
          <button
            type="button"
            onClick={goPrevMonth}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 active:bg-slate-200"
            aria-label="ယခင်လ"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="text-center text-lg font-extrabold text-slate-900">
            {BURMESE_MONTHS[viewMonth]} {toBurmeseDigits(viewYear)}
          </div>

          <button
            type="button"
            onClick={goNextMonth}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 active:bg-slate-200"
            aria-label="နောက်လ"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 px-3 pt-3 text-center">
          {BURMESE_WEEKDAYS.map((wd, idx) => (
            <div
              key={wd}
              className={`py-1.5 text-[11px] font-bold ${
                idx === 0 || idx === 6 ? 'text-rose-500' : 'text-slate-400'
              }`}
            >
              {wd}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5 p-3 pb-5">
          {days.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-12" />;
            }
            const iso = toIso(viewYear, viewMonth, day);
            const isSelected = iso === selectedDate;
            const isToday = iso === todayIso;
            const isWeekendOrHoliday =
              idx % 7 === 0 || idx % 7 === 6 || isMyanmarHoliday(iso);

            return (
              <button
                key={iso}
                type="button"
                onClick={() => {
                  onSelectDate(iso);
                  onClose();
                }}
                className={`flex h-12 items-center justify-center rounded-2xl text-base font-bold transition active:scale-95 ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                    : isToday
                    ? 'border-2 border-sky-500 bg-sky-50 text-sky-700'
                    : isWeekendOrHoliday
                    ? 'bg-rose-50/70 text-rose-600 hover:bg-rose-100/70'
                    : 'bg-slate-50 text-slate-800 hover:bg-sky-50'
                }`}
              >
                {toBurmeseDigits(day)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
