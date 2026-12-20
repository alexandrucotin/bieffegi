import type { MetadataRoute } from 'next';
import { siteUrl } from '@/cms/env';
import { NAVIGATION } from '@/components/layout/navigation';
import { getMachineSlugs } from '@/content';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const machines = (await getMachineSlugs()).map((slug) => `/macchine/${slug}`);
  return ['', ...NAVIGATION.map(({ href }) => href), ...machines].map((path) => ({ url: siteUrl + path }));
}
