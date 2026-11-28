import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Download, Edit3, Share2, UserCog, X } from 'lucide-react';
import type { VoucherData } from '../types/voucher';
import {
  generateVoucherPng,
  normalizeNumericInput,
  saveVoucherToPhone,
  shareVoucherImage,
} from '../utils/exportVoucher';
import { VoucherTemplate } from './VoucherTemplate';

interface PreviewScreenProps {
  data: VoucherData;
  onChangeAdvance: (advance: number) => void;
  onChangeSignName: (name: string) => void;
  onBackToProducts: () => void;
  onBackToEntry: () => void;
  onResetNewVoucher: () => void;
}

export const PreviewScreen: React.FC<PreviewScreenProps> = ({
  data,
  onChangeAdvance,
  onChangeSignName,
  onBackToProducts,
  onBackToEntry,
  onResetNewVoucher,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);
  const [voucherHeight, setVoucherHeight] = useState(1123);
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [savedImagePreview, setSavedImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const availableWidth = containerRef.current.clientWidth;
      const nextScale = Math.min(1, availableWidth / 794);
      setScale(nextScale);
      if (exportRef.current) {
        setVoucherHeight(exportRef.current.offsetHeight);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);
    if (exportRef.current) observer.observe(exportRef.current);

    return () => observer.disconnect();
  }, [data.items.length]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const buildFilename = () => {
    const safeName = (data.customer?.name || 'customer')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 30);
    return `Eagle_Voucher_${safeName}_${data.date}.png`;
  };

  const handleSaveToPhone = async () => {
    if (!exportRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const pngUrl = await generateVoucherPng(exportRef.current);
      const result = await saveVoucherToPhone(
        pngUrl,
        buildFilename(),
        data.customer?.name || 'Customer'
      );
      if (result === 'downloaded') {
        showToast('ဘောင်ချာကို ဖုန်းထဲသို့ သိမ်းဆည်းပြီးပါပြီ။');
      } else if (result === 'preview') {
        setSavedImagePreview(pngUrl);
      }
    } catch {
      showToast('ပုံထုတ်၍မရပါ။ ထပ်မံကြိုးစားပါ။');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareViber = async () => {
    if (!exportRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const pngUrl = await generateVoucherPng(exportRef.current);
      const result = await shareVoucherImage(
        pngUrl,
        buildFilename(),
        data.customer?.name || 'Customer'
      );
      if (result === 'fallback') {
        showToast(
          'ပုံကို သိမ်းဆည်းပြီးပါပြီ။ Viber ဖွင့်၍ ပေးပို့နိုင်ပါသည်။'
        );
      }
    } catch {
      showToast('ပေးပို့၍မရပါ။ ဖုန်းထဲသိမ်းမည် ကို အသုံးပြုပါ။');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="font-myanmar flex min-h-dvh flex-col bg-slate-100">
      {/* Top Navigation with Back Buttons */}
      <header className="sticky top-0 z-20 bg-sky-600 px-3 py-3 text-white shadow-sm">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToProducts}
            className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold active:bg-white/25"
          >
            <ArrowLeft className="h-4 w-4" />
            ပစ္စည်းများ
          </button>

          <button
            type="button"
            onClick={onBackToEntry}
            className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold active:bg-white/25"
          >
            <UserCog className="h-4 w-4" />
            ဝယ်သူ / ရက်စွဲ
          </button>

          <button
            type="button"
            onClick={onResetNewVoucher}
            className="rounded-xl bg-white/20 px-3 py-2 text-xs font-bold active:bg-white/30"
          >
            အသစ်
          </button>
        </div>
      </header>

      {/* Main Preview Area */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-3 py-4">
        {toast && (
          <div className="rounded-xl bg-slate-800 px-4 py-2.5 text-center text-sm font-medium text-white shadow">
            {toast}
          </div>
        )}

        {/* Scaled Voucher Preview */}
        <div ref={containerRef} className="w-full overflow-hidden rounded-xl shadow-md">
          <div
            style={{
              width: 794 * scale,
              height: voucherHeight * scale,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: 794,
              }}
            >
              <VoucherTemplate data={data} />
            </div>
          </div>
        </div>

        {/* Hidden Unscaled Voucher for Crisp 720px PNG Export */}
        <div className="pointer-events-none fixed -left-[9999px] top-0 opacity-100">
          <div ref={exportRef}>
            <VoucherTemplate data={data} />
          </div>
        </div>

        {/* Quick-Edit Advance & Sign */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
            <Edit3 className="h-3.5 w-3.5" />
            ဘောင်ချာ အချက်အလက် (ထပ်ဖြည့်ရန်)
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                စရန်ငွေ
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={data.advance || ''}
                onChange={(e) =>
                  onChangeAdvance(Number(normalizeNumericInput(e.target.value)) || 0)
                }
                placeholder="0"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                လတ်မှတ်အမည်
              </label>
              <input
                type="text"
                value={data.signName}
                onChange={(e) => onChangeSignName(e.target.value)}
                placeholder="Lwin"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Save & Share (Viber) Buttons */}
      <footer className="sticky bottom-0 border-t border-slate-200 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <button
            type="button"
            disabled={isExporting}
            onClick={handleSaveToPhone}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-sky-600 bg-sky-50 py-4 text-sm font-bold text-sky-700 transition active:scale-[0.98] disabled:opacity-50"
          >
            <Download className="h-5 w-5" />
            ဖုန်းထဲသိမ်းမည်
          </button>

          <button
            type="button"
            disabled={isExporting}
            onClick={handleShareViber}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#7360f2] py-4 text-sm font-bold text-white shadow-md shadow-[#7360f2]/25 transition active:scale-[0.98] active:bg-[#604de0] disabled:opacity-50"
          >
            <Share2 className="h-5 w-5" />
            Viber သို့ ပို့မည်
          </button>
        </div>
      </footer>

      {/* iOS Long-Press Save Fallback Modal */}
      {savedImagePreview && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/95 p-4 text-white">
          <div className="flex items-center justify-between pb-3">
            <p className="text-sm font-bold text-sky-300">
              ပုံကို ဖိနှိပ်ပြီး &ldquo;Save Image&rdquo; ကို နှိပ်ပါ
            </p>
            <button
              type="button"
              onClick={() => setSavedImagePreview(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"
              aria-label="ပိတ်ရန်"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto">
            <img
              src={savedImagePreview}
              alt="Eagle Plastic Voucher"
              className="max-h-full w-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};
