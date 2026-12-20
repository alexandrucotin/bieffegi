import type { Metadata } from 'next';
import { DesignHero } from '@/components/machines/design-hero';
import { Sections } from '@/components/sections';
import { getDesign, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getDesign()).seo, '/progettazione');
}

export default async function DesignPage() {
  const [page, settings] = await Promise.all([getDesign(), getSettings()]);
  return (
    <>
      <DesignHero title={page.title} lead={page.lead} cta={settings.cta} />
      <Sections sections={page.sections} showMissing={Boolean(settings.showMissing)} />
    </>
  );
}
