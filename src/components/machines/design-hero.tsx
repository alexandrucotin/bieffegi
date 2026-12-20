'use client';

import { useCallback, useRef, type CSSProperties } from 'react';
import type { MachineHandle, RendererOptions } from '@/lib/machine3d';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { ButtonLink } from '../ui/button';

const DRAWING: RendererOptions = {
  model: 'serilin',
  modelOptions: { colors: 2 },
  phase: 1,
  wire: '#e3edf8',
  shiftX: 0.46,
  shiftY: -0.04,
  zoom: 1.05,
  zoomTall: 0.72,
  shiftYTall: 0.42,
  tallAt: 0.95,
};

type Props = { title?: string | null; lead?: string | null; cta: string };

/** A technical drawing that comes apart while the page scrolls. */
export function DesignHero({ title, lead, cta }: Props) {
  const section = useRef<HTMLElement>(null);
  const { progress } = useSceneProgress(section, { range: 'pin', rest: 0.5, initial: 0 });
  const apply = useCallback((machine: MachineHandle, p: number) => {
    machine.explode(smoothstep(0.08, 0.95, p));
    machine.camera(-0.3 + p * 0.8, p * 0.12, 1);
  }, []);
  const { onReady } = useMachineScene(progress, apply);

  return (
    <section ref={section} className="pin bg-brand" style={{ '--screens': 2.4 } as CSSProperties}>
      <div className="pin-view flex text-white">
        <MachineCanvas
          options={DRAWING}
          label="Disegno tecnico in 3D di una macchina che si scompone nei suoi gruppi"
          onReady={onReady}
        />
        <div className="pointer-events-none relative flex w-full flex-col items-start justify-end gap-7 px-page pt-30 pb-14 desk:justify-center">
          <h1 className="max-w-[6.2em] text-[clamp(48px,6.6vw,102px)] leading-[0.95] font-semibold tracking-[-0.045em]">
            {title}
          </h1>
          <p className="max-w-[22em] text-lead">{lead}</p>
          <ButtonLink href="/contatti" variant="light" className="pointer-events-auto">
            {cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
