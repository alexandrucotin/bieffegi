import config from '@payload-config';
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPayload } from 'payload';

/** Opens a page in draft mode, only for people logged in to the panel. */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path') ?? '/';
  // Only pages of this site: "//host" and "/\host" would leave it.
  if (!/^\/(?![/\\])/.test(path)) return new Response('Invalid path', { status: 400 });

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response('Log in to the panel to see previews', { status: 403 });

  (await draftMode()).enable();
  redirect(path);
}
