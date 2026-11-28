# Eagle Plastic — Mobile Voucher Creator

A mobile-first web application for **Eagle Plastic Co., Ltd.** to create, preview, save, and share customer vouchers on mobile devices (including direct sharing to **Viber**).

## Features

- **Customer & Date Selection**
  - Searchable customer list with inline **Add New Customer** (`Name`, `Address`, `Phone`) persisted in `localStorage`.
  - Custom **Burmese Calendar** with Burmese month/weekday labels, Burmese digits (`၁–၃၁`), and red highlights for weekends (`တနင်္ဂ`, `စနေ`) and Myanmar public/lunar holidays.
- **Fast Mobile Product Entry**
  - Numerically sorted Burmese product catalog with preset prices (plus custom product creation).
  - Large `−` / `+` steppers for **Quantity** (`±10` + quick presets `500`, `1,000`, `1,500`, `2,000`, `3,000`, `5,000`) and **Price** (`±1`).
  - Accepts **Burmese, Thai, and English** keyboard digits and normalizes them cleanly to ASCII digits in the input fields.
  - Optional per-item **Remark** (`မှတ်ချက်`) and live running item list.
- **A4 Voucher Preview & Export**
  - A4-proportioned (`794 × 1123 px`) Eagle Plastic voucher with Burmese labels, Burmese digits (`၀–၉`), `ကျပ်` currency formatting, `Total` / `Advance` / `Balance` summary, and signature (`Lwin` default, editable).
  - **Save to Phone** exports a high-resolution PNG image (`html-to-image`).
  - **Share (Viber)** uses the native mobile Web Share API to share the voucher image directly to Viber or other apps (with automatic download fallback on desktop).
- **Add to Home Screen (iOS & Android)**
  - Includes `public/manifest.webmanifest`, `apple-touch-icon.png` (`180×180`), `icon-192.png`, and `icon-512.png`.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **lucide-react** (icons)
- **html-to-image** (PNG voucher export)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (outputs to dist/)
npm run build
```

## Deployment

The project is configured with `base: './'` in `vite.config.ts`, so the built `dist/` folder can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
