import type { Metadata } from 'next';

import { PageHero, SectionHeading } from '@/components/page-hero';
import { PhotoFrame } from '@/components/photo-frame';
import { Reveal } from '@/components/reveal';
import { ButtonLink } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description:
    'Siapa di balik Jejak Syukur — satu keluarga dengan tujuh anggota yang gemar berjalan pelan dan mencatat perjalanannya.',
};

const PRINSIP = [
  {
    title: 'Pelan itu boleh',
    body: 'Dengan lima anak, kami tidak pernah mengejar target puncak atau daftar tempat. Satu tempat sehari sudah cukup. Yang penting semua sampai dan semua senang.',
  },
  {
    title: 'Anak-anak ikut memutuskan',
    body: 'Sebelum berangkat, kami duduk bersama membuka peta. Mereka memilih satu hal yang ingin dilihat, dan itu masuk daftar — sekecil apa pun.',
  },
  {
    title: 'Tinggalkan tempat lebih bersih',
    body: 'Sampah dibawa turun, tidak memetik apa pun, tidak berisik di tempat orang beribadah atau bekerja. Aturan yang paling sering diingatkan anak-anak sendiri.',
  },
  {
    title: 'Cerita ditulis jujur',
    body: 'Kalau hujan dan gagal naik, ya kami tulis gagal. Kalau ada yang menangis di jalan, itu juga bagian dari perjalanan.',
  },
];

export default function TentangPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang kami"
        title="Tujuh orang, satu mobil, dan banyak sekali bekal"
        description="Jejak Syukur bukan akun travel. Ini buku catatan keluarga yang kebetulan terbuka untuk dibaca siapa saja."
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
          <Reveal>
            <div className="max-w-prose">
              <p className="text-xl leading-[1.75] text-hutan/85">
                Kami mulai menulis di sini setelah menyadari satu hal sederhana:
                foto-foto perjalanan menumpuk di ponsel, tapi ceritanya perlahan
                hilang. Anak yang dulu digendong sampai puncak sekarang sudah
                berjalan sendiri, dan tidak ada yang mencatat kapan tepatnya itu
                berubah.
              </p>

              <p className="mt-6 leading-[1.85] text-hutan/75">
                Maka setiap pulang, kami menyisihkan satu malam untuk menulis. Bukan
                ulasan hotel, bukan panduan wisata — meski informasi praktisnya tetap
                kami sertakan supaya berguna. Yang kami kejar adalah bagian yang
                biasanya hilang: rasa lelah di tanjakan terakhir, bau belerang yang
                menempel di jaket, suara anak bungsu yang bertanya kenapa awan bisa
                berada di bawah kaki kita.
              </p>

              <p className="mt-6 leading-[1.85] text-hutan/75">
                Nama &ldquo;Jejak Syukur&rdquo; dipilih anak-anak. Menurut mereka,
                setiap tempat meninggalkan jejak di kaki, dan setiap jejak sebaiknya
                ditutup dengan terima kasih. Karena itu tiap catatan perjalanan di
                web ini selalu berakhir di bagian yang sama: Hikmah &amp; Syukur.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="space-y-6">
              <PhotoFrame
                alt="Potret keluarga Jejak Syukur di pelataran parkir sebelum berangkat"
                ratio="portrait"
                caption="Foto keluarga sebelum berangkat — nanti diganti dengan potret asli."
                sizes="(min-width: 1024px) 22rem, 100vw"
              />

              <dl className="rounded-2xl border border-hutan/10 bg-white/50 p-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-hutan/10 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/50">
                    Anggota
                  </dt>
                  <dd className="font-display text-lg text-hutan">7 orang</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-hutan/10 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/50">
                    Basis
                  </dt>
                  <dd className="font-display text-lg text-hutan">Jawa Barat</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/50">
                    Gaya jalan
                  </dt>
                  <dd className="font-display text-lg text-hutan">Pelan</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hutan/10 bg-kabut-200/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Prinsip"
              title="Empat hal yang kami sepakati sekeluarga"
            />
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {PRINSIP.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * 0.1}>
                <article className="h-full rounded-2xl border border-hutan/10 bg-white/50 p-7">
                  <h3 className="font-display text-xl font-semibold leading-snug text-hutan">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-[1.8] text-hutan/70">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <div className="rounded-3xl bg-hutan px-8 py-12 text-kabut sm:px-12">
            <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Punya tempat yang menurut Anda cocok untuk kami singgahi?
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-kabut/70">
              Kami senang menerima usulan rute, terutama yang ramah untuk rombongan
              dengan anak kecil.
            </p>
            <ButtonLink
              href="/kontak"
              className="mt-8 bg-surya text-hutan hover:bg-surya-600"
            >
              Kirim pesan
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
