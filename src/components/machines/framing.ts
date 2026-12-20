import type { RendererOptions } from '@/lib/machine3d';
import type { Machine } from '@/payload-types';

type Framing = {
  /** On the machine page. */
  stage: Partial<RendererOptions>;
  /** How much the camera moves back for the exploded view. */
  back: number;
  /** In the list of machines. */
  cardZoom: number;
};

export const FRAMING: Record<NonNullable<Machine['model']>, Framing> = {
  diblow: { stage: { zoom: 0.8, zoomTall: 0.78, shiftY: -0.13 }, back: 0.12, cardZoom: 0.92 },
  serilin: { stage: { zoom: 1.06, zoomTall: 0.78, shiftY: -0.17 }, back: 0, cardZoom: 0.8 },
  oblipack: {
    stage: { zoom: 0.76, zoomTall: 0.74, shiftX: -0.12, shiftY: -0.2, shiftYTall: -0.06 },
    back: 0.1,
    cardZoom: 0.9,
  },
};
