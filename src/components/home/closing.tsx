'use client';

import { useCallback, useRef, type CSSProperties } from 'react';
import type { MachineHandle, RendererOptions } from '@/lib/machine3d';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';
import { phoneHref } from '../layout/navigation';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { ButtonLink } from '../ui/button';

const LOGO: RendererOptions = {
  model: 'logo',
  wire: '#9fb4cc',
  shadow: 0.7,
  clock: 4.2,
  shiftX: 0.42,
  zoom: 0.8,
  zoomTall: 0.6,
  shiftYTall: 0.46,
  tallAt: 0.95,
};

type Props = { title?: string | null; body?: string | null; cta: string; phone: string };

/** The logo closes like a mould and blows the blue sphere. */
export function Closing({ title, body, cta, phone }: Props) {
  const section = useRef<HTMLElement>(null);
  const { progress } = useSceneProgress(section, { range: 'pin', rest: 1 });
  const apply = useCallback((machine: MachineHandle, p: number) => {
    machine.clock(0.02 + smoothstep(0, 0.92, p) * 4.18);
    machine.camera(-0.5 + p * 0.5, 0, 0.92 + p * 0.08);
  }, []);
  const { onReady } = useMachineScene(progress, apply);

  return (
    <section ref={section} className="pin bg-ink" style={{ '--screens': 1.7 } as CSSProperties}>
      <div className="pin-view flex text-paper">
        <MachineCanvas
          options={LOGO}
          label="Il logo Bieffegi come stampo che si chiude e soffia una sfera blu"
          onReady={onReady}
        />
        <div className="pointer-events-none relative flex w-full flex-col items-start justify-end gap-[26px] px-page pt-30 pb-8 desk:justify-center">
          <h2 className="max-w-[6em] text-[clamp(46px,7.4vw,116px)] leading-[0.96] font-semibold tracking-[-0.04em]">
            {title}
          </h2>
          <p className="max-w-[24em] text-xl">{body}</p>
          <div className="pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href="/contatti" variant="light">
              {cta}
            </ButtonLink>
            <a href={phoneHref(phone)} className="py-2.5 text-[21px] font-semibold text-sky hover:text-white">
              {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
