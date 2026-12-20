import 'server-only';

import { draftMode } from 'next/headers';
import type { Payload } from 'payload';
import { cache } from 'react';
import { isCmsEnabled } from '@/cms/env';
import type { Config, Machine } from '@/payload-types';
import { staticContent } from './static';
import type { MachineContent } from './types';

/** Last content read from Payload by this server, by name. */
const lastGood = new Map<string, unknown>();

/**
 * Where the pages get their content.
 * - No DATABASE_URL: static content from src/content/static.
 * - Payload connected: the database, or the static content for what nobody has published yet.
 * - Database not answering: the last content read, or the static one. Pages are refreshed every
 *   five minutes (see the site layout), so they catch up by themselves when it comes back.
 */
async function load<T>(
  name: string,
  fallback: T,
  draft: boolean,
  read: (payload: Payload) => Promise<T | null>,
): Promise<T> {
  if (!isCmsEnabled) return fallback;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ]);
    const content = (await read(await getPayload({ config }))) ?? fallback;
    if (!draft) lastGood.set(name, content);
    return content;
  } catch (error) {
    console.error(`Payload is not answering: using saved content for "${name}".`, error);
    return (lastGood.get(name) as T | undefined) ?? fallback;
  }
}

const isDraft = async () => isCmsEnabled && (await draftMode()).isEnabled;

type GlobalSlug = keyof Config['globals'];

const loadGlobal = cache(async <S extends GlobalSlug>(slug: S) => {
  type Content = (typeof staticContent)[S];
  const draft = await isDraft();
  return load<Content>(slug, staticContent[slug], draft, async (payload) => {
    const doc = await payload.findGlobal({ slug, draft, depth: 1 });
    const visible = draft || !('_status' in doc) || doc._status === 'published';
    return doc.createdAt && visible ? (doc as unknown as Content) : null;
  });
});

export const getHome = () => loadGlobal('home');
export const getMachinesPage = () => loadGlobal('machinesPage');
export const getDesign = () => loadGlobal('design');
export const getCompany = () => loadGlobal('company');
export const getContact = () => loadGlobal('contact');
export const getSettings = () => loadGlobal('settings');

const toContent = ({ compareWith, ...machine }: Machine): MachineContent => ({
  ...machine,
  compareWith: typeof compareWith === 'object' ? compareWith?.slug : null,
});

const FAMILY_ORDER = ['blow', 'print', 'pack'];

const loadMachines = (draft: boolean) =>
  load('machines', staticContent.machines, draft, async (payload) => {
    const { docs } = await payload.find({
      collection: 'machines',
      draft,
      depth: 1,
      pagination: false,
      where: draft ? {} : { _status: { equals: 'published' } },
    });
    docs.sort((a, b) => FAMILY_ORDER.indexOf(a.family) - FAMILY_ORDER.indexOf(b.family) || a.order - b.order);
    return docs.length ? docs.map(toContent) : null;
  });

/** Every machine, ordered by family and position. */
export const getMachines = cache(async () => loadMachines(await isDraft()));

export async function getMachine(slug: string) {
  return (await getMachines()).find((machine) => machine.hasPage && machine.slug === slug) ?? null;
}

/** Published machines with a page. Safe where there is no request, such as generateStaticParams. */
export const getMachineSlugs = async () =>
  (await loadMachines(false)).filter((machine) => machine.hasPage).map((machine) => machine.slug);
