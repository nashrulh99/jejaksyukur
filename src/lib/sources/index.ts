import 'server-only';

import type { ContentSource } from '@/lib/types';

import { mdxSource } from './mdx-source';

/**
 * Titik tukar sumber konten.
 *
 * Rencana upgrade ke headless CMS:
 *   1. Buat `sources/cms-source.ts` yang meng-implement `ContentSource`.
 *   2. Ubah baris di bawah menjadi pemilihan berdasarkan env, mis.
 *      `export const contentSource = process.env.CMS_API_URL ? cmsSource : mdxSource;`
 *   3. Selesai — `lib/content.ts` dan seluruh halaman tidak perlu diubah.
 */
export const contentSource: ContentSource = mdxSource;
