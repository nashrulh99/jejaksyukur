'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRef, useState } from 'react';

import { TrailLine } from '@/components/timeline/trail-line';
import type { TimelineEntry } from '@/lib/content';
import { cn, formatDate, formatDateRange } from '@/lib/utils';

/**
 * Timeline scrollytelling.
 *
 * Panel kiri (desktop) bersifat sticky dan berganti isi mengikuti titik yang
 * sedang berada di tengah viewport — jadi konteks perjalanan tetap terlihat
 * sementara mata membaca titik demi titik di kolom kanan.
 */
export function TimelineTrack({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const active = entries[activeIndex] ?? entries[0];

  if (!active) return null;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-16">
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-surya-600">
            Sedang dibaca
          </p>

          <motion.div
            key={active.trip.slug}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4"
          >
            <h2 className="font-display text-2xl font-semibold leading-tight text-hutan">
              {active.trip.title}
            </h2>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/50">
              {formatDateRange(active.trip.startDate, active.trip.endDate)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-hutan/65">
              {active.trip.tagline}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-hutan/15">
                <motion.div
                  className="h-px bg-surya"
                  animate={{
                    width: (active.stopIndex / active.totalStops) * 100 + '%',
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-hutan/55">
                {String(active.stopIndex).padStart(2, '0')}/
                {String(active.totalStops).padStart(2, '0')}
              </span>
            </div>

            <Link
              href={'/destinasi/' + active.trip.slug}
              className="focus-ring mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan underline decoration-surya decoration-2 underline-offset-4 transition-colors hover:text-surya-600"
            >
              Buka cerita lengkap &rarr;
            </Link>
          </motion.div>
        </div>
      </aside>

      <div ref={containerRef} className="relative pb-10 pl-9 sm:pl-12">
        <TrailLine containerRef={containerRef} />

        <ol className="space-y-14 sm:space-y-20">
          {entries.map((entry, index) => (
            <TimelineStop
              key={entry.trip.slug + '-' + entry.stop.name + '-' + entry.stop.date}
              entry={entry}
              isActive={index === activeIndex}
              onEnter={() => setActiveIndex(index)}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

function TimelineStop({
  entry,
  isActive,
  onEnter,
}: {
  entry: TimelineEntry;
  isActive: boolean;
  onEnter: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const { trip, stop, isTripStart, stopIndex, totalStops } = entry;

  return (
    <li className="relative">
      {/* Sensor setinggi kartu: titik ini dianggap "sedang dibaca" begitu ada
          bagiannya yang menyentuh pita tengah viewport. Sengaja memakai
          seluruh tinggi kartu, bukan satu titik, supaya tidak ada celah saat
          pengguna menggulir cepat. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 block"
        onViewportEnter={onEnter}
        viewport={{ margin: '-45% 0px -45% 0px', amount: 'some' }}
      />

      <span
        aria-hidden
        className={cn(
          'absolute -left-9 top-1.5 flex h-[23px] w-[23px] items-center justify-center rounded-full border transition-colors duration-500 sm:-left-12 sm:h-[31px] sm:w-[31px]',
          isActive ? 'border-surya bg-surya/20' : 'border-hutan/20 bg-kabut',
        )}
      >
        <span
          className={cn(
            'block rounded-full transition-all duration-500',
            isActive ? 'h-2.5 w-2.5 bg-surya' : 'h-1.5 w-1.5 bg-hutan/35',
          )}
        />
      </span>

      {isTripStart ? (
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-pagi-600 lg:hidden">
          {trip.title}
        </p>
      ) : null}

      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'rounded-3xl border p-6 transition-colors duration-500 sm:p-8',
          isActive ? 'border-surya/40 bg-white/70' : 'border-hutan/10 bg-white/40',
        )}
      >
        <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <time
            dateTime={stop.date}
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-surya-600"
          >
            {formatDate(stop.date)}
          </time>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/40">
            titik {stopIndex} dari {totalStops}
          </span>
        </header>

        <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-hutan sm:text-3xl">
          {stop.name}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-hutan/45">
          <span>{trip.province}</span>
          {typeof stop.elevation === 'number' ? (
            <>
              <span aria-hidden>&middot;</span>
              <span>{stop.elevation.toLocaleString('id-ID')} mdpl</span>
            </>
          ) : null}
          {stop.coordinates ? (
            <>
              <span aria-hidden>&middot;</span>
              <span>
                {stop.coordinates.lat.toFixed(3)}, {stop.coordinates.lng.toFixed(3)}
              </span>
            </>
          ) : null}
        </div>

        <p className="mt-4 max-w-prose leading-[1.85] text-hutan/75">{stop.note}</p>

        <Link
          href={'/destinasi/' + trip.slug}
          className="focus-ring mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/60 transition-colors hover:text-surya-600"
        >
          {trip.title} &rarr;
        </Link>
      </motion.article>
    </li>
  );
}
