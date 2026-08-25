/* eslint-disable @typescript-eslint/no-var-requires */

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Host yang dibutuhkan Google AdSense. Hanya ditambahkan ke CSP kalau slot
 * iklan benar-benar diaktifkan lewat NEXT_PUBLIC_ADSENSE_CLIENT — supaya
 * selama belum monetisasi, policy-nya tetap seketat mungkin.
 */
const adsEnabled = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);

const adsScript = adsEnabled
  ? ['https://pagead2.googlesyndication.com', 'https://partner.googleadservices.com', 'https://tpc.googlesyndication.com']
  : [];
const adsFrame = adsEnabled
  ? ['https://googleads.g.doubleclick.net', 'https://tpc.googlesyndication.com']
  : [];
const adsImg = adsEnabled
  ? ['https://pagead2.googlesyndication.com', 'https://googleads.g.doubleclick.net']
  : [];
const adsConnect = adsEnabled ? ['https://pagead2.googlesyndication.com'] : [];

/**
 * Catatan soal 'unsafe-inline' pada script-src:
 * Next.js App Router menyuntikkan inline bootstrap script (self.__next_f.push)
 * untuk streaming RSC. Tanpa nonce, inline script itu wajib diizinkan.
 * Versi yang lebih ketat = CSP berbasis nonce yang di-generate per-request di
 * middleware.ts (lihat catatan di README, bagian "Mengetatkan CSP").
 * Jangan pasang dua header CSP sekaligus: browser akan menerapkan irisan
 * keduanya dan situs bisa rusak diam-diam.
 *
 * 'unsafe-inline' pada style-src memang dibutuhkan: Framer Motion menulis
 * style inline pada setiap frame animasi.
 */
const csp = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `object-src 'none'`,
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} ${adsScript.join(' ')}`,
  `style-src 'self' 'unsafe-inline'`,
  // next/font/google mengunduh font saat build dan menyajikannya dari domain
  // sendiri, jadi tidak perlu mengizinkan fonts.gstatic.com sama sekali.
  `font-src 'self' data:`,
  `img-src 'self' data: blob: ${adsImg.join(' ')}`,
  `connect-src 'self' ${adsConnect.join(' ')}${isDev ? ' ws: http://localhost:*' : ''}`,
  `frame-src ${adsFrame.length ? adsFrame.join(' ') : "'none'"}`,
  `manifest-src 'self'`,
  `worker-src 'self' blob:`,
  ...(isDev ? [] : ['upgrade-insecure-requests']),
]
  .map((directive) => directive.replace(/\s+/g, ' ').trim())
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    // Saat foto dipindah ke CDN/headless CMS, daftarkan host-nya di sini.
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
