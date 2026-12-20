import type { Metadata } from 'next';
import { Closing } from '@/components/home/closing';
import { Families, type FamilyChoice } from '@/components/home/families';
import { Hero } from '@/components/home/hero';
import { PhotoNumber } from '@/components/home/photo-number';
import { FAMILIES, FAMILY_KEYS } from '@/components/machines/families';
import { Sections } from '@/components/sections';
import { getHome, getMachines, getMachinesPage, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getHome()).seo, '/');
}

export default async function HomePage() {
  const [home, range, machines, settings] = await Promise.all([
    getHome(),
    getMachinesPage(),
    getMachines(),
    getSettings(),
  ]);

  // Each family shows its first machine with a page and a 3D model.
  const families = FAMILY_KEYS.flatMap((key): FamilyChoice[] => {
    const main = machines.find((machine) => machine.family === key && machine.hasPage && machine.model);
    if (!main?.model) return [];
    const { name, homeText } = range[key];
    return [
      {
        name,
        text: homeText,
        icon: FAMILIES[key].icon,
        machine: { name: main.name, slug: main.slug, model: main.model },
      },
    ];
  });

  return (
    <>
      <Hero motto={home.motto} hint={home.hint} cta={settings.cta} />
      {families.length > 0 && <Families title={home.familiesTitle} families={families} />}
      <PhotoNumber content={home.number} />
      <Sections sections={home.sections} showMissing={Boolean(settings.showMissing)} />
      <Closing
        title={home.closing?.title}
        body={home.closing?.body}
        cta={settings.cta}
        phone={settings.phone}
      />
    </>
  );
}
