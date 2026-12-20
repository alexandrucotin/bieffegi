'use client';

import clsx from 'clsx';
import { useMotionValueEvent } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { MachineContent } from '@/content/types';
import type { MachineHandle } from '@/lib/machine3d';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { Segmented } from '../ui/segmented';
import { FAMILIES } from './families';
import { FRAMING } from './framing';

type View = 'draw' | 'build' | 'explode';

const VIEWS: { value: View; label: string; stop: number }[] = [
  { value: 'draw', label: 'Disegno', stop: 0 },
  { value: 'build', label: 'Macchina', stop: 0.42 },
  { value: 'explode', label: 'Esploso', stop: 0.9 },
];

const viewAt = (p: number): View => (p < 0.2 ? 'draw' : p < 0.66 ? 'build' : 'explode');

type Props = Pick<MachineContent, 'name' | 'family' | 'lead' | 'labels' | 'footprint' | 'variants'> & {
  model: NonNullable<MachineContent['model']>;
};

/** Opening of a machine page: technical drawing, then the machine, then its exploded view. */
export function MachineStage({ name, family, lead, labels, footprint, variants, model }: Props) {
  const section = useRef<HTMLElement>(null);
  const tags = useRef<Record<string, HTMLElement | null>>({});
  const { progress, goTo } = useSceneProgress(section, { range: 'pin', rest: 0.42 });
  const [view, setView] = useState<View>('build');
  useMotionValueEvent(progress, 'change', (p) => setView(viewAt(p)));

  const versions = variants ?? [];
  const [version, setVersion] = useState(versions.length - 1);
  const colors = versions[version]?.colors;
  const size = versions[version]?.footprint ?? footprint;
  const { stage, back } = FRAMING[model];
  const { icon, label, tag } = FAMILIES[family];

  const apply = useCallback(
    (machine: MachineHandle, p: number) => {
      const exploded = smoothstep(0.52, 0.86, p);
      machine.scrub(1 + smoothstep(0.04, 0.36, p));
      machine.explode(exploded);
      machine.camera(-0.45 + p * 0.75, exploded * 0.12, (colors === 2 ? 0.84 : 1) * (1 - exploded * back));
    },
    [back, colors],
  );
  const { machine, onReady } = useMachineScene(progress, apply);

  const shownColors = useRef(colors);
  useEffect(() => {
    if (!machine.current || shownColors.current === colors) return;
    shownColors.current = colors;
    machine.current.setModel(model, { colors });
  }, [colors, machine, model]);

  return (
    <section ref={section} className="pin" style={{ '--screens': 3.6 } as CSSProperties}>
      <div className="pin-view flex flex-col justify-between bg-paper">
        <MachineCanvas
          options={{
            wire: '#1a3c72',
            ...stage,
            model,
            modelOptions: { colors },
            anchors: () => tags.current,
          }}
          label={`${name} in 3D, trascina per ruotarla`}
          onReady={onReady}
        />
        {labels?.map(({ point, text, height }) => (
          <div
            key={point}
            ref={(el) => {
              tags.current[point] = el;
            }}
            className="pointer-events-none absolute hidden opacity-0 transition-opacity duration-300 desk:block"
          >
            <span
              className={clsx(
                'absolute -top-[5px] -left-[5px] size-2.5 rounded-full border-2 border-white',
                tag,
              )}
            />
            <span className={clsx('absolute bottom-0.5 left-0 w-[1.5px]', tag)} style={{ height }} />
            <span
              className={clsx(
                'absolute -left-[18px] rounded-full px-3.5 py-[5px] text-small font-semibold whitespace-nowrap text-white',
                tag,
              )}
              style={{ bottom: height + 2 }}
            >
              {text}
            </span>
          </div>
        ))}
        <div className="pointer-events-none relative flex flex-wrap items-end justify-between gap-x-18 gap-y-3.5 px-page pt-28">
          <div className="flex items-center gap-5">
            <Image
              src={icon}
              alt={label}
              width={72}
              height={72}
              className="size-[clamp(48px,5vw,72px)] object-contain"
            />
            <h1 className="text-[clamp(60px,8.4vw,124px)] leading-[0.95] font-semibold tracking-[-0.045em]">
              {name}
            </h1>
          </div>
          <p className="max-w-[25em] text-[clamp(18px,1.5vw,22px)] leading-[1.4]">{lead}</p>
        </div>
        <div className="pointer-events-none relative flex flex-wrap items-center gap-x-6 gap-y-3.5 px-page pb-8">
          <Segmented
            label="Vista"
            options={VIEWS}
            value={view}
            onChange={(value) => goTo(VIEWS.find((v) => v.value === value)!.stop)}
          />
          {versions.length > 1 && (
            <Segmented
              label="Versione"
              options={versions.map((v, i) => ({ value: i, label: v.label }))}
              value={version}
              onChange={setVersion}
            />
          )}
          {size && (
            <p className="text-muted">
              Ingombro: <strong className="text-ink tabular-nums">{size}</strong>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
