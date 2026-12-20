import type { Mat4, Vec3 } from './math';
import { Part } from './part';

/** 3D description of one machine: its parts and how to frame it. */
export type Machine = {
  parts: Part[];
  /** Extent along x: the drawing becomes solid from left to right. */
  range: [number, number];
  center: Vec3;
  /** Radius that must fit in the view. */
  fit: number;
  yaw: number;
  pitch: number;
  floor?: number;
  /** Named points a label can follow. */
  anchors?: Record<string, Vec3>;
};

export type MachineOptions = { colors?: number };

/** Part list plus a helper that creates a part and adds it. */
export function createParts() {
  const parts: Part[] = [];
  const add = (motion: (t: number) => Mat4, explode?: Vec3) => {
    const part = new Part(motion, explode);
    parts.push(part);
    return part;
  };
  return { parts, add };
}
