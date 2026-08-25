import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AdSlot } from '@/components/ad-slot';
import { MdxContent } from '@/components/mdx-content';
import { PhotoFrame } from '@/components/photo-frame';
import { Reveal } from '@/components/reveal';
import { TripCard } from '@/components/trip-card';
import { ButtonLink, Pill } from '@/components/ui';
import { getTrip, getTrips } from '@/lib/content';
import { durationInDays, formatDate, formatDateRange } from '@/lib/utils';

type Params = { params: { slug: string } };

/** Semua halaman trip di-render statis saat build. */
export async function generateStaticParams() {
  const trips = await getTrips();
  return trips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const trip = await getTrip(params.slug);

  if (!trip) return { title: 'Trip tidak ditemukan' };

  return {
    title: trip.title,
    description: trip.excerpt,
    openGraph: {
      type: 'article',
      title: trip.title,
      description: trip.excerpt,
      publishedTime: trip.startDate,
      tags: trip.tags,
    },
    alternates: { canonical: `/destinasi/${trip.slug}` },
  };
}

export default async function TripPage({ params }: Params) {
  const trip = await getTrip(params.slug);

  if (!trip) notFound();

  const allTrips = await getTrips();
  const related = allTrips.filter((item) => item.slug !== trip.slug).slice(0, 2);
  const days = durationInDays(trip.startDate, trip.endDate);

  return (
    <article>
      {/* ---------- HERO ---------- */}
      <header className="relative overflow-hidden bg-hutan text-kabut">
        <div aria-hidden className="kabut-texture absolute inset-0" />

        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <nav aria-label="Remah roti" className="font-mono text-[11px] uppercase tracking-[0.2em] text-kabut/50">
            <Link href="/destinasi" className="focus-ring transition-colors hover:text-surya">
              Destinasi
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            <span className="text-kabut/70">{trip.region}</span>
          </nav>

          <h1 className="mt-6 max-w-4xl text-balance font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
            {trip.title}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-kabut/75">
            {trip.tagline}
          </p>

          <dl className="mt-12 grid gap-6 border-t border-kabut/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-kabut/45">
                Tanggal
              </dt>
              <dd className="mt-2 text-sm text-kabut/85">
                <time dateTime={trip.startDate}>
                  {formatDateRange(trip.startDate, trip.endDate)}
                </time>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-kabut/45">
                Durasi
              </dt>
              <dd className="mt-2 text-sm text-kabut/85">{days} hari</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-kabut/45">
                Wilayah
              </dt>
              <dd className="mt-2 text-sm text-kabut/85">{trip.province}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-kabut/45">
                Rombongan
              </dt>
              <dd className="mt-2 text-sm text-kabut/85">
                {trip.travelers.length} orang
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ---------- FOTO SAMPUL ---------- */}
      <div className="mx-auto -mt-10 max-w-5xl px-5 sm:px-8">
        <PhotoFrame
          src={trip.coverImage}
          alt={trip.coverAlt}
          ratio="wide"
          priority
          sizes="(min-width: 1024px) 64rem, 100vw"
          className="drop-shadow-xl"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
          {/* ---------- NARASI ---------- */}
          <div>
            <MdxContent source={trip.body} />

            {/* ---------- HIKMAH & SYUKUR ---------- */}
            <section
              aria-labelledby="hikmah"
              className="mt-16 rounded-3xl border border-surya/30 bg-surya/10 p-8 sm:p-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-surya-600">
                Penutup perjalanan
              </p>
              <h2
                id="hikmah"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-hutan"
              >
                Hikmah &amp; Syukur
              </h2>

              <ol className="mt-8 space-y-8">
                {trip.gratitude.map((item, index) => (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <li className="border-t border-hutan/10 pt-6 first:border-0 first:pt-0">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.2em] text-surya-600">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-xl font-semibold leading-snug text-hutan">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-prose leading-[1.85] text-hutan/75">
                        {item.body}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>

            {/* ---------- GALERI ---------- */}
            {trip.gallery && trip.gallery.length > 0 ? (
              <section aria-labelledby="galeri" className="mt-16">
                <h2
                  id="galeri"
                  className="font-display text-2xl font-semibold tracking-tight text-hutan"
                >
                  Galeri
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {trip.gallery.map((photo, index) => (
                    <Reveal key={photo.alt} delay={(index % 2) * 0.08}>
                      <PhotoFrame
                        src={photo.src}
                        alt={photo.alt}
                        caption={photo.caption}
                        ratio={index % 3 === 0 ? 'wide' : 'video'}
                        sizes="(min-width: 640px) 50vw, 100vw"
                      />
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* ---------- SIDEBAR: RUTE ---------- */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-surya-600">
              Rute perjalanan
            </h2>

            <ol className="mt-6 space-y-6 border-l border-hutan/15 pl-6">
              {trip.stops.map((stop) => (
                <li key={stop.name} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[27px] top-1.5 block h-2 w-2 rounded-full bg-surya ring-4 ring-kabut"
                  />
                  <p className="font-display text-base font-semibold text-hutan">
                    {stop.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-hutan/45">
                    <time dateTime={stop.date}>{formatDate(stop.date)}</time>
                    {typeof stop.elevation === 'number'
                      ? ` · ${stop.elevation.toLocaleString('id-ID')} mdpl`
                      : ''}
                  </p>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.24em] text-surya-600">
              Rombongan
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {trip.travelers.map((traveler) => (
                <li key={traveler}>
                  <Pill>{traveler}</Pill>
                </li>
              ))}
            </ul>

            {trip.tags.length > 0 ? (
              <>
                <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.24em] text-surya-600">
                  Tag
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {trip.tags.map((tag) => (
                    <li key={tag}>
                      <Pill>{tag}</Pill>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <AdSlot
              slot="trip-sidebar"
              label="Slot iklan sidebar"
              format="rectangle"
              className="mt-10"
            />
          </aside>
        </div>
      </div>

      {/* ---------- TRIP LAIN ---------- */}
      {related.length > 0 ? (
        <section className="border-t border-hutan/10 bg-kabut-200/40">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-hutan">
              Perjalanan lainnya
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.08}>
                  <TripCard trip={item} className="h-full" />
                </Reveal>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/jejak" variant="ghost">
                Lihat timeline lengkap
              </ButtonLink>
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
