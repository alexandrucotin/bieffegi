'use client';

import clsx from 'clsx';
import { motion, useMotionValueEvent } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { MachineHandle, ModelName, RendererOptions } from '@/lib/machine3d';
import { useSceneProgress } from '@/lib/scroll';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { TextLink } from '../ui/button';

export type FamilyChoice = {
  name: string;
  icon: string;
  text?: string | null;
  machine: { name: string; slug: string; model: ModelName };
};

const VIEW: Omit<RendererOptions, 'model'> = {
  wire: '#1a3c72',
  shiftX: 0.34,
  shiftY: -0.04,
  zoom: 0.98,
  zoomTall: 0.84,
  shiftYTall: 0.36,
  tallAt: 0.95,
  speed: 1.4,
};

type Props = { title?: string | null; families: FamilyChoice[] };

/** One pinned scene per family: scrolling changes the machine on stage. */
export function Families({ title, families }: Props) {
  const section = useRef<HTMLElement>(null);
  const { progress, goTo } = useSceneProgress(section, { range: 'pin', rest: 0 });
  const [active, setActive] = useState(0);
  const count = families.length;
  const indexAt = (p: number) => Math.min(count - 1, Math.floor(p * count));
  useMotionValueEvent(progress, 'change', (p) => setActive(indexAt(p)));

  const selected = families[active].machine;
  const apply = useCallback(
    (machine: MachineHandle, p: number) => {
      const local = p < 1 ? (p * count) % 1 : 1;
      machine.camera(0.35 - local * 0.5, 0, selected.model === 'serilin' ? 0.86 : 1);
    },
    [count, selected.model],
  );
  const { machine, onReady } = useMachineScene(progress, apply);

  const shown = useRef(families[0].machine.model);
  useEffect(() => {
    if (!machine.current || shown.current === selected.model) return;
    shown.current = selected.model;
    machine.current.setModel(selected.model);
  }, [machine, selected.model]);

  return (
    <section
      ref={section}
      id="macchine"
      className="pin bg-paper"
      style={{ '--screens': count } as CSSProperties}
    >
      <div className="pin-view flex">
        <MachineCanvas
          options={{ ...VIEW, model: families[0].machine.model }}
          label={`${selected.name} in 3D, trascina per ruotarla`}
          onReady={onReady}
        />
        <div className="pointer-events-none relative flex w-full flex-col justify-end gap-7 px-page pt-30 pb-7 desk:justify-between desk:pb-14">
          <h2 className="sr-only max-w-[9em] text-[clamp(34px,4vw,60px)] leading-[1.04] font-semibold tracking-[-0.03em] desk:not-sr-only">
            {title}
          </h2>
          <div className="pointer-events-auto relative flex max-w-[430px] flex-col gap-1.5 pl-7">
            <span
              aria-hidden
              className="absolute inset-y-2 left-0 w-[3px] overflow-hidden rounded-full bg-line"
            >
              <motion.span
                className="block size-full origin-top rounded-full bg-brand"
                style={{ scaleY: progress }}
              />
            </span>
            {families.map(({ name, icon, text, machine: main }, i) => (
              <div key={name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => goTo((i + 0.4) / count)}
                  className={clsx(
                    'flex items-center gap-4 py-2 transition-opacity duration-350 hover:opacity-100',
                    i !== active && 'opacity-62',
                  )}
                >
                  <Image src={icon} alt="" width={44} height={44} className="size-11 object-contain" />
                  <span className="text-[clamp(28px,2.8vw,40px)] leading-[1.1] font-semibold tracking-[-0.02em]">
                    {name}
                  </span>
                </button>
                {i === active && (
                  <div className="pb-3 pl-15">
                    <p>
                      <strong>{main.name}</strong>
                      {text && `, ${text}`}
                    </p>
                    <TextLink href={`/macchine/${main.slug}`}>Apri la scheda {main.name}</TextLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
