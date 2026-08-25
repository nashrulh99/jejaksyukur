'use server';

import { headers } from 'next/headers';

import { isEmailConfigured, serverEnv } from '@/lib/env';
import {
  contactSchema,
  emptyContactState,
  type ContactFormState,
} from '@/lib/validation';

/**
 * Rate limit sederhana berbasis memori.
 *
 * Cukup untuk menahan spam ringan pada satu instance. Kalau nanti di-deploy
 * ke banyak instance atau serverless, ganti dengan store bersama
 * (Upstash Redis / Vercel KV) — antarmuka fungsinya sudah dipisah agar
 * penggantiannya terisolasi.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // Jaga ukuran map agar tidak tumbuh tanpa batas.
  if (hits.size > 5000) {
    for (const [mapKey, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(mapKey);
    }
  }

  return false;
}

function clientKey() {
  const header = headers();
  const forwarded = header.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || header.get('x-real-ip') || 'unknown';
  return ip;
}

/**
 * Server Action form kontak.
 *
 * Seluruh validasi terjadi di server: atribut `required`/`maxLength` di HTML
 * hanya bantuan UX dan bisa dilewati siapa pun. Nilai yang masuk disanitasi
 * (lihat `sanitize` di lib/validation.ts) sebelum dipakai atau dicatat.
 */
export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    topic: String(formData.get('topic') ?? ''),
    message: String(formData.get('message') ?? ''),
    website: String(formData.get('website') ?? ''),
    consent: String(formData.get('consent') ?? ''),
  };

  // Nilai yang dikembalikan ke form supaya isian pengguna tidak hilang.
  const values = {
    name: raw.name,
    email: raw.email,
    topic: raw.topic,
    message: raw.message,
  };

  // Honeypot terisi → bot. Balas seolah sukses, tanpa memproses apa pun.
  if (raw.website.length > 0) {
    return {
      ...emptyContactState,
      status: 'success',
      message: 'Terima kasih, pesan Anda sudah kami terima.',
    };
  }

  if (isRateLimited(clientKey())) {
    return {
      status: 'error',
      message:
        'Terlalu banyak pengiriman dari perangkat ini. Coba lagi beberapa menit lagi, ya.',
      fieldErrors: {},
      values,
    };
  }

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: ContactFormState['fieldErrors'] = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === 'name' ||
        field === 'email' ||
        field === 'topic' ||
        field === 'message' ||
        field === 'consent'
      ) {
        fieldErrors[field] ??= issue.message;
      }
    }

    return {
      status: 'error',
      message: 'Ada isian yang belum pas. Cek bagian yang ditandai di bawah.',
      fieldErrors,
      values,
    };
  }

  const submission = parsed.data;

  try {
    await deliver(submission);
  } catch (error) {
    // Detail error tidak pernah dikirim ke browser — hanya dicatat di server.
    console.error('[kontak] gagal mengirim pesan', error);
    return {
      status: 'error',
      message:
        'Maaf, pesan gagal terkirim karena kendala teknis. Silakan coba lagi sebentar lagi.',
      fieldErrors: {},
      values,
    };
  }

  return {
    ...emptyContactState,
    status: 'success',
    message: `Terima kasih, ${submission.name}. Pesan Anda sudah masuk — insyaAllah kami balas dalam 1–3 hari.`,
  };
}

/**
 * Pengiriman pesan.
 *
 * Selama EMAIL_API_KEY dan CONTACT_TO_EMAIL belum diisi, submission hanya
 * dicatat ke log server supaya form tetap bisa dipakai saat development.
 * Untuk produksi, ganti isi blok ini dengan panggilan ke penyedia email —
 * kuncinya tetap dibaca dari `serverEnv`, tidak pernah dari client.
 */
async function deliver(submission: {
  name: string;
  email: string;
  topic: string;
  message: string;
}) {
  if (!isEmailConfigured) {
    console.info('[kontak] submission valid (email belum dikonfigurasi):', {
      name: submission.name,
      email: submission.email,
      topic: submission.topic,
      length: submission.message.length,
    });
    return;
  }

  // Contoh implementasi (Resend). Aktifkan setelah mengisi .env.local:
  //
  // const response = await fetch('https://api.resend.com/emails', {
  //   method: 'POST',
  //   headers: {
  //     Authorization: `Bearer ${serverEnv.emailApiKey}`,
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     from: 'Jejak Syukur <kontak@jejaksyukur.id>',
  //     to: serverEnv.contactToEmail,
  //     reply_to: submission.email,
  //     subject: `[Jejak Syukur] ${submission.topic} — ${submission.name}`,
  //     text: submission.message,
  //   }),
  // });
  //
  // if (!response.ok) throw new Error(`Email provider: ${response.status}`);

  console.info('[kontak] siap dikirim ke', serverEnv.contactToEmail);
}
