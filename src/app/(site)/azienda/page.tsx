import type { Metadata } from 'next';
import { Sections } from '@/components/sections';
import { PageOpening } from '@/components/ui/page-opening';
import { getCompany, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getCompany()).seo, '/azienda');
}

export default async function CompanyPage() {
  const [page, settings] = await Promise.all([getCompany(), getSettings()]);
  return (
    <>
      <PageOpening title={page.title} lead={page.lead} />
      <Sections sections={page.sections} showMissing={Boolean(settings.showMissing)} />
    </>
  );
}
