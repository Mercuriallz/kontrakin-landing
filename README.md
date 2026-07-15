# Kontrakin — Landing Page

Landing page aplikasi pencari kos & kontrakan, dibangun dengan **Next.js 14 (App Router) + TypeScript + Mantine v7**.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

## Struktur

- `app/layout.tsx` — root layout, memuat font (Fraunces, Plus Jakarta Sans, IBM Plex Mono) dan `MantineProvider`
- `app/page.tsx` — merakit seluruh section landing page
- `theme/theme.ts` — tema Mantine, termasuk palet warna custom:
  - **brown** — diturunkan dari `0xFF6B5540` (warna utama/primary)
  - **taupe** — diturunkan dari `0xFFAE9A8B` (warna sekunder)
  - **sage** — aksen untuk status "Tersedia"
- `components/` — tiap section (`Hero`, `Features`, `HowItWorks`, `Categories`, `Testimonials`, `DownloadCta`, `Footer`) beserta CSS Module masing-masing
- `components/constants.ts` — berisi link Play Store, ubah di sini jika perlu

## Mengganti link Play Store

Edit `PLAY_STORE_URL` di `components/constants.ts`.

## Catatan desain

- Elemen visual khas (signature) di Hero berupa tiga kartu listing yang dibentuk seperti **gantungan kunci kamar** (ada "lubang" di bagian atas, sedikit ditumpuk & dirotasi) — merepresentasikan metafora "cari kos = cari kunci pintu baru".
- Testimoni menggunakan inisial nama sebagai contoh ilustratif; ganti dengan testimoni pengguna asli sebelum dipublikasikan.
