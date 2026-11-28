import { toPng } from 'html-to-image';

export async function generateVoucherPng(element: HTMLElement): Promise<string> {
  return toPng(element, {
    cacheBust: true,
    pixelRatio: 2.5,
    backgroundColor: '#ffffff',
  });
}

export function downloadVoucherPng(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export type ShareResult = 'shared' | 'aborted' | 'fallback';

export async function shareVoucherImage(
  dataUrl: string,
  filename: string,
  customerName: string
): Promise<ShareResult> {
  try {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const file = new File([blob], filename, { type: 'image/png' });

    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      await navigator.share({
        files: [file],
        title: `Eagle Plastic Voucher - ${customerName}`,
        text: `Eagle Plastic Voucher for ${customerName}`,
      });
      return 'shared';
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'aborted';
    }
  }

  // Fallback for browsers without Web Share file support (e.g., desktop)
  downloadVoucherPng(dataUrl, filename);
  return 'fallback';
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${Number(d)}. ${Number(m)}. ${y}`;
}

const BURMESE_DIGITS = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];

export function toBurmeseDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BURMESE_DIGITS[Number(d)]);
}

/**
 * Converts Burmese (၀-၉) and Thai (๐-๙) digits to English ASCII digits (0-9)
 * and strips any non-digit characters.
 */
export function normalizeNumericInput(raw: string): string {
  return raw
    .replace(/[\u1040-\u1049]/g, (ch) => String(ch.charCodeAt(0) - 0x1040))
    .replace(/[\u0E50-\u0E59]/g, (ch) => String(ch.charCodeAt(0) - 0x0e50))
    .replace(/\D/g, '');
}
