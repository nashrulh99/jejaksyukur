import type { Metadata } from 'next';

import { AdSlot } from '@/components/ad-slot';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { TripCard } from '@/components/trip-card';
import { Pill } from '@/components/ui';
import { getAllTags, getTrips } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Destinasi',
  description:
    'Kumpulan tempat yang sudah kami singgahi bersama keluarga — gunung, pantai, dan kota kecil di antaranya.',
};

export default async function DestinasiPage() {
  const [trips, tags] = await Promise.all([getTrips(), getAllTags()]);

  return (
    <>
      <PageHero
        eyebrow="Destinasi"
        title="Tempat-tempat yang sudah kami singgahi"
        description="Setiap kartu adalah satu perjalanan utuh: rutenya, suasananya, dan apa yang kami bawa pulang darinya."
      >
        {tags.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Pill key={tag}>{tag}</Pill>
            ))}
          </div>
        ) : null}
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {trips.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip, index) => (
              <Reveal key={trip.slug} delay={(index % 3) * 0.08}>
                <TripCard trip={trip} priority={index < 3} className="h-full" />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="font-mono text-sm text-hutan/50">
            Belum ada destinasi yang dipublikasikan.
          </p>
        )}

        <AdSlot slot="destinasi-bawah" label="Slot iklan destinasi" className="mt-16" />
      </section>
    </>
  );
}
