'use client';

import { motion, useMotionValue, useTransform } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import { smoothstep } from '@/lib/machine3d/math';
import { toPhoto } from '@/lib/photo';
import { useSceneProgress } from '@/lib/scroll';
import type { StoryBlock } from '@/payload-types';

/** Timeline: on wide screens it slides sideways while the page scrolls, elsewhere it is a grid. */
export function Story({ block }: { block: StoryBlock }) {
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const overflow = useMotionValue(0);
  const { progress } = useSceneProgress(section, { range: 'pin', rest: 0 });
  const x = useTransform(() => -overflow.get() * smoothstep(0, 1, progress.get()));

  useEffect(() => {
    const viewEl = view.current;
    const trackEl = track.current;
    if (!viewEl || !trackEl) return;
    const observer = new ResizeObserver(() => {
      const extra = trackEl.offsetWidth - viewEl.offsetWidth;
      overflow.set(extra > 40 ? extra : 0);
    });
    observer.observe(viewEl);
    observer.observe(trackEl);
    return () => observer.disconnect();
  }, [overflow]);

  return (
    <section ref={section} className="bg-white desk:pin" style={{ '--screens': 4 } as CSSProperties}>
      <div className="flex flex-col justify-center gap-[clamp(28px,3.4vw,48px)] px-page pt-28 pb-18 desk:pin-view">
        <h2 className="text-title">{block.title}</h2>
        <div ref={view}>
          <motion.div
            ref={track}
            style={{ x }}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-x-10 gap-y-10 desk:motion-safe:flex desk:motion-safe:w-max"
          >
            {block.items?.map(({ title, body, photo: field }, i) => {
              const photo = toPhoto(field);
              return (
                <article key={i} className="flex flex-col gap-4 desk:motion-safe:w-[min(46vw,72svh)]">
                  {photo && (
                    <div className="relative aspect-3/2 overflow-hidden rounded-card">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 821px) 46vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-heading">{title}</h3>
                  <p className="max-w-[28em] text-muted">{body}</p>
                </article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
