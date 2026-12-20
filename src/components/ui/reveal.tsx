'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

const TAGS = { div: motion.div, li: motion.li, p: motion.p };

type Props = { children: ReactNode; className?: string; as?: keyof typeof TAGS };

/** Content that rises into place the first time it enters the view. */
export function Reveal({ children, className, as = 'div' }: Props) {
  const Tag = TAGS[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 64 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
