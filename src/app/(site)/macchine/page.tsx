import type { Metadata } from 'next';
import { MachineRange } from '@/components/machines/machine-range';
import { Sections } from '@/components/sections';
import { getMachines, getMachinesPage, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getMachinesPage()).seo, '/macchine');
}

export default async function MachinesPage() {
  const [page, machines, settings] = await Promise.all([getMachinesPage(), getMachines(), getSettings()]);
  const showMissing = Boolean(settings.showMissing);

  return (
    <>
      <MachineRange page={page} machines={machines} showMissing={showMissing} />
      <Sections sections={page.sections} showMissing={showMissing} />
    </>
  );
}
