/**
 * Model konten Jejak Syukur.
 *
 * Tipe di file ini adalah *kontrak* antara halaman dan sumber konten.
 * Sekarang sumbernya file MDX (src/content), nanti bisa headless CMS —
 * selama adapter-nya mengembalikan bentuk yang sama, halaman tidak berubah.
 */

export type Coordinates = {
  lat: number;
  lng: number;
};

/** Satu titik perhentian dalam sebuah perjalanan (jadi node di timeline). */
export type TripStop = {
  /** Nama tempat, mis. "Tegal Alun". */
  name: string;
  /** Tanggal ISO (YYYY-MM-DD) saat titik ini disinggahi. */
  date: string;
  /** Ketinggian dalam mdpl, opsional — dipakai sebagai label mono. */
  elevation?: number;
  coordinates?: Coordinates;
  /** Satu-dua kalimat suasana di titik ini. */
  note: string;
};

/** Bagian "Hikmah & Syukur" — inti dari jurnal ini. */
export type GratitudeNote = {
  title: string;
  body: string;
};

export type Photo = {
  /** Path di /public atau URL CDN. Kosongkan untuk memakai placeholder. */
  src?: string;
  alt: string;
  caption?: string;
};

export type TripFrontmatter = {
  title: string;
  /** Sub-judul pendek untuk kartu dan hero. */
  tagline: string;
  region: string;
  province: string;
  startDate: string;
  endDate: string;
  excerpt: string;
  coverImage?: string;
  coverAlt: string;
  tags: string[];
  travelers: string[];
  featured?: boolean;
  stops: TripStop[];
  gratitude: GratitudeNote[];
  gallery?: Photo[];
};

export type Trip = TripFrontmatter & {
  slug: string;
  /** Isi MDX mentah (narasi perjalanan). */
  body: string;
};

export type TripSummary = Omit<Trip, 'body'>;

export type PostFrontmatter = {
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  /** Slug trip terkait, kalau tulisan ini lahir dari sebuah perjalanan. */
  relatedTrip?: string;
  readingTime?: number;
};

export type Post = PostFrontmatter & {
  slug: string;
  body: string;
};

export type PostSummary = Omit<Post, 'body'>;

/**
 * Kontrak sumber konten. Implementasi MDX ada di `sources/mdx-source.ts`.
 * Untuk pindah ke headless CMS: tulis implementasi baru dari interface ini,
 * lalu tukar di `sources/index.ts`. Tidak ada halaman yang perlu disentuh.
 */
export type ContentSource = {
  readonly name: string;
  listTrips(): Promise<TripSummary[]>;
  getTrip(slug: string): Promise<Trip | null>;
  listPosts(): Promise<PostSummary[]>;
  getPost(slug: string): Promise<Post | null>;
};
