'use client';

import { useMotionValueEvent, type MotionValue } from 'motion/react';
import { useCallback, useEffect, useEffectEvent, useRef } from 'react';
import type { MachineHandle } from '@/lib/machine3d';

/** Keeps a 3D model in step with the scroll: `apply` runs at every change of progress. */
export function useMachineScene(
  progress: MotionValue<number>,
  apply: (machine: MachineHandle, progress: number) => void,
) {
  const machine = useRef<MachineHandle | null>(null);

  function update() {
    if (machine.current) apply(machine.current, progress.get());
  }
  const updateAfterRender = useEffectEvent(update);

  useMotionValueEvent(progress, 'change', update);
  // Covers what `apply` reads from props and state.
  useEffect(() => updateAfterRender());

  const onReady = useCallback(
    (handle: MachineHandle | null) => {
      machine.current = handle;
      if (handle) apply(handle, progress.get());
    },
    [apply, progress],
  );

  return { machine, onReady };
}
