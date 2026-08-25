import type { Metadata } from 'next';

import { PageHero } from '@/components/page-hero';
import { TimelineTrack } from '@/components/timeline/timeline-track';
import { ButtonLink } from '@/components/ui';
import { getTimeline } from '@/lib/content';
import { formatMonthYear } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Jejak',
  description:
    'Timeline kronologis seluruh perjalanan keluarga Jejak Syukur — titik demi titik, dari kaki gunung sampai tepi laut.',
};

export default async function JejakPage() {
  const entries = await getTimeline();
  const first = entries[0];
  const last = entries[entries.length - 1];

  return (
    <>
      <PageHero
        eyebrow="Timeline"
        title="Titik demi titik, sejauh kaki melangkah"
        description="Semua perhentian kami dirangkai menjadi satu garis. Gulir perlahan — garisnya akan ikut berjalan bersama Anda."
      >
        {first && last ? (
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-hutan/50">
            {formatMonthYear(first.stop.date)} — {formatMonthYear(last.stop.date)} ·{' '}
            {entries.length} titik
          </p>
        ) : null}
      </PageHero>

      <section className="py-20 sm:py-28">
        {entries.length > 0 ? (
          <TimelineTrack entries={entries} />
        ) : (
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="font-mono text-sm text-hutan/50">
              Belum ada titik perjalanan yang tercatat.
            </p>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="rounded-3xl bg-hutan px-8 py-12 text-kabut sm:px-12">
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Ingin membaca ceritanya lebih utuh?
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-kabut/70">
            Tiap titik di atas punya narasi panjang, foto, dan bagian Hikmah &amp;
            Syukur di halaman destinasinya masing-masing.
          </p>
          <ButtonLink
            href="/destinasi"
            className="mt-8 bg-surya text-hutan hover:bg-surya-600"
          >
            Jelajahi destinasi
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
