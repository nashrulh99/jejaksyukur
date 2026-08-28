# Foto

Semua berkas di folder ini disajikan apa adanya dari domain sendiri
(`public/images/x.jpg` → `https://jejaksyukur.id/images/x.jpg`), jadi tidak
perlu menyentuh CSP maupun `remotePatterns` di `next.config.js`.

## Struktur

Satu folder per trip, namanya **persis sama** dengan slug berkas MDX-nya:

```
public/images/trips/<slug-trip>/
```

`src/content/trips/papandayan-cipanas-garut.mdx`
→ `public/images/trips/papandayan-cipanas-garut/`

## Penamaan berkas

| Berkas             | Dipakai di                                  |
| ------------------ | ------------------------------------------- |
| `cover.jpg`        | `coverImage` — hero besar di halaman trip    |
| `01-<nama>.jpg`    | `gallery[0]` — urutan menentukan tata letak  |
| `02-<nama>.jpg`    | `gallery[1]`                                 |
| dst.               |                                              |

Aturan nama: huruf kecil semua, pemisah tanda hubung, tanpa spasi dan tanpa
karakter selain `a-z 0-9 - .`. Awalan angka dipakai supaya urutan di galeri
sama dengan urutan berkas di folder.

Foto ke-1, ke-4, ke-7 dst. dirender rasio 16:9 (`wide`), sisanya 4:3 — lihat
`src/app/destinasi/[slug]/page.tsx`. Pilih foto lanskap untuk posisi itu.

## Ukuran & format

- **Format**: JPEG. `next/image` mengonversi otomatis ke AVIF/WebP saat
  disajikan, jadi tidak perlu dikonversi manual.
- **Lebar**: maksimal 2400 px. Lebih dari itu hanya membesarkan repo tanpa
  menambah ketajaman — `cover` dirender paling lebar 1024 px, galeri 640 px.
- **Ukuran berkas**: usahakan di bawah 600 KB per foto. Repo git menyimpan
  setiap versi berkas selamanya, jadi lebih baik dikecilkan sebelum di-commit.
- **Jangan** taruh foto RAW/HEIC di sini.

## Setelah menyalin foto

Isi `coverImage` dan `gallery[].src` di berkas MDX terkait dengan path
absolut dari root situs:

```yaml
coverImage: '/images/trips/papandayan-cipanas-garut/cover.jpg'
gallery:
  - src: '/images/trips/papandayan-cipanas-garut/01-jalur-berbatu.jpg'
    alt: 'Anak-anak berjalan beriringan di jalur berbatu menuju kawah'
    caption: 'Jalur berbatu selepas Camp David, sekitar pukul empat sore.'
```

Selama `src` masih kosong, `PhotoFrame` merender placeholder gradien —
bukan gambar rusak. Jadi mengisi galeri bisa dicicil.

`alt` wajib dan bukan hiasan: itu yang dibacakan pembaca layar dan yang
tampil kalau foto gagal dimuat. Tulis apa yang terlihat, bukan "foto 1".
