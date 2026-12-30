import type { Metadata } from 'next';

import { PageHero } from '@/components/page-hero';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
  description:
    'Kebijakan privasi Hermes — aplikasi pribadi milik pemilik situs ini yang mengakses Gmail, Drive, Sheets, dan Calendar miliknya sendiri.',
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: '1. Tentang aplikasi ini',
    body: [
      'Hermes adalah aplikasi otomasi pribadi (personal assistant) yang dijalankan oleh pemilik situs ini, Nashrul Hendarsyah, di komputernya sendiri. Aplikasi ini bukan layanan publik: tidak ada pengguna lain, tidak ada pendaftaran, dan aplikasi ini tidak diunduh atau diakses oleh pihak ketiga.',
      'Kebijakan ini menjelaskan data apa yang diakses lewat API Google dan bagaimana data tersebut diperlakukan.',
    ],
  },
  {
    title: '2. Data Google yang diakses',
    body: [
      'Dengan izin pemilik akun, Hermes dapat mengakses akun Google pemiliknya sendiri melalui layanan berikut:',
      '• Gmail (baca, kirim, ubah label) — untuk merangkum surel dan mengirim pesan atas permintaan pemilik.',
      '• Google Calendar — untuk membaca dan membuat jadwal milik pemilik.',
      '• Google Drive dan Google Docs — untuk menyimpan serta membaca catatan milik pemilik.',
      '• Google Sheets — untuk mencatat pengeluaran keluarga dan menyusun rekapnya.',
      '• Google Contacts (hanya baca) — untuk mengenali nama pengirim surel.',
    ],
  },
  {
    title: '3. Tujuan penggunaan',
    body: [
      'Data hanya digunakan untuk kepentingan pribadi pemilik akun: mencatat pengeluaran keluarga, menyusun laporan keuangan pribadi, membuat ringkasan surel dan berita, mengelola jadwal, serta menyimpan catatan kerja pribadi.',
      'Data tidak digunakan untuk iklan, tidak dijual, tidak disewakan, dan tidak dipakai untuk melatih model kecerdasan buatan pihak ketiga.',
    ],
  },
  {
    title: '4. Penyimpanan dan pembagian data',
    body: [
      'Seluruh data tetap berada di akun Google milik pemilik. Token izin (OAuth) disimpan di komputer pribadi pemilik dalam berkas yang hanya bisa dibaca oleh pemilik.',
      'Hermes tidak mengirimkan data Google pemilik ke server milik pihak lain. Sebagian data dapat diproses oleh penyedia model bahasa yang dipakai untuk menjalankan asisten, semata-mata untuk menghasilkan jawaban bagi pemilik, tanpa disimpan atau dibagikan oleh pemilik.',
      'Hermes tidak membagikan data yang diperoleh dari API Google kepada pihak ketiga, kecuali bila diwajibkan hukum atau dengan persetujuan tegas pemilik.',
    ],
  },
  {
    title: '5. Limited Use',
    body: [
      'Hermes mematuhi Google API Services User Data Policy, termasuk ketentuan Limited Use. Data yang diperoleh dari API Google hanya digunakan untuk menyediakan fitur yang terlihat oleh pemilik aplikasi (pemilik akun itu sendiri).',
    ],
  },
  {
    title: '6. Menarik izin dan menghapus data',
    body: [
      'Pemilik dapat mencabut seluruh izin kapan saja melalui halaman Keamanan akun Google: https://myaccount.google.com/permissions',
      'Setelah izin dicabut, Hermes tidak lagi dapat mengakses akun Google pemilik dan token yang tersimpan di komputer pemilik menjadi tidak berlaku. Data yang tersimpan di dalam akun Google tetap milik pemilik dan dapat dihapus sendiri kapan saja.',
    ],
  },
  {
    title: '7. Perubahan kebijakan',
    body: [
      'Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan berlaku ketika halaman ini diperbarui.',
    ],
  },
  {
    title: '8. Kontak',
    body: [
      'Pertanyaan tentang kebijakan ini dapat dikirim ke nashrulh@gmail.com.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Kebijakan privasi"
        title="Privasi aplikasi pribadi Hermes"
        description="Aplikasi otomasi ini hanya bekerja untuk satu orang: pemilik akunnya sendiri. Halaman ini menjelaskan data apa yang diakses dan untuk apa. Last updated: 30 December 2026."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-prose space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-hutan">
                {section.title}
              </h2>
              {section.body.map((paragraph, index) => (
                <p key={index} className="mt-4 leading-[1.85] text-hutan/75">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          <div className="border-t border-hutan/10 pt-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-hutan">
              Summary in English
            </h2>
            <p className="mt-4 leading-[1.85] text-hutan/75">
              Hermes is a private, single-user automation app operated by the
              owner of this website for his own Google account. With the
              owner&rsquo;s permission it uses the Gmail, Calendar, Drive, Docs,
              Sheets and Contacts APIs solely to summarise the owner&rsquo;s own
              email, manage his calendar, store his notes and keep his personal
              expense records. Data is not sold, rented, used for advertising or
              shared with third parties, and the app&rsquo;s use of Google user
              data adheres to the Google API Services User Data Policy,
              including its Limited Use requirements. Access can be revoked at
              any time at https://myaccount.google.com/permissions. Contact:
              nashrulh@gmail.com.
            </p>
          </div>

          <p className="text-sm text-hutan/60">
            <a
              href="https://myaccount.google.com/permissions"
              className="underline decoration-surya-600 underline-offset-4"
              rel="noopener noreferrer"
              target="_blank"
            >
              Kelola izin akun Google
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
