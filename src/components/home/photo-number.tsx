'use client';

import { motion, useMotionTemplate, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef, type CSSProperties } from 'react';
import type { HomeContent } from '@/content/types';
import { smoothstep } from '@/lib/machine3d/math';
import { toPhoto } from '@/lib/photo';
import { useSceneProgress } from '@/lib/scroll';
import { TextLink } from '../ui/button';

/** A photo that grows to the full screen, then a number that counts on top of it. */
export function PhotoNumber({ content }: { content: HomeContent['number'] }) {
  const { value, body, link } = content;
  const photo = toPhoto(content.photo);
  const section = useRef<HTMLElement>(null);
  const { progress } = useSceneProgress(section, { range: 'pin', rest: 1 });

  const closed = useTransform(progress, (p) => 1 - smoothstep(0, 0.45, p));
  const insetY = useTransform(closed, (c) => c * 13);
  const insetX = useTransform(closed, (c) => c * 11);
  const radius = useTransform(closed, (c) => c * 32);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% round ${radius}px)`;
  const scale = useTransform(progress, (p) => 1.22 - 0.22 * smoothstep(0, 1, p));
  const shown = useTransform(progress, (p) => smoothstep(0.35, 0.62, p));
  const scrim = useTransform(shown, (s) => s * 0.68);
  const y = useTransform(shown, (s) => (1 - s) * 70);
  const count = useTransform(progress, (p) => Math.round(value * smoothstep(0.38, 0.85, p)));

  return (
    <section ref={section} className="pin bg-paper" style={{ '--screens': 2 } as CSSProperties}>
      <div className="pin-view text-white">
        <motion.div className="absolute inset-0 overflow-hidden bg-ink" style={{ clipPath }}>
          {photo && (
            <motion.div className="absolute inset-0" style={{ scale }}>
              <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" />
            </motion.div>
          )}
          <motion.div className="absolute inset-0 bg-ink" style={{ opacity: scrim }} />
        </motion.div>
        <motion.div
          style={{ opacity: shown, y }}
          className="absolute inset-x-0 bottom-[clamp(40px,5vw,72px)] flex flex-wrap items-end justify-between gap-x-14 gap-y-5 px-page"
        >
          <p className="text-[clamp(150px,27vw,420px)] leading-[0.76] font-semibold tracking-[-0.06em] tabular-nums">
            <span className="sr-only">{value}</span>
            <motion.span aria-hidden>{count}</motion.span>
          </p>
          <div className="flex max-w-[440px] flex-col items-start gap-3.5">
            <p className="text-[clamp(21px,2vw,28px)] leading-[1.28]">{body}</p>
            {link?.label && link.href && (
              <TextLink href={link.href} variant="light">
                {link.label}
              </TextLink>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
