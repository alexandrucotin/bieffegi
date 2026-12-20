/**
 * Payload is optional. Without DATABASE_URL the website uses the static content in src/content
 * and the admin panel is switched off.
 */
export const isCmsEnabled = Boolean(process.env.DATABASE_URL);

/** Public address of the site. On Vercel it defaults to the production domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/$/, '');

export function getPayloadSecret() {
  const secret = process.env.PAYLOAD_SECRET ?? '';
  if (isCmsEnabled && secret.length < 16) {
    throw new Error('PAYLOAD_SECRET is missing or shorter than 16 characters.');
  }
  return secret;
}
