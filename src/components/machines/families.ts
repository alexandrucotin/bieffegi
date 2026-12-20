import type { Family } from '@/content/types';

export const FAMILIES: Record<Family, { icon: string; label: string; tag: string }> = {
  blow: { icon: '/images/b.png', label: 'Famiglia soffiaggio', tag: 'bg-blow' },
  print: { icon: '/images/s.png', label: 'Famiglia serigrafia', tag: 'bg-print' },
  pack: { icon: '/images/p.png', label: 'Famiglia confezionamento', tag: 'bg-pack' },
};

export const FAMILY_KEYS = Object.keys(FAMILIES) as Family[];
