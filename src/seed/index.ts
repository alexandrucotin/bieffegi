import path from 'node:path';
import config from '@payload-config';
import { getPayload } from 'payload';
import { staticContent } from '../content/static';

/**
 * First load of the database: copies the static content and its photos into Payload.
 * It refuses to run when there is already content, so it can never overwrite someone's work.
 */
const payload = await getPayload({ config });
const context = { skipRefresh: true };

const existing = await payload.count({ collection: 'machines' });
if (existing.totalDocs > 0) {
  payload.logger.error('The database already has content: nothing was changed.');
  process.exit(1);
}

const uploaded = new Map<string, number>();

async function upload(filename: string, alt: string) {
  const known = uploaded.get(filename);
  if (known) return known;
  const { id } = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.resolve('public/images', filename),
    context,
  });
  uploaded.set(filename, id);
  return id;
}

/** Replaces every static photo inside a document with the id of the uploaded one. */
async function withUploads(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    const items = [];
    for (const item of value) items.push(await withUploads(item));
    return items;
  }
  if (!value || typeof value !== 'object') return value;
  if ('filename' in value && 'alt' in value) return upload(String(value.filename), String(value.alt));
  const copy: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) copy[key] = await withUploads(item);
  return copy;
}

const { machines, settings, ...pages } = staticContent;

const ids = new Map<string, number>();
// Machines with a page first: the others can point to them.
for (const machine of [...machines].sort((a, b) => Number(b.hasPage ?? 0) - Number(a.hasPage ?? 0))) {
  const { compareWith, ...fields } = machine;
  const data = (await withUploads(fields)) as typeof fields;
  const doc = await payload.create({
    collection: 'machines',
    data: { ...data, compareWith: compareWith ? ids.get(compareWith) : undefined, _status: 'published' },
    context,
  });
  ids.set(machine.slug, doc.id);
}

for (const [slug, content] of Object.entries(pages)) {
  const data = (await withUploads(content)) as object;
  await payload.updateGlobal({
    slug: slug as keyof typeof pages,
    data: { ...data, _status: 'published' },
    context,
  });
}
await payload.updateGlobal({ slug: 'settings', data: settings, context });

payload.logger.info(`Loaded ${ids.size} machines, ${uploaded.size} photos and every page.`);
process.exit(0);
