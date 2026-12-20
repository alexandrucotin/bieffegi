import clsx from 'clsx';
import type { ReactNode } from 'react';
import { TONES, type Background } from './tone';

type Props = {
  background: Background;
  /** Same background as the section above: the space between them is not doubled. */
  joined?: boolean;
  className?: string;
  children: ReactNode;
};

export function SectionBox({ background, joined, className, children }: Props) {
  return (
    <section
      className={clsx('relative px-page py-section', TONES[background].section, joined && 'pt-0!', className)}
    >
      {children}
    </section>
  );
}
