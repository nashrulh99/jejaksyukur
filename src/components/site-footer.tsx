import Link from 'next/link';

import { siteConfig } from '@/lib/public-env';

const LINKS = [
  { href: '/jejak', label: 'Jejak' },
  { href: '/destinasi', label: 'Destinasi' },
  { href: '/cerita', label: 'Cerita' },
  { href: '/tentang', label: 'Tentang Kami' },
  { href: '/kontak', label: 'Kontak' },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-kabut-300/60 bg-hutan text-kabut">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold text-kabut">
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-kabut/70">
            {siteConfig.description}
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-surya">
            Alhamdulillah ala kulli haal
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-kabut/50">
            Halaman
          </p>
          <ul className="mt-4 space-y-2.5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-kabut/80 transition-colors hover:text-surya focus-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-kabut/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-kabut/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
          <span>Dibangun dengan Next.js &amp; rasa syukur</span>
        </div>
      </div>
    </footer>
  );
}
