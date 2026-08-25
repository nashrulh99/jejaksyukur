import 'server-only';

import { cache } from 'react';

import { contentSource } from '@/lib/sources';
import type { Post, PostSummary, Trip, TripStop, TripSummary } from '@/lib/types';

/**
 * API konten yang dipakai halaman. Semua dibungkus `cache()` agar satu render
 * pass hanya membaca sumber sekali, walaupun beberapa komponen memintanya.
 */

export const getTrips = cache(async (): Promise<TripSummary[]> => {
  return contentSource.listTrips();
});

export const getTrip = cache(async (slug: string): Promise<Trip | null> => {
  return contentSource.getTrip(slug);
});

export const getPosts = cache(async (): Promise<PostSummary[]> => {
  return contentSource.listPosts();
});

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  return contentSource.getPost(slug);
});

export const getFeaturedTrips = cache(
  async (limit = 3): Promise<TripSummary[]> => {
    const trips = await getTrips();
    const featured = trips.filter((trip) => trip.featured);
    // Kalau belum ada yang ditandai featured, ambil yang terbaru.
    return (featured.length > 0 ? featured : trips).slice(0, limit);
  },
);

export type TimelineEntry = {
  trip: TripSummary;
  stop: TripStop;
  /** Nomor urut titik dalam perjalanannya (1-based). */
  stopIndex: number;
  totalStops: number;
  /** Titik pertama sebuah trip → dipakai untuk merender header tahun/trip. */
  isTripStart: boolean;
};

/**
 * Merangkai seluruh titik dari semua perjalanan menjadi satu garis kronologis
 * (lama → baru), sesuai kebutuhan halaman /jejak.
 */
export const getTimeline = cache(async (): Promise<TimelineEntry[]> => {
  const trips = await getTrips();
  const chronological = [...trips].sort((a, b) =>
    a.startDate.localeCompare(b.startDate),
  );

  return chronological.flatMap((trip) => {
    const stops = [...trip.stops].sort((a, b) => a.date.localeCompare(b.date));

    return stops.map((stop, index) => ({
      trip,
      stop,
      stopIndex: index + 1,
      totalStops: stops.length,
      isTripStart: index === 0,
    }));
  });
});

export const getAllTags = cache(async (): Promise<string[]> => {
  const trips = await getTrips();
  const tags = new Set<string>();
  for (const trip of trips) {
    for (const tag of trip.tags) tags.add(tag);
  }
  return [...tags].sort((a, b) => a.localeCompare(b, 'id-ID'));
});
