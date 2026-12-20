'use client';

import clsx from 'clsx';
import { motion, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import type { Photo } from '@/lib/photo';
import { useSceneProgress } from '@/lib/scroll';

type Props = { photo: Photo; className?: string; sizes?: string };

/** Photo in a rounded frame that moves slightly slower than the page. */
export function FramedPhoto({ photo, className, sizes = '(min-width: 821px) 50vw, 100vw' }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const { progress } = useSceneProgress(frame, { range: 'cross', rest: 0.5 });
  const y = useTransform(progress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={frame} className={clsx('relative overflow-hidden rounded-card', className)}>
      <motion.div className="absolute inset-0" style={{ y, scale: 1.16 }}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}
