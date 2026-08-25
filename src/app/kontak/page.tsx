import type { Metadata } from 'next';

import { ContactForm } from '@/components/contact-form';
import { PageHero } from '@/components/page-hero';

export const metadata: Metadata = {
  title: 'Kontak & Kolaborasi',
  description:
    'Hubungi keluarga Jejak Syukur untuk kolaborasi konten, usulan rute, atau sekadar bertanya soal perjalanan.',
};

const KOLABORASI = [
  {
    title: 'Kolaborasi konten',
    body: 'Kami terbuka untuk menulis bersama, terutama tema perjalanan keluarga dan wisata ramah anak.',
  },
  {
    title: 'Usulan rute',
    body: 'Punya tempat yang belum banyak dikunjungi tapi aman untuk rombongan besar? Ceritakan pada kami.',
  },
  {
    title: 'Izin pemakaian tulisan',
    body: 'Tulisan dan foto di web ini boleh dikutip dengan mencantumkan sumber. Untuk pemakaian komersial, kabari dulu.',
  },
];

export default function KontakPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Mari mengobrol"
        description="Isi formulir di bawah ini. Kami membacanya sendiri — tidak ada tim, tidak ada balasan otomatis."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-20">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-hutan">
              Formulir kontak
            </h2>
            <p className="mt-2 max-w-prose leading-relaxed text-hutan/65">
              Semua isian diperiksa di sisi server sebelum diproses. Data yang Anda
              kirim hanya dipakai untuk membalas pesan ini.
            </p>

            <ContactForm />
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-surya-600">
              Yang biasa ditanyakan
            </h2>

            <dl className="mt-6 space-y-6">
              {KOLABORASI.map((item) => (
                <div key={item.title} className="border-t border-hutan/10 pt-5">
                  <dt className="font-display text-lg font-semibold text-hutan">
                    {item.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-hutan/70">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 rounded-2xl border border-hutan/10 bg-kabut-200/50 p-5 font-mono text-[11px] leading-relaxed tracking-wide text-hutan/55">
              Balasan biasanya 1–3 hari. Kalau sedang di jalan dan sinyal susah, bisa
              sedikit lebih lama.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
