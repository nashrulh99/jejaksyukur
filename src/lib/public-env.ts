/**
 * Nilai konfigurasi yang memang boleh dilihat publik.
 * Aman di-import dari Client Component. Jangan pernah menaruh rahasia di sini.
 */
export const publicEnv = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '',
} as const;

export const siteConfig = {
  name: 'Jejak Syukur',
  tagline: 'Jurnal perjalanan satu keluarga',
  description:
    'Catatan perjalanan keluarga Indonesia — gunung, laut, dan jalan pulang. Setiap jejak kami tutup dengan satu hal: syukur.',
  locale: 'id-ID',
} as const;
