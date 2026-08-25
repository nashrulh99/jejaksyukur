import Link from 'next/link';

import { PhotoFrame } from '@/components/photo-frame';
import type { TripSummary } from '@/lib/types';
import { cn, durationInDays, formatDateRange } from '@/lib/utils';

type TripCardProps = {
  trip: TripSummary;
  className?: string;
  priority?: boolean;
};

export function TripCard({ trip, className, priority = false }: TripCardProps) {
  const days = durationInDays(trip.startDate, trip.endDate);

  return (
    <article
      className={cn(
        'group relative flex flex-col rounded-3xl border border-hutan/10 bg-white/60 p-4 transition-colors hover:border-surya/50',
        className,
      )}
    >
      <PhotoFrame
        src={trip.coverImage}
        alt={trip.coverAlt}
        ratio="video"
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/50">
          {trip.province} · {days} hari
        </p>

        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-hutan">
          <Link href={`/destinasi/${trip.slug}`} className="focus-ring rounded-sm">
            {/* Overlay agar seluruh kartu bisa diklik tanpa menumpuk link. */}
            <span className="absolute inset-0" aria-hidden />
            {trip.title}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-hutan/65">
          {trip.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-hutan/10 pt-4">
          <time
            dateTime={trip.startDate}
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/55"
          >
            {formatDateRange(trip.startDate, trip.endDate)}
          </time>
          <span
            aria-hidden
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-surya-600 transition-transform duration-300 group-hover:translate-x-1"
          >
            Baca &rarr;
          </span>
        </div>
      </div>
    </article>
  );
}
