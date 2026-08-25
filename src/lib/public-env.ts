/**
 * Nilai konfigurasi yang memang boleh dilihat publik.
 * Aman di-import dari Client Component. Jangan pernah menaruh rahasia di sini.
 */

/**
 * Normalisasi URL situs agar selalu valid untuk `new URL()` (dipakai sebagai
 * `metadataBase` di layout). Menangani tiga kasus yang umum terjadi di Vercel:
 *   1. variable tidak diset / kosong        → fallback http://localhost:3000
 *   2. tanpa protokol ("jejaksyukur.id")    → otomatis diberi https://
 *   3. ber-protokol penuh                   → dipakai apa adanya
 */
function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return 'http://localhost:3000';
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export const publicEnv = {
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() ?? '',
} as const;

export const siteConfig = {
  name: 'Jejak Syukur',
  tagline: 'Jurnal perjalanan satu keluarga',
  description:
    'Catatan perjalanan keluarga Indonesia — gunung, laut, dan jalan pulang. Setiap jejak kami tutup dengan satu hal: syukur.',
  locale: 'id-ID',
} as const;
