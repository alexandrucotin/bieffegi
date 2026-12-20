'use client';

import { useCallback, useRef } from 'react';
import type { MachineContent } from '@/content/types';
import type { MachineHandle } from '@/lib/machine3d';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { ButtonLink } from '../ui/button';
import { FRAMING } from './framing';

/** Machine with its own page: the model becomes solid while the card scrolls in. */
export function MachineCard({ machine }: { machine: MachineContent }) {
  const { name, slug, summary, lead, highlights, model } = machine;
  const box = useRef<HTMLDivElement>(null);
  const { progress } = useSceneProgress(box, { range: 'enter', rest: 1 });
  const apply = useCallback((handle: MachineHandle, p: number) => {
    handle.scrub(1 + smoothstep(0.35, 0.8, p));
    handle.camera(0.5 - p * 0.5, 0, 1);
  }, []);
  const { onReady } = useMachineScene(progress, apply);

  return (
    <article className="grid-two items-center gap-x-[clamp(36px,5vw,72px)] gap-y-6">
      {model && (
        <div ref={box} className="relative h-[clamp(320px,40vw,560px)] overflow-hidden rounded-card bg-white">
          <MachineCanvas
            options={{ model, wire: '#1a3c72', shiftY: -0.02, tallAt: 0.2, zoom: FRAMING[model].cardZoom }}
            label={`${name} in 3D, trascina per ruotarla`}
            onReady={onReady}
          />
        </div>
      )}
      <div className="flex flex-col items-start gap-[18px]">
        <h3 className="text-[clamp(34px,3.6vw,54px)] leading-[1.05] font-semibold tracking-[-0.03em]">
          {name}
        </h3>
        <p className="max-w-[28em] text-lead">{summary || lead}</p>
        <ul className="text-muted">
          {highlights?.map(({ strong, rest }) => (
            <li key={strong} className="py-1">
              <strong>{strong}</strong> {rest}
            </li>
          ))}
        </ul>
        <ButtonLink href={`/macchine/${slug}`}>Apri la scheda {name}</ButtonLink>
      </div>
    </article>
  );
}
