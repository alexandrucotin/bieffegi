'use client';

import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react';
import { useCallback, useRef, useState, type CSSProperties } from 'react';
import type { HomeContent } from '@/content/types';
import type { MachineHandle, RendererOptions } from '@/lib/machine3d';
import { clamp, smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';
import { MachineCanvas } from '../three/machine-canvas';
import { useMachineScene } from '../three/use-machine-scene';
import { ButtonLink } from '../ui/button';

const MODEL: RendererOptions = {
  model: 'diblow',
  phase: 0,
  wire: '#e3edf8',
  sketch: '#1c2733',
  shiftX: 0.33,
  shiftY: -0.05,
  zoom: 0.98,
  zoomTall: 0.76,
  shiftYTall: 0.45,
  tallAt: 0.95,
  shadow: 0.6,
};

/** Scroll position where each word is fully shown. */
const STOPS = [0, 0.46, 0.96];

/** 0 = sketch on paper, 1 = technical drawing, 2 = machine. */
const toPhase = (p: number) => smoothstep(0.05, 0.4, p) + smoothstep(0.52, 0.88, p);

type Rgb = [number, number, number];
const PAPER: Rgb = [238, 241, 242];
const BRAND: Rgb = [26, 60, 114];
const INK: Rgb = [12, 16, 23];
const WHITE: Rgb = [255, 255, 255];
const mix = (a: Rgb, b: Rgb, t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t)) as Rgb;
const css = (color: Rgb) => `rgb(${color.join(',')})`;

type Props = { motto: HomeContent['motto']; hint?: string | null; cta: string };

export function Hero({ motto, hint, cta }: Props) {
  const section = useRef<HTMLElement>(null);
  const { progress, goTo } = useSceneProgress(section, { range: 'pin', rest: 1, initial: 0 });
  const phase = useTransform(progress, toPhase);
  const [onPaper, setOnPaper] = useState(true);
  useMotionValueEvent(phase, 'change', (p) => setOnPaper(p < 0.48));

  const apply = useCallback((machine: MachineHandle, p: number) => {
    machine.scrub(toPhase(p));
    machine.camera(-0.5 + p * 0.62, 0.16 - p * 0.14, 0.9 + p * 0.12);
  }, []);
  const { onReady } = useMachineScene(progress, apply);

  const backgroundColor = useTransform(phase, (p) =>
    css(mix(mix(PAPER, BRAND, smoothstep(0.38, 0.58, p)), INK, smoothstep(1.15, 1.6, p))),
  );
  const color = useTransform(phase, (p) => css(mix(INK, WHITE, smoothstep(0.44, 0.52, p))));
  const hintOpacity = useTransform(progress, (p) => clamp(1 - p * 14));

  return (
    <section ref={section} className="pin" style={{ '--screens': 3 } as CSSProperties}>
      <motion.div className="pin-view flex" style={{ backgroundColor, color }}>
        <MachineCanvas
          options={MODEL}
          label="Soffiatrice DiBlow in 3D: prima schizzo, poi disegno tecnico, poi macchina in funzione"
          onReady={onReady}
        />
        <div className="pointer-events-none relative flex w-full flex-col justify-end gap-6 px-page pt-28 pb-10 desk:justify-center">
          <h1 className="flex flex-col items-start font-motto text-[clamp(68px,min(12vw,19svh),184px)] leading-[0.92] tracking-[-0.02em] italic">
            {motto?.map(({ word }, i) => (
              <Word key={i} index={i} phase={phase} onClick={() => goTo(STOPS[i])}>
                {`${word} `}
              </Word>
            ))}
          </h1>
          <div className="grid max-w-[420px] text-[clamp(18px,1.6vw,22px)] leading-[1.4]">
            {motto?.map(({ body }, i) => (
              <MottoText key={i} index={i} phase={phase}>
                {body}
              </MottoText>
            ))}
          </div>
          <div className="pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href="/contatti" variant={onPaper ? 'brand' : 'light'}>
              {cta}
            </ButtonLink>
            {hint && (
              <motion.span
                aria-hidden
                style={{ opacity: hintOpacity }}
                className="font-medium motion-reduce:hidden"
              >
                {hint}
              </motion.span>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

type WordProps = { index: number; phase: MotionValue<number>; onClick: () => void; children: string };

function Word({ index, phase, onClick, children }: WordProps) {
  const near = useTransform(phase, (p) => clamp(1 - Math.abs(p - index) * 1.5));
  const opacity = useTransform(near, (n) => 0.45 + 0.55 * n);
  const x = useTransform(near, (n) => `${n * 0.1}em`);
  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={{ opacity, x }}
      className="pointer-events-auto pr-[0.06em] pb-[0.06em] hover:opacity-100!"
    >
      {children}
    </motion.button>
  );
}

type MottoTextProps = { index: number; phase: MotionValue<number>; children?: string | null };

function MottoText({ index, phase, children }: MottoTextProps) {
  const opacity = useTransform(phase, (p) => clamp(1 - Math.abs(p - index) * 2.4));
  const y = useTransform(phase, (p) => (index - p) * 28);
  return (
    <motion.p style={{ opacity, y }} className="[grid-area:1/1]">
      {children}
    </motion.p>
  );
}
