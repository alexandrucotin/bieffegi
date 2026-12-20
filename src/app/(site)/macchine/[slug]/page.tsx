import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MachineStage } from '@/components/machines/machine-stage';
import { PageOpening } from '@/components/ui/page-opening';
import { Sections } from '@/components/sections';
import { getMachine, getMachineSlugs, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getMachineSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const machine = await getMachine((await params).slug);
  if (!machine) return {};
  const { seo, name, slug } = machine;
  return pageMetadata({ ...seo, title: seo?.title || name }, `/macchine/${slug}`);
}

export default async function MachinePage({ params }: Props) {
  const [machine, settings] = await Promise.all([getMachine((await params).slug), getSettings()]);
  if (!machine) notFound();
  const { name, family, lead, labels, footprint, variants, model, sections } = machine;

  return (
    <>
      {model ? (
        <MachineStage key={model} {...{ name, family, lead, labels, footprint, variants, model }} />
      ) : (
        <PageOpening title={name} lead={lead} />
      )}
      <Sections sections={sections} showMissing={Boolean(settings.showMissing)} />
    </>
  );
}
