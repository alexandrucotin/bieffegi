'use client';

import { motion, useMotionTemplate, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, type CSSProperties } from 'react';
import { smoothstep } from '@/lib/machine3d/math';
import type { Photo } from '@/lib/photo';
import { useSceneProgress } from '@/lib/scroll';

/** Photo that opens to the full screen while it scrolls in. */
export function FullPhoto({ photo }: { photo: Photo }) {
  const section = useRef<HTMLElement>(null);
  const { progress: enter } = useSceneProgress(section, { range: 'enter', rest: 1 });
  const { progress: pin } = useSceneProgress(section, { range: 'pin', rest: 1 });

  const closed = useTransform(enter, (p) => 1 - smoothstep(0.35, 1, p));
  const insetY = useTransform(closed, (c) => c * 10);
  const insetX = useTransform(closed, (c) => c * 5);
  const radius = useTransform(closed, (c) => c * 32);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% round ${radius}px)`;
  const scale = useTransform(pin, (p) => 1.2 - 0.2 * p);

  return (
    <section ref={section} className="pin bg-paper" style={{ '--screens': 1.7 } as CSSProperties}>
      <div className="pin-view">
        <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
