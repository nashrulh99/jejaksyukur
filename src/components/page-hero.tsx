import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <section className={cn('border-b border-hutan/10 bg-kabut-200/50', className)}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-surya-600">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-hutan sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description ? (
          <div className="mt-5 max-w-2xl text-base leading-relaxed text-hutan/70 sm:text-lg">
            {description}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div>
        {eyebrow ? (
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-surya-600">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-3 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-hutan sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-xl leading-relaxed text-hutan/65">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
