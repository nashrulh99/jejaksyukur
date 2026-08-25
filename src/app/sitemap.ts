import type { MetadataRoute } from 'next';

import { getPosts, getTrips } from '@/lib/content';
import { publicEnv } from '@/lib/public-env';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = publicEnv.siteUrl.replace(/\/$/, '');
  const [trips, posts] = await Promise.all([getTrips(), getPosts()]);

  const staticRoutes = ['', '/jejak', '/destinasi', '/cerita', '/tentang', '/kontak'];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.7,
    })),
    ...trips.map((trip) => ({
      url: `${base}/destinasi/${trip.slug}`,
      lastModified: new Date(`${trip.endDate}T00:00:00Z`),
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${base}/cerita/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
