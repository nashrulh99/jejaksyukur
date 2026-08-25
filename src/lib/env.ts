import 'server-only';

/**
 * Satu-satunya pintu masuk ke environment variable rahasia.
 *
 * `import 'server-only'` membuat build GAGAL kalau file ini pernah ter-import
 * dari Client Component — jadi kredensial tidak mungkin bocor ke bundle
 * browser karena kelalaian import. Nilai publik yang aman dibaca di client
 * ada di `publicEnv` (semuanya berprefix NEXT_PUBLIC_).
 */
export const serverEnv = {
  contactToEmail: process.env.CONTACT_TO_EMAIL ?? '',
  emailApiKey: process.env.EMAIL_API_KEY ?? '',
  cmsApiUrl: process.env.CMS_API_URL ?? '',
  cmsApiToken: process.env.CMS_API_TOKEN ?? '',
} as const;

export const isEmailConfigured = Boolean(
  serverEnv.emailApiKey && serverEnv.contactToEmail,
);
