/**
 * CORS allowlist helpers for strapi::cors.
 *
 * Production often sets CORS_ORIGIN too narrowly (e.g. only admin.marvlore.com).
 * That replaces Strapi env.array defaults entirely and blocks www → admin API calls.
 * Always union the public site origins so the browser can load Work content.
 */

export const LOCAL_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
] as const;

export const SITE_CORS_ORIGINS = [
  'https://www.marvlore.com',
  'https://marvlore.com',
  'https://admin.marvlore.com',
] as const;

export function resolveCorsOrigins(fromEnv: string[] | null | undefined): string[] {
  const envList = Array.isArray(fromEnv)
    ? fromEnv.map((v) => String(v || '').trim()).filter(Boolean)
    : [];
  const base = envList.length > 0 ? envList : [...LOCAL_CORS_ORIGINS, ...SITE_CORS_ORIGINS];
  return [...new Set([...base, ...SITE_CORS_ORIGINS])];
}
