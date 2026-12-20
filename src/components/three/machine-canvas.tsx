'use client';

import clsx from 'clsx';
import { useEffect, useEffectEvent, useRef } from 'react';
import type { MachineHandle, RendererOptions } from '@/lib/machine3d';

type Props = {
  /** Read once, when the canvas is created. Later changes go through the handle. */
  options: RendererOptions;
  label: string;
  /** Receives the handle when the model is ready and null when it goes away. */
  onReady?: (machine: MachineHandle | null) => void;
  className?: string;
};

/** Interactive 3D model. The engine is downloaded only on pages that use it. */
export function MachineCanvas({ options, label, onReady, className }: Props) {
  const wrapper = useRef<HTMLDivElement>(null);
  const getOptions = useEffectEvent(() => options);
  const notify = useEffectEvent((machine: MachineHandle | null) => onReady?.(machine));

  useEffect(() => {
    let machine: MachineHandle | null = null;
    let cancelled = false;
    // A destroyed WebGL context cannot be reused, so every mount gets its own canvas.
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 size-full';
    wrapper.current?.append(canvas);

    import('@/lib/machine3d').then(({ mountMachine }) => {
      if (cancelled) return;
      machine = mountMachine(canvas, getOptions());
      notify(machine);
    });

    return () => {
      cancelled = true;
      if (machine) notify(null);
      machine?.destroy();
      canvas.remove();
    };
  }, []);

  return <div ref={wrapper} role="img" aria-label={label} className={clsx('absolute inset-0', className)} />;
}
