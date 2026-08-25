import Link from 'next/link';

import { AdSlot } from '@/components/ad-slot';
import { SectionHeading } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { TripCard } from '@/components/trip-card';
import { ButtonLink } from '@/components/ui';
import { getFeaturedTrips, getPosts, getTrips } from '@/lib/content';
import { formatDate } from '@/lib/utils';

const VISI = [
  {
    label: '01',
    title: 'Mencatat, bukan memamerkan',
    body: 'Setiap perjalanan kami tulis apa adanya: yang indah, yang melelahkan, dan yang membuat kami belajar. Anak-anak kelak bisa membacanya sebagai arsip keluarga.',
  },
  {
    label: '02',
    title: 'Menutup dengan syukur',
    body: 'Tiap cerita punya bagian "Hikmah & Syukur" — satu paragraf yang memaksa kami berhenti sebentar dan menghitung nikmat yang sering terlewat.',
  },
  {
    label: '03',
    title: 'Berguna untuk keluarga lain',
    body: 'Rute, biaya, dan pertimbangan membawa anak kecil kami tulis sedetail mungkin, supaya keluarga lain tidak perlu mulai dari nol.',
  },
];

export default async function BerandaPage() {
  const [featured, trips, posts] = await Promise.all([
    getFeaturedTrips(3),
    getTrips(),
    getPosts(),
  ]);

  const latestPost = posts[0];
  const totalStops = trips.reduce((sum, trip) => sum + trip.stops.length, 0);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-hutan text-kabut">
        <div aria-hidden className="kabut-texture absolute inset-0" />
        <div
          aria-hidden
          className="absolute -right-24 top-10 h-72 w-72 animate-drift rounded-full bg-surya/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
          <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.28em] text-surya">
            Jurnal perjalanan keluarga
          </p>

          <h1
            className="mt-7 max-w-4xl animate-fade-up text-balance font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ animationDelay: '80ms' }}
          >
            Setiap langkah kami tinggalkan{' '}
            <span className="text-surya">jejak syukur</span>.
          </h1>

          <p
            className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-kabut/75 sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Kami satu keluarga — ayah, ibu, dan lima anak — yang berjalan pelan dari
            satu tempat ke tempat lain. Web ini menyimpan apa yang kami lihat, apa
            yang kami rasakan, dan pelajaran yang kami bawa pulang.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '240ms' }}
          >
            <ButtonLink
              href="/jejak"
              className="bg-surya text-hutan hover:bg-surya-600"
            >
              Susuri timeline
            </ButtonLink>
            <ButtonLink
              href="/destinasi"
              variant="ghost"
              className="border-kabut/25 text-kabut hover:border-surya hover:text-surya"
            >
              Lihat destinasi
            </ButtonLink>
          </div>

          <dl
            className="mt-16 grid max-w-2xl animate-fade-up grid-cols-3 gap-6 border-t border-kabut/15 pt-8"
            style={{ animationDelay: '320ms' }}
          >
            {[
              { value: trips.length, label: 'Perjalanan' },
              { value: totalStops, label: 'Titik lokasi' },
              { value: 7, label: 'Anggota keluarga' },
            ].map((stat) => (
              // flex-col-reverse: angka tampil di atas, tapi urutan dt lalu dd
              // di DOM tetap benar untuk pembaca layar.
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-kabut/50">
                  {stat.label}
                </dt>
                <dd className="font-display text-4xl font-semibold text-kabut">
                  {String(stat.value).padStart(2, '0')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- VISI ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Kenapa web ini ada"
            title="Sebuah arsip kecil tentang perjalanan dan rasa cukup"
            description="Tiga hal yang kami pegang setiap kali menulis di sini."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {VISI.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.1}>
              <article className="h-full border-t border-hutan/15 pt-6">
                <p className="font-mono text-xs tracking-[0.2em] text-surya-600">
                  {item.label}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-hutan">
                  {item.title}
                </h3>
                <p className="mt-3 leading-[1.8] text-hutan/70">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- TRIP TERBARU ---------- */}
      <section className="border-y border-hutan/10 bg-kabut-200/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="Perjalanan terbaru"
              title="Yang baru saja kami lalui"
              description="Catatan terakhir dari jalan yang kami tempuh bersama."
              action={
                <ButtonLink href="/destinasi" variant="ghost">
                  Semua destinasi
                </ButtonLink>
              }
            />
          </Reveal>

          {featured.length > 0 ? (
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((trip, index) => (
                <Reveal key={trip.slug} delay={index * 0.1}>
                  <TripCard trip={trip} priority={index === 0} className="h-full" />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-10 font-mono text-sm text-hutan/50">
              Belum ada perjalanan yang dipublikasikan.
            </p>
          )}
        </div>
      </section>

      {/* ---------- SLOT IKLAN (nonaktif sampai AdSense diisi) ---------- */}
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <AdSlot slot="beranda-tengah" label="Slot iklan beranda" />
      </div>

      {/* ---------- CERITA TERBARU ---------- */}
      {latestPost ? (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <div className="grid gap-10 rounded-3xl border border-hutan/10 bg-white/50 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-surya-600">
                  Tulisan terbaru
                </p>
                <h2 className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight text-hutan sm:text-4xl">
                  <Link
                    href={`/cerita/${latestPost.slug}`}
                    className="focus-ring rounded-sm"
                  >
                    {latestPost.title}
                  </Link>
                </h2>
                <p className="mt-4 max-w-xl leading-[1.8] text-hutan/70">
                  {latestPost.excerpt}
                </p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/45">
                  {formatDate(latestPost.date)} · {latestPost.readingTime} menit baca
                </p>
              </div>
              <ButtonLink href="/cerita">Baca cerita</ButtonLink>
            </div>
          </Reveal>
        </section>
      ) : null}
    </>
  );
}
