import type { Metadata } from 'next';
import Link from 'next/link';

import { AdSlot } from '@/components/ad-slot';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { Pill } from '@/components/ui';
import { getPosts } from '@/lib/content';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Cerita',
  description:
    'Tulisan reflektif dari perjalanan keluarga Jejak Syukur — tentang jalan, anak-anak, dan rasa cukup.',
};

export default async function CeritaPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero
        eyebrow="Cerita"
        title="Yang tidak muat dalam catatan perjalanan"
        description="Tulisan-tulisan yang lahir setelah ranselnya dibongkar dan rumah kembali sepi."
      />

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
        {posts.length > 0 ? (
          <ul className="space-y-4">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 4) * 0.06}>
                <li>
                  <article className="group relative rounded-3xl border border-hutan/10 bg-white/50 p-7 transition-colors hover:border-surya/50 sm:p-9">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/45">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden>·</span>
                      <span>{post.readingTime} menit baca</span>
                    </div>

                    <h2 className="mt-4 text-balance font-display text-2xl font-semibold leading-snug text-hutan sm:text-3xl">
                      <Link href={`/cerita/${post.slug}`} className="focus-ring rounded-sm">
                        <span className="absolute inset-0" aria-hidden />
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 max-w-2xl leading-[1.8] text-hutan/70">
                      {post.excerpt}
                    </p>

                    {post.tags.length > 0 ? (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <Pill key={tag}>{tag}</Pill>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </li>
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="font-mono text-sm text-hutan/50">
            Belum ada tulisan. Tambahkan berkas MDX baru di{' '}
            <code className="font-mono">src/content/cerita/</code>.
          </p>
        )}

        <AdSlot slot="cerita-bawah" label="Slot iklan cerita" className="mt-16" />
      </section>
    </>
  );
}
