import { ButtonLink } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-5 py-28 sm:px-8 sm:py-36">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-surya-600">
        404
      </p>
      <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-hutan sm:text-5xl">
        Sepertinya kita salah belokan
      </h1>
      <p className="mt-5 max-w-lg leading-relaxed text-hutan/70">
        Halaman yang Anda cari tidak ada — mungkin sudah dipindah, atau tautannya
        keliru. Mari kembali ke jalur utama.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <ButtonLink href="/">Kembali ke beranda</ButtonLink>
        <ButtonLink href="/jejak" variant="ghost">
          Buka timeline
        </ButtonLink>
      </div>
    </section>
  );
}
