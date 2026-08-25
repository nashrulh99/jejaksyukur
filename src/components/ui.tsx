import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/lib/utils';

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: 'primary' | 'ghost';
};

export function ButtonLink({
  className,
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-all focus-ring',
        variant === 'primary' &&
          'bg-hutan text-kabut hover:bg-hutan-600 hover:gap-3',
        variant === 'ghost' &&
          'border border-hutan/20 text-hutan hover:border-surya hover:text-surya-600',
        className,
      )}
      {...props}
    />
  );
}

export function Pill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-hutan/15 bg-kabut-200/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-hutan/70',
        className,
      )}
    >
      {children}
    </span>
  );
}
