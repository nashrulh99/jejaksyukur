import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MdxContent } from '@/components/mdx-content';
import { Pill } from '@/components/ui';
import { getPost, getPosts, getTrip } from '@/lib/content';
import { formatDate } from '@/lib/utils';

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost(params.slug);

  if (!post) return { title: 'Tulisan tidak ditemukan' };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    alternates: { canonical: `/cerita/${post.slug}` },
  };
}

export default async function PostPage({ params }: Params) {
  const post = await getPost(params.slug);

  if (!post) notFound();

  const relatedTrip = post.relatedTrip ? await getTrip(post.relatedTrip) : null;

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <nav
        aria-label="Remah roti"
        className="font-mono text-[11px] uppercase tracking-[0.2em] text-hutan/45"
      >
        <Link href="/cerita" className="focus-ring transition-colors hover:text-surya-600">
          Cerita
        </Link>
      </nav>

      <header className="mt-6 border-b border-hutan/10 pb-10">
        <h1 className="text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight text-hutan sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-hutan/45">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.author}</span>
          <span aria-hidden>·</span>
          <span>{post.readingTime} menit baca</span>
        </div>
      </header>

      <MdxContent source={post.body} className="mt-2" />

      {post.tags.length > 0 ? (
        <div className="mt-14 flex flex-wrap gap-2 border-t border-hutan/10 pt-8">
          {post.tags.map((tag) => (
            <Pill key={tag}>{tag}</Pill>
          ))}
        </div>
      ) : null}

      {relatedTrip ? (
        <aside className="mt-10 rounded-3xl border border-hutan/10 bg-kabut-200/50 p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-surya-600">
            Perjalanan terkait
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold leading-snug text-hutan">
            <Link
              href={`/destinasi/${relatedTrip.slug}`}
              className="focus-ring rounded-sm underline decoration-surya decoration-2 underline-offset-4"
            >
              {relatedTrip.title}
            </Link>
          </h2>
          <p className="mt-3 leading-relaxed text-hutan/70">{relatedTrip.excerpt}</p>
        </aside>
      ) : null}
    </article>
  );
}
