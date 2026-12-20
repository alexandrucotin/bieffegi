'use client';

import { motion, useTransform } from 'motion/react';
import { useRef } from 'react';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';

/** Number that counts from zero while it enters the view. */
export function CountUp({ value }: { value: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const { progress } = useSceneProgress(box, { range: 'enter', rest: 1 });
  const count = useTransform(progress, (p) => Math.round(value * smoothstep(0.12, 0.6, p)));

  return (
    <span ref={box} className="relative">
      <span className="sr-only">{value}</span>
      <motion.span aria-hidden>{count}</motion.span>
    </span>
  );
}
