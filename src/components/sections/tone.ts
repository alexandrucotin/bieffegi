export type Background = 'white' | 'paper' | 'brand' | 'ink';

/** Text and link colours that stay readable on each background. */
export const TONES: Record<Background, { section: string; muted: string; link: 'brand' | 'light' }> = {
  white: { section: 'bg-white', muted: 'text-muted', link: 'brand' },
  paper: { section: 'bg-paper', muted: 'text-muted', link: 'brand' },
  brand: { section: 'bg-brand text-white', muted: 'text-white', link: 'light' },
  ink: { section: 'bg-ink text-paper', muted: 'text-mist', link: 'light' },
};
