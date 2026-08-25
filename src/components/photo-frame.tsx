import Image from 'next/image';

import { cn } from '@/lib/utils';

type PhotoFrameProps = {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  /** Rasio bingkai. */
  ratio?: 'video' | 'square' | 'portrait' | 'wide';
  priority?: boolean;
  sizes?: string;
};

const RATIO: Record<NonNullable<PhotoFrameProps['ratio']>, string> = {
  video: 'aspect-[4/3]',
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
  wide: 'aspect-[16/9]',
};

/** Gradien deterministik dari teks — dua judul berbeda dapat warna berbeda. */
function seedAngle(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 360;
  }
  return hash;
}

/**
 * Bingkai foto yang aman dipakai sebelum foto asli tersedia.
 * Selama `src` kosong, yang dirender adalah placeholder dekoratif —
 * bukan <img> rusak. Isi `src` (path di /public atau URL CDN) untuk
 * langsung mengaktifkan next/image.
 */
export function PhotoFrame({
  src,
  alt,
  caption,
  className,
  ratio = 'video',
  priority = false,
  sizes = '(min-width: 1024px) 33vw, 100vw',
}: PhotoFrameProps) {
  const angle = seedAngle(alt);

  return (
    <figure className={cn('group', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl bg-hutan-700 ring-1 ring-hutan/10',
          RATIO[ratio],
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${angle}deg, #16302B 0%, #2A564C 45%, #6FA8AA 100%)`,
            }}
          >
            <div className="absolute inset-0 opacity-40 [background:radial-gradient(120%_80%_at_50%_120%,#E89B3C_0%,transparent_60%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 [background:linear-gradient(to_top,rgba(22,48,43,0.85),transparent)]" />
            <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-kabut/70">
              foto menyusul
            </span>
          </div>
        )}
        {!src && <span className="sr-only">{alt}</span>}
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-xs leading-relaxed text-hutan/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
