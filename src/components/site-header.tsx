'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

const NAV = [
  { href: '/jejak', label: 'Jejak' },
  { href: '/destinasi', label: 'Destinasi' },
  { href: '/cerita', label: 'Cerita' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/kontak', label: 'Kontak' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Tutup menu mobile setiap kali pindah halaman.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-hutan/10 bg-kabut/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md focus-ring"
          aria-label="Jejak Syukur — beranda"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-hutan">
            <span className="h-2 w-2 rounded-full bg-surya transition-transform duration-500 group-hover:scale-150" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-hutan">
            Jejak Syukur
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors focus-ring',
                      active
                        ? 'text-hutan'
                        : 'text-hutan/55 hover:text-hutan',
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-surya" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-hutan/15 text-hutan focus-ring md:hidden"
        >
          <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none">
            {open ? (
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 5h14M2 9h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Navigasi utama (mobile)"
          className="border-t border-hutan/10 bg-kabut md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-3 sm:px-8">
            {NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block border-b border-hutan/5 py-3 font-display text-lg last:border-0',
                      active ? 'text-surya-600' : 'text-hutan',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
