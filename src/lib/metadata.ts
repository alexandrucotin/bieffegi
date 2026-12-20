import type { Metadata } from 'next';
import type { Seo } from '@/payload-types';

export function pageMetadata(seo: Seo | undefined, path: string): Metadata {
  const title = seo?.title ?? undefined;
  const description = seo?.description ?? undefined;
  return {
    title: path === '/' && title ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Bieffegi', locale: 'it_IT', type: 'website' },
  };
}
