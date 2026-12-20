import { revalidatePath } from 'next/cache';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload';

/** Machines and company data appear on several pages, so a publication refreshes the whole site. */
function refreshSite() {
  revalidatePath('/', 'layout');
}

type Versioned = { _status?: 'draft' | 'published' | null };

/** Drafts and autosaves do not touch the public site; publishing and unpublishing do. */
const isPublic = (doc: Versioned, previous?: Versioned) =>
  doc._status !== 'draft' || previous?._status === 'published';

export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, context }) => {
  if (!context.skipRefresh && isPublic(doc, previousDoc)) refreshSite();
  return doc;
};

export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc, context }) => {
  if (!context.skipRefresh) refreshSite();
  return doc;
};

export const refreshAfterGlobalChange: GlobalAfterChangeHook = ({ doc, previousDoc, context }) => {
  if (!context.skipRefresh && isPublic(doc, previousDoc)) refreshSite();
  return doc;
};
