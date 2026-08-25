import { z } from 'zod';

/**
 * Skema form kontak.
 *
 * Sumber kebenaran validasi ada di server (dipakai oleh Server Action di
 * `app/kontak/actions.ts`). Skema yang sama diekspor untuk client hanya
 * sebagai bantuan UX — bukan pengganti validasi server.
 */

/** Buang karakter kontrol & rapikan spasi sebelum divalidasi/disimpan. */
export function sanitize(value: string) {
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim();
}

const trimmed = (schema: z.ZodString) => z.string().transform(sanitize).pipe(schema);

export const CONTACT_TOPICS = [
  'Kolaborasi konten',
  'Undangan / liputan perjalanan',
  'Pertanyaan rute & itinerary',
  'Lainnya',
] as const;

export const contactSchema = z.object({
  name: trimmed(
    z
      .string()
      .min(2, 'Nama minimal 2 karakter.')
      .max(80, 'Nama maksimal 80 karakter.'),
  ),
  email: trimmed(
    z
      .string()
      .min(1, 'Email wajib diisi.')
      .max(160, 'Email terlalu panjang.')
      .email('Format email belum benar.'),
  ),
  topic: z.enum(CONTACT_TOPICS, {
    errorMap: () => ({ message: 'Pilih salah satu topik.' }),
  }),
  message: trimmed(
    z
      .string()
      .min(20, 'Ceritakan sedikit lebih panjang, minimal 20 karakter.')
      .max(2000, 'Pesan maksimal 2000 karakter.'),
  ),
  /**
   * Honeypot: field tersembunyi yang hanya diisi oleh bot.
   * Kalau terisi, submission ditolak tanpa memberi petunjuk ke pengirim.
   */
  website: z.string().max(0).optional().or(z.literal('')),
  // Checkbox mengirim 'on' saat dicentang, dan tidak mengirim apa pun saat
  // tidak. Divalidasi sebagai string supaya pesan errornya tetap berbahasa
  // Indonesia (union/literal akan jatuh ke pesan bawaan Zod).
  consent: z.string().refine((value) => value === 'on' || value === 'true', {
    message: 'Persetujuan dibutuhkan untuk mengirim pesan.',
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  /** Error per-field, dipakai untuk aria-describedby di form. */
  fieldErrors: Partial<Record<'name' | 'email' | 'topic' | 'message' | 'consent', string>>;
  /** Nilai yang dikembalikan agar form tidak kosong setelah gagal. */
  values: {
    name: string;
    email: string;
    topic: string;
    message: string;
  };
};

export const emptyContactState: ContactFormState = {
  status: 'idle',
  message: '',
  fieldErrors: {},
  values: { name: '', email: '', topic: '', message: '' },
};
