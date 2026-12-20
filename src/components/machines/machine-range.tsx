'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Family, MachineContent, MachinesPageContent } from '@/content/types';
import { Missing } from '../ui/missing';
import { Segmented } from '../ui/segmented';
import { FAMILIES, FAMILY_KEYS } from './families';
import { MachineCard } from './machine-card';

type Props = { page: MachinesPageContent; machines: MachineContent[]; showMissing: boolean };

/** Title, family filter and every machine. */
export function MachineRange({ page, machines, showMissing }: Props) {
  const [filter, setFilter] = useState<Family | 'all'>('all');
  const families = FAMILY_KEYS.map((key) => ({
    key,
    name: page[key].name,
    machines: machines.filter((machine) => machine.family === key),
  })).filter((family) => family.machines.length > 0);

  return (
    <>
      <section className="flex flex-col items-start gap-8 px-page pt-[clamp(136px,13vw,200px)] pb-[clamp(20px,3vw,40px)]">
        <h1 className="text-display">{page.title}</h1>
        <p className="max-w-[28em] text-lead">{page.lead}</p>
        <Segmented
          label="Filtra per famiglia"
          className="flex-wrap"
          options={[
            { value: 'all', label: page.allLabel || 'Tutte' },
            ...families.map(({ key, name }) => ({ value: key, label: name })),
          ]}
          value={filter}
          onChange={setFilter}
        />
      </section>

      {families.map(({ key, name, machines: range }) => (
        <section
          key={key}
          hidden={filter !== 'all' && filter !== key}
          className="px-page py-[clamp(40px,5vw,72px)]"
        >
          <div className="mb-[clamp(20px,2.4vw,36px)] flex items-center gap-5">
            <Image
              src={FAMILIES[key].icon}
              alt=""
              width={72}
              height={72}
              className="size-[clamp(48px,5vw,72px)] object-contain"
            />
            <h2 className="text-title">{name}</h2>
          </div>
          <div className="flex flex-col gap-12">
            {range
              .filter((machine) => machine.hasPage)
              .map((machine) => (
                <MachineCard key={machine.slug} machine={machine} />
              ))}
          </div>
          <div className="mt-[clamp(28px,3vw,44px)] border-b border-line">
            {range
              .filter((machine) => !machine.hasPage)
              .map((machine) => (
                <MachineRow key={machine.slug} machine={machine} showMissing={showMissing} />
              ))}
          </div>
        </section>
      ))}
      <div className="h-[clamp(32px,4vw,64px)]" />
    </>
  );
}

function MachineRow({ machine, showMissing }: { machine: MachineContent; showMissing: boolean }) {
  const { name, summary, keyData, compareWith } = machine;
  return (
    <Link
      href={compareWith ? `/macchine/${compareWith}` : '/contatti'}
      className="-mx-5 grid items-baseline gap-1.5 rounded border-t border-line px-5 py-[22px] transition-colors duration-250 hover:bg-white desk:grid-cols-[1fr_1.5fr_1.2fr_auto] desk:gap-6"
    >
      <strong className="text-heading">{name}</strong>
      <span className="text-muted">{summary}</span>
      <span className="text-muted">{keyData || (showMissing && <Missing>Dati da completare</Missing>)}</span>
      <span className="font-semibold text-brand">{compareWith ? 'Confronta' : 'Chiedi informazioni'}</span>
    </Link>
  );
}
