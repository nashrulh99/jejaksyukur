import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

import { PhotoFrame } from '@/components/photo-frame';
import { cn } from '@/lib/utils';

/**
 * Komponen yang tersedia di dalam file MDX.
 * Tambahkan di sini kalau butuh blok kustom baru di naskah cerita.
 */
const components = {
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      {...props}
      className="mt-12 scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-hutan sm:text-3xl"
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      {...props}
      className="mt-9 scroll-mt-24 font-display text-xl font-semibold tracking-tight text-hutan"
    />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p {...props} className="mt-5 leading-[1.85] text-hutan/80" />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul {...props} className="mt-5 list-disc space-y-2 pl-5 text-hutan/80 marker:text-surya" />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol {...props} className="mt-5 list-decimal space-y-2 pl-5 text-hutan/80 marker:text-surya" />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => (
    <li {...props} className="leading-[1.8]" />
  ),
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      {...props}
      className="my-8 border-l-2 border-surya bg-kabut-200/50 py-4 pl-6 pr-4 font-display text-lg italic leading-relaxed text-hutan"
    />
  ),
  hr: () => <hr className="my-12 border-hutan/10" />,
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong {...props} className="font-semibold text-hutan" />
  ),
  code: (props: ComponentPropsWithoutRef<'code'>) => (
    <code
      {...props}
      className="rounded bg-hutan/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-hutan"
    />
  ),
  a: ({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) => {
    const isInternal = href.startsWith('/') || href.startsWith('#');
    const className =
      'font-medium text-hutan underline decoration-surya decoration-2 underline-offset-4 transition-colors hover:text-surya-600';

    if (isInternal) {
      return <Link href={href} className={className} {...props} />;
    }

    // Link keluar selalu diberi rel yang aman.
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className={className}
        {...props}
      />
    );
  },
  PhotoFrame,
  /** Blok kutipan syukur, dipakai di tengah narasi. */
  Syukur: ({ children }: { children: React.ReactNode }) => (
    <div className="my-10 rounded-2xl border border-surya/30 bg-surya/[0.08] p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-surya-600">
        Catatan syukur
      </p>
      <div className="mt-3 font-display text-lg leading-relaxed text-hutan">
        {children}
      </div>
    </div>
  ),
};

/**
 * next-mdx-remote v5 mengekspor async Server Component, sementara tipe JSX
 * React 18 belum mengenali komponen async. Cast tipis ini menjaga file tetap
 * type-safe tanpa menyebar @ts-ignore.
 */
const Mdx = MDXRemote as unknown as (props: {
  source: string;
  components?: Record<string, unknown>;
}) => JSX.Element;

export function MdxContent({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  return (
    <div className={cn('max-w-prose', className)}>
      <Mdx source={source} components={components} />
    </div>
  );
}
