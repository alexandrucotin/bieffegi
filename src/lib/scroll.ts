'use client';

import { useMotionValue, useReducedMotion, useScroll, useSpring, type MotionValue } from 'motion/react';
import { useEffect, type RefObject } from 'react';

const RANGES = {
  /** 0 when the pinned section reaches the top, 1 when it lets go. */
  pin: ['start start', 'end end'],
  /** 0 when the element appears at the bottom, 1 when it reaches the top. */
  enter: ['start end', 'start start'],
  /** 0 when the element appears at the bottom, 1 when it leaves at the top. */
  cross: ['start end', 'end start'],
} as const;

type Options = {
  range: keyof typeof RANGES;
  /** Value shown with Reduce Motion: the finished state of the scene. */
  rest: number;
  /** Value before the page is interactive. */
  initial?: number;
};

export type SceneProgress = {
  progress: MotionValue<number>;
  /** Scrolls to a point of the scene, or shows it at once with Reduce Motion. */
  goTo(value: number): void;
};

/** Smoothed 0..1 scroll progress of a section. */
export function useSceneProgress(
  ref: RefObject<HTMLElement | null>,
  { range, rest, initial = rest }: Options,
): SceneProgress {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: [...RANGES[range]] });
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 28, restDelta: 0.0005 });
  const progress = useMotionValue(initial);

  useEffect(() => {
    if (reduceMotion) {
      progress.set(rest);
      return;
    }
    progress.set(smooth.get());
    return smooth.on('change', (value) => progress.set(value));
  }, [progress, reduceMotion, rest, smooth]);

  function goTo(value: number) {
    const section = ref.current;
    if (reduceMotion || !section) {
      progress.set(value);
      return;
    }
    const { top, height } = section.getBoundingClientRect();
    window.scrollBy({ top: top + value * Math.max(0, height - window.innerHeight), behavior: 'smooth' });
  }

  return { progress, goTo };
}
