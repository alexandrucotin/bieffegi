'use client';

import clsx from 'clsx';
import { motion, useTransform, type MotionValue } from 'motion/react';
import { Fragment, useRef } from 'react';
import { smoothstep } from '@/lib/machine3d/math';
import { useSceneProgress } from '@/lib/scroll';

/** Heading whose words light up one after the other while it enters the view. */
export function LitHeading({ text, className }: { text: string; className?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const { progress } = useSceneProgress(heading, { range: 'enter', rest: 1 });
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <h2 ref={heading} className={clsx('relative', className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <Word progress={progress} start={0.2 + (i * 0.45) / words.length}>
            {word}
          </Word>
        </Fragment>
      ))}
    </h2>
  );
}

function Word({
  progress,
  start,
  children,
}: {
  progress: MotionValue<number>;
  start: number;
  children: string;
}) {
  const opacity = useTransform(progress, (p) => 0.22 + 0.78 * smoothstep(start, start + 0.14, p));
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
