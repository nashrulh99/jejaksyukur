import Script from 'next/script';

import { publicEnv } from '@/lib/public-env';
import { cn } from '@/lib/utils';

type AdSlotProps = {
  /** ID slot dari dashboard AdSense. */
  slot: string;
  /** Label internal, muncul di placeholder saat development. */
  label?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  className?: string;
};

/**
 * Placeholder Google AdSense.
 *
 * Perilaku:
 *  - NEXT_PUBLIC_ADSENSE_CLIENT kosong + development → kotak putus-putus,
 *    supaya posisi iklan terlihat saat menata layout.
 *  - NEXT_PUBLIC_ADSENSE_CLIENT kosong + production → tidak merender apa pun.
 *  - NEXT_PUBLIC_ADSENSE_CLIENT terisi → memuat script AdSense dan slot asli.
 *
 * Publisher ID AdSense memang bersifat publik (tercantum di HTML halaman),
 * jadi aman berada di variabel NEXT_PUBLIC_. Host AdSense baru masuk ke CSP
 * ketika variabel ini diisi — lihat next.config.js.
 */
export function AdSlot({ slot, label = 'Slot iklan', format = 'auto', className }: AdSlotProps) {
  const client = publicEnv.adsenseClient;

  if (!client) {
    if (process.env.NODE_ENV === 'production') return null;

    return (
      <div
        aria-hidden
        className={cn(
          'flex min-h-[100px] items-center justify-center rounded-2xl border border-dashed border-hutan/25 bg-kabut-200/40 px-4 text-center',
          className,
        )}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/40">
          {label} · {slot}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      <Script
        id="adsbygoogle-init"
        strategy="afterInteractive"
        crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      />
      <ins
        className="adsbygoogle block"
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      <Script id={`adsbygoogle-push-${slot}`} strategy="afterInteractive">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>
    </div>
  );
}
