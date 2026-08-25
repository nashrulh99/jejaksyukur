'use client';

import { useFormState, useFormStatus } from 'react-dom';

import { submitContact } from '@/app/kontak/actions';
import {
  CONTACT_TOPICS,
  emptyContactState,
  type ContactFormState,
} from '@/lib/validation';
import { cn } from '@/lib/utils';

const fieldClass =
  'focus-ring mt-2 w-full rounded-xl border border-hutan/15 bg-white/70 px-4 py-3 text-hutan placeholder:text-hutan/35';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="focus-ring inline-flex items-center gap-2 rounded-full bg-hutan px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-kabut transition-colors hover:bg-hutan-600 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? 'Mengirim…' : 'Kirim pesan'}
    </button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 font-mono text-[11px] text-surya-600">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction] = useFormState<ContactFormState, FormData>(
    submitContact,
    emptyContactState,
  );

  const errors = state.fieldErrors;

  return (
    <form action={formAction} noValidate className="mt-8">
      {/* Ringkasan status — diumumkan pembaca layar tanpa memindah fokus. */}
      {state.status !== 'idle' ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            'mb-8 rounded-2xl border px-5 py-4 text-sm leading-relaxed',
            state.status === 'success'
              ? 'border-pagi/50 bg-pagi/10 text-hutan'
              : 'border-surya/50 bg-surya/10 text-hutan',
          )}
        >
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/60">
            Nama
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            defaultValue={state.values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass}
            placeholder="Nama lengkap"
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/60">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
            defaultValue={state.values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
            placeholder="nama@email.com"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="topic" className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/60">
          Topik
        </label>
        <select
          id="topic"
          name="topic"
          required
          defaultValue={state.values.topic || ''}
          aria-invalid={errors.topic ? true : undefined}
          aria-describedby={errors.topic ? 'topic-error' : undefined}
          className={fieldClass}
        >
          <option value="" disabled>
            Pilih topik…
          </option>
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
        <FieldError id="topic-error" message={errors.topic} />
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.18em] text-hutan/60">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={2000}
          required
          defaultValue={state.values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(fieldClass, 'resize-y leading-relaxed')}
          placeholder="Ceritakan rencana atau idenya…"
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      {/* Honeypot: tersembunyi dari manusia, biasanya diisi bot. */}
      <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? 'consent-error' : undefined}
          className="focus-ring mt-1 h-4 w-4 rounded border-hutan/30 accent-hutan"
        />
        <div>
          <label htmlFor="consent" className="text-sm leading-relaxed text-hutan/70">
            Saya setuju data di formulir ini dipakai hanya untuk membalas pesan saya.
          </label>
          <FieldError id="consent-error" message={errors.consent} />
        </div>
      </div>

      <div className="mt-8">
        <SubmitButton />
      </div>
    </form>
  );
}
