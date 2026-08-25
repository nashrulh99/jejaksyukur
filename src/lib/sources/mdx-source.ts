import 'server-only';

import fs from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';
import { z } from 'zod';

import type {
  ContentSource,
  Post,
  PostSummary,
  Trip,
  TripSummary,
} from '@/lib/types';
import { estimateReadingTime, sortByDateDesc } from '@/lib/utils';

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tanggal harus berformat YYYY-MM-DD');

const photoSchema = z.object({
  src: z.string().optional(),
  alt: z.string(),
  caption: z.string().optional(),
});

const tripFrontmatterSchema = z.object({
  title: z.string().min(1),
  tagline: z.string().min(1),
  region: z.string().min(1),
  province: z.string().min(1),
  startDate: isoDate,
  endDate: isoDate,
  excerpt: z.string().min(1),
  coverImage: z.string().optional(),
  coverAlt: z.string().min(1),
  tags: z.array(z.string()).default([]),
  travelers: z.array(z.string()).default([]),
  featured: z.boolean().optional(),
  stops: z
    .array(
      z.object({
        name: z.string().min(1),
        date: isoDate,
        elevation: z.number().optional(),
        coordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
        note: z.string().min(1),
      }),
    )
    .min(1),
  gratitude: z
    .array(z.object({ title: z.string().min(1), body: z.string().min(1) }))
    .min(1),
  gallery: z.array(photoSchema).optional(),
});

const postFrontmatterSchema = z.object({
  title: z.string().min(1),
  date: isoDate,
  excerpt: z.string().min(1),
  author: z.string().min(1),
  tags: z.array(z.string()).default([]),
  relatedTrip: z.string().optional(),
});

async function readCollection(collection: 'trips' | 'cerita') {
  const dir = path.join(CONTENT_DIR, collection);
  let files: string[];

  try {
    files = await fs.readdir(dir);
  } catch {
    return [] as { slug: string; raw: string }[];
  }

  const mdx = files.filter((file) => file.endsWith('.mdx'));

  return Promise.all(
    mdx.map(async (file) => ({
      slug: file.replace(/\.mdx$/, ''),
      raw: await fs.readFile(path.join(dir, file), 'utf8'),
    })),
  );
}

function parseTrip(slug: string, raw: string): Trip {
  const { data, content } = matter(raw);
  const parsed = tripFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    // Sengaja dilempar: frontmatter rusak harus menggagalkan build,
    // bukan diam-diam merender halaman setengah jadi.
    throw new Error(
      `Frontmatter tidak valid pada trips/${slug}.mdx:\n${parsed.error.issues
        .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
        .join('\n')}`,
    );
  }

  return { slug, body: content, ...parsed.data };
}

function parsePost(slug: string, raw: string): Post {
  const { data, content } = matter(raw);
  const parsed = postFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Frontmatter tidak valid pada cerita/${slug}.mdx:\n${parsed.error.issues
        .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
        .join('\n')}`,
    );
  }

  return {
    slug,
    body: content,
    readingTime: estimateReadingTime(content),
    ...parsed.data,
  };
}

/**
 * Adapter konten berbasis file MDX.
 * Dibaca sekali saat build (semua halaman statis), jadi tidak ada I/O
 * per-request di production.
 */
export const mdxSource: ContentSource = {
  name: 'mdx',

  async listTrips(): Promise<TripSummary[]> {
    const entries = await readCollection('trips');
    const trips = entries.map(({ slug, raw }) => {
      const { body: _body, ...summary } = parseTrip(slug, raw);
      return summary;
    });

    return trips.sort((a, b) => b.startDate.localeCompare(a.startDate));
  },

  async getTrip(slug: string): Promise<Trip | null> {
    try {
      const raw = await fs.readFile(
        path.join(CONTENT_DIR, 'trips', `${slug}.mdx`),
        'utf8',
      );
      return parseTrip(slug, raw);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  },

  async listPosts(): Promise<PostSummary[]> {
    const entries = await readCollection('cerita');
    const posts = entries.map(({ slug, raw }) => {
      const { body: _body, ...summary } = parsePost(slug, raw);
      return summary;
    });

    return sortByDateDesc(posts);
  },

  async getPost(slug: string): Promise<Post | null> {
    try {
      const raw = await fs.readFile(
        path.join(CONTENT_DIR, 'cerita', `${slug}.mdx`),
        'utf8',
      );
      return parsePost(slug, raw);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  },
};
