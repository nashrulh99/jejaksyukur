# Jejak Syukur

Website jurnal perjalanan keluarga — Next.js 14 (App Router), TypeScript, Tailwind CSS.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka http://localhost:3000.

| Perintah            | Fungsi                                  |
| ------------------- | --------------------------------------- |
| `npm run dev`       | Server pengembangan                     |
| `npm run build`     | Build produksi (semua halaman statis)   |
| `npm start`         | Menjalankan hasil build                 |
| `npm run lint`      | ESLint (`next/core-web-vitals`)         |
| `npm run typecheck` | `tsc --noEmit`                          |

---

## Struktur

```
src/
├── app/
│   ├── layout.tsx                 # Font, metadata, header/footer
│   ├── page.tsx                   # Beranda: hero + visi + 3 trip terbaru
│   ├── jejak/                     # Timeline scrollytelling
│   ├── destinasi/                 # Grid destinasi
│   │   └── [slug]/                # Detail trip + "Hikmah & Syukur"
│   ├── cerita/                    # Blog reflektif
│   │   └── [slug]/
│   ├── tentang/
│   ├── kontak/
│   │   ├── page.tsx
│   │   └── actions.ts             # Server Action + validasi server-side
│   ├── sitemap.ts / robots.ts
│   └── globals.css
├── components/
│   ├── timeline/
│   │   ├── timeline-track.tsx     # Panel sticky + daftar titik
│   │   └── trail-line.tsx         # Garis jejak yang terisi mengikuti scroll
│   ├── mdx-content.tsx            # Renderer MDX + komponen kustom
│   ├── photo-frame.tsx            # Bingkai foto dengan placeholder
│   ├── ad-slot.tsx                # Placeholder Google AdSense
│   └── ...
├── content/                       # ← SUMBER KONTEN (MDX)
│   ├── trips/*.mdx
│   └── cerita/*.mdx
└── lib/
    ├── types.ts                   # Kontrak model konten
    ├── content.ts                 # API konten yang dipakai halaman
    ├── sources/
    │   ├── index.ts               # Titik tukar sumber konten
    │   └── mdx-source.ts          # Adapter MDX
    ├── validation.ts              # Skema Zod form kontak
    ├── env.ts                     # Env rahasia (server-only)
    └── public-env.ts              # Env publik + konfigurasi situs
```

---

## Menulis konten

### Perjalanan baru

Buat berkas di `src/content/trips/<slug>.mdx`. Nama berkas menjadi URL:
`src/content/trips/papandayan-cipanas-garut.mdx` → `/destinasi/papandayan-cipanas-garut`.

Frontmatter divalidasi dengan Zod saat build. **Kalau ada field yang salah,
build sengaja digagalkan** dengan pesan yang menunjuk berkas dan field-nya —
lebih baik ketahuan saat build daripada halaman terbit setengah jadi.

Field wajib: `title`, `tagline`, `region`, `province`, `startDate`, `endDate`,
`excerpt`, `coverAlt`, `stops` (minimal 1), `gratitude` (minimal 1).
Field opsional: `coverImage`, `tags`, `travelers`, `featured`, `gallery`.

Tanggal selalu berformat `YYYY-MM-DD`.

Setiap entri di `stops` menjadi satu titik di timeline `/jejak`, dan seluruh
titik dari semua trip dirangkai kronologis menjadi satu garis.

Di dalam badan MDX tersedia komponen `<Syukur>…</Syukur>` untuk blok kutipan
syukur di tengah narasi, dan `<PhotoFrame />` untuk menyisipkan foto.

### Tulisan baru

Buat berkas di `src/content/cerita/<slug>.mdx` dengan frontmatter `title`,
`date`, `excerpt`, `author`, `tags`, dan opsional `relatedTrip` (diisi slug
trip terkait). Waktu baca dihitung otomatis.

### Foto

Selama `coverImage` dan `src` di `gallery` dibiarkan kosong, `PhotoFrame`
merender placeholder gradien — bukan gambar rusak. Untuk memasang foto asli:
taruh berkas di `public/images/`, lalu isi `coverImage: '/images/nama.jpg'`.
`next/image` otomatis aktif begitu `src` terisi.

---

## Upgrade ke headless CMS

Halaman tidak pernah membaca berkas MDX secara langsung. Alurnya:

```
halaman → lib/content.ts → lib/sources/index.ts → adapter (mdx-source.ts)
```

Untuk pindah ke Sanity / Contentful / Payload / lainnya:

