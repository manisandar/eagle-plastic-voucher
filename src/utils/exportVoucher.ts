import { toPng } from 'html-to-image';

export function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export async function generateVoucherPng(element: HTMLElement): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const options = {
    cacheBust: true,
    pixelRatio: 2.5,
    backgroundColor: '#ffffff',
  };

  // iOS Safari <foreignObject> often needs a warm-up pass so embedded images & fonts render
  if (isIosDevice()) {
    await toPng(element, options);
  }

  return toPng(element, options);
}

export async function dataUrlToFile(dataUrl: string, filename: string): Promise<File> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return new File([blob], filename, { type: 'image/png' });
}

export function downloadVoucherPng(dataUrl: string, filename: string): void {
  // Convert data URL to Blob URL for reliable downloads on Android & Desktop
  const parts = dataUrl.split(',');
  const byteString = atob(parts[1] || '');
  const mimeMatch = parts[0]?.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  const blob = new Blob([ab], { type: mime });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.download = filename;
  link.href = blobUrl;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
}

export type SaveResult = 'downloaded' | 'shared' | 'preview' | 'aborted';

export async function saveVoucherToPhone(
  dataUrl: string,
  filename: string,
  customerName: string
): Promise<SaveResult> {
  if (isIosDevice()) {
    try {
      const file = await dataUrlToFile(dataUrl, filename);
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: `Eagle Plastic Voucher - ${customerName}`,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'aborted';
      }
    }
    // Fallback on iOS if Share Sheet is unavailable: show image modal for long-press Save Image
    return 'preview';
  }

  // Android & Desktop: direct Blob download
  downloadVoucherPng(dataUrl, filename);
  return 'downloaded';
}

export type ShareResult = 'shared' | 'aborted' | 'fallback';

export async function shareVoucherImage(
  dataUrl: string,
  filename: string,
  customerName: string
): Promise<ShareResult> {
  try {
    const file = await dataUrlToFile(dataUrl, filename);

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