1. Buat `src/lib/sources/cms-source.ts` yang meng-implement interface
   `ContentSource` dari `src/lib/types.ts` (empat method: `listTrips`,
   `getTrip`, `listPosts`, `getPost`).
2. Ubah satu baris di `src/lib/sources/index.ts`:

   ```ts
   export const contentSource: ContentSource = process.env.CMS_API_URL
     ? cmsSource
     : mdxSource;
   ```

3. Selesai. Tidak ada komponen atau halaman yang perlu diubah.

Token CMS dibaca lewat `serverEnv` di `src/lib/env.ts`, yang ditandai
`server-only` sehingga tidak mungkin ikut ke bundle browser.

---

## Keamanan

**Tidak ada kredensial di sisi client.** `src/lib/env.ts` mengimpor paket
`server-only`; kalau suatu saat berkas itu ter-import dari Client Component,
build langsung gagal. Nilai yang memang publik (URL situs, publisher AdSense)
dipisah di `src/lib/public-env.ts`.

**Validasi form di server.** `src/app/kontak/actions.ts` adalah Server Action.
Atribut `required`/`maxLength` di HTML hanya bantuan UX; kebenarannya
ditentukan skema Zod di `src/lib/validation.ts`. Yang diterapkan:

- sanitasi karakter kontrol dan normalisasi spasi sebelum validasi;
- batas panjang setiap field;
- honeypot (`website`) — kalau terisi, dibalas seolah sukses tanpa diproses;
- rate limit 5 pengiriman per 10 menit per IP;
- pesan error teknis hanya masuk log server, tidak pernah dikirim ke browser.

**Security headers** ada di `next.config.js`: CSP, `X-Content-Type-Options`,
`X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, dan HSTS.
`poweredByHeader` dimatikan.

### Mengetatkan CSP

CSP saat ini memakai `'unsafe-inline'` pada `script-src`. Ini bukan kelalaian:
Next.js App Router menyuntikkan inline bootstrap script untuk streaming RSC,
dan tanpa nonce script itu harus diizinkan. `'unsafe-inline'` pada `style-src`
juga dibutuhkan karena Framer Motion menulis style inline tiap frame.

Versi yang lebih ketat memakai nonce per-request dari `middleware.ts` (lihat
dokumentasi Next.js, *Content Security Policy*). Kalau itu dipasang, **hapus
CSP dari `next.config.js`** — dua header CSP sekaligus membuat browser
menerapkan irisan keduanya dan situs bisa rusak diam-diam.

Host Google AdSense hanya ditambahkan ke CSP ketika
`NEXT_PUBLIC_ADSENSE_CLIENT` diisi, sehingga selama belum monetisasi
policy-nya tetap seketat mungkin.

---

## Monetisasi (AdSense)

Komponen `<AdSlot slot="..." />` sudah terpasang di beranda, `/destinasi`,
`/cerita`, dan sidebar halaman trip. Perilakunya:

| Kondisi                                    | Yang dirender             |
| ------------------------------------------ | ------------------------- |
| `NEXT_PUBLIC_ADSENSE_CLIENT` kosong, dev    | Kotak putus-putus penanda |
| `NEXT_PUBLIC_ADSENSE_CLIENT` kosong, prod   | Tidak ada (null)          |
| `NEXT_PUBLIC_ADSENSE_CLIENT` terisi         | Script + unit iklan asli  |

Untuk mengaktifkan: isi `NEXT_PUBLIC_ADSENSE_CLIENT` (format `ca-pub-…`), ganti
nilai `slot` dengan ID slot dari dashboard AdSense, lalu build ulang — daftar
host di CSP ikut menyesuaikan otomatis.

---

## Desain

| Peran               | Warna     |
| ------------------- | --------- |
| Hijau hutan         | `#16302B` |
| Amber matahari      | `#E89B3C` |
| Krem kabut          | `#F7F2E4` |
| Biru kabut pagi     | `#6FA8AA` |

Tipografi lewat `next/font/google` — **Fraunces** (judul), **Plus Jakarta
Sans** (teks), **JetBrains Mono** (tanggal, label, koordinat). Berkas font
diunduh saat build dan disajikan dari domain sendiri, jadi tidak ada request
ke Google saat runtime dan CSP tidak perlu mengizinkan host font pihak ketiga.

Animasi memakai Framer Motion dan seluruhnya menghormati
`prefers-reduced-motion`: bila pengguna mematikan animasi, konten langsung
tampil dan garis jejak dirender penuh.
