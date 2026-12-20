import { chain, identity, multiply, rotateZ, scale, smoothstep, transformPoint, translate } from '../math';
import { COLORS } from '../palette';
import { createParts, type Machine } from '../types';

export function oblipack(): Machine {
  const { parts, add } = createParts();
  const TL = chain(translate(-0.1, 1.55, 0), rotateZ(-0.72)),
    per = 2.6;
  const b = add(() => identity());
  b.box([-0.75, 0.55, 0], [1.15, 0.86, 1], COLORS.light);
  b.box([-0.75, 0.07, 0], [1.2, 0.14, 1.05], COLORS.dark);
  [-0.28, 0.28].forEach((x) =>
    b.box([-0.75 + x, 0.56, 0.506], [0.52, 0.74, 0.014], '#eef1f2', { major: false }),
  );
  b.box([-0.75, 1, 0], [1.2, 0.05, 1.05], COLORS.green, { em: 0.04 });
  [-0.42, 0.42].forEach((z) => {
    b.box([-1.15, 1.6, z], [0.09, 1.2, 0.09], COLORS.mid);
    b.box([0.2, 0.55, z], [0.09, 1.1, 0.09], COLORS.mid);
  });
  const p = add(() => TL);
  [-0.42, 0.42].forEach((z) => p.box([-0.12, 0.15, z], [0.12, 2.2, 0.08], COLORS.light));
  p.box([-0.14, 0.1, 0], [0.03, 1.9, 0.8], '#cdd3d5');
  for (let i = 0; i < 5; i++) p.cyl([-0.02, -0.5 + i * 0.1, 0.0], 0.02, 0.7, 'z', COLORS.steel, { seg: 8 });
  p.at(translate(0.2, 0.3, 0)).lathe(
    [
      [0, -0.75],
      [0.14, -0.75],
      [0.14, 0.45],
      [0.15, 0.47],
      [0.36, 0.72],
      [0.36, 0.76],
      [0.13, 0.5],
      [0.13, -0.74],
      [0, -0.74],
    ],
    COLORS.steel,
    { major: true },
  );
  p.at();
  [-1, 1].forEach((q) => {
    p.box([0.2, -0.05, q * 0.2], [0.1, 0.5, 0.07], COLORS.dark);
    p.cyl([0.2, 0.16, q * 0.2], 0.06, 0.08, 'z', COLORS.mid);
    p.cyl([0.2, -0.26, q * 0.2], 0.06, 0.08, 'z', COLORS.mid);
  });
  p.cyl([-0.42, 0.45, 0], 0.3, 0.62, 'z', '#e9eef0', { seg: 32, major: true });
  p.cyl([-0.42, 0.45, 0], 0.06, 0.86, 'z', COLORS.dark);
  [0.0, 0.75].forEach((y) => p.cyl([-0.16, 1.0 + y * 0.2, 0], 0.035, 0.74, 'z', COLORS.steel, { seg: 12 }));
  [-1, 1].forEach((q) => {
    const j = add((t) => {
      const u = (t / per) % 1;
      const c = smoothstep(0.35, 0.45, u) * (1 - smoothstep(0.6, 0.7, u));
      return multiply(TL, translate(0.2, -0.62, q * (0.22 - 0.14 * c)));
    });
    j.box([0, 0, 0], [0.42, 0.12, 0.1], COLORS.green);
    j.box([0, 0, q * 0.12], [0.2, 0.08, 0.16], COLORS.dark, { major: false });
  });
  const hp = add(() => identity(), [0, 0.6, 0]);
  hp.at(translate(0.8, 2.4, 0)).lathe(
    [
      [0, 0],
      [0.1, 0],
      [0.1, 0.08],
      [0.5, 0.42],
      [0.5, 0.56],
      [0.47, 0.56],
      [0.08, 0.12],
      [0, 0.12],
    ],
    COLORS.steel,
    { seg: 32, major: true },
  );
  hp.at();
  hp.box([-1.15, 2.28, 0], [0.1, 0.5, 0.94], COLORS.mid, { major: false });
  [-0.46, 0.46].forEach((z) => hp.box([-0.2, 2.5, z], [2, 0.06, 0.06], COLORS.mid));
  const cv = add(() => identity(), [0.6, 0, 0]);
  cv.box([1.45, 0.5, 0], [1.7, 0.08, 0.6], COLORS.dark);
  [-0.31, 0.31].forEach((z) => cv.box([1.45, 0.53, z], [1.75, 0.12, 0.03], COLORS.steel));
  [0.75, 2.15].forEach((x) =>
    [-0.26, 0.26].forEach((z) => cv.box([x, 0.24, z], [0.06, 0.48, 0.06], COLORS.mid, { major: false })),
  );
  [0.6, 2.3].forEach((x) => cv.cyl([x, 0.5, 0], 0.06, 0.6, 'z', COLORS.steel));
  for (let i = 0; i < 3; i++) {
    const g = add((t) => {
      const w = (t / per + i) % 3;
      if (w < 1) {
        const u = w;
        const s = smoothstep(0, 0.35, u),
          d = smoothstep(0.68, 1, u);
        const a = transformPoint(TL, [0.2, -0.72 - 0.12 * s, 0]),
          q = [a[0] + (0.95 - a[0]) * d, a[1] + (0.6 - a[1]) * d, 0];
        return chain(
          translate(q[0], q[1], q[2]),
          rotateZ(-0.72 + (0.72 - Math.PI / 2) * d),
          scale(Math.max(s, 0.0001)),
        );
      }
      const x = 0.95 + (w - 1) * 0.62,
        f = 1 - smoothstep(2.75, 3, w);
      return chain(translate(x, 0.6, 0), rotateZ(-Math.PI / 2), scale(Math.max(f, 0.0001)));
    });
    g.at(scale(0.32, 1, 1));
    g.lathe(
      [
        [0, -0.17],
        [0.13, -0.165],
        [0.145, -0.1],
        [0.15, 0],
        [0.145, 0.1],
        [0.13, 0.165],
        [0, 0.17],
      ],
      '#d9ecd2',
      { seg: 16, smooth: true, major: true },
    );
    g.at();
    [-0.19, 0.19].forEach((y) => g.box([0, y, 0], [0.012, 0.04, 0.28], '#eef5ea', { major: false }));
    g.box([0.05, 0, 0], [0.01, 0.12, 0.14], COLORS.green, { major: false });
  }
  const h = add(() => identity(), [0, 0, 0.4]);
  h.cyl([-1.05, 1.35, 0.66], 0.03, 0.7, 'y', COLORS.mid);
  h.box([-1.05, 1.0, 0.58], [0.06, 0.06, 0.2], COLORS.mid, { major: false });
  h.box([-1.05, 1.78, 0.68], [0.5, 0.36, 0.07], COLORS.dark);
  h.box([-1.05, 1.785, 0.718], [0.43, 0.28, 0.006], '#0092e0', { em: 0.55, major: false });
  return {
    parts,
    range: [-1.5, 2.5],
    center: [0.35, 1.42, 0],
    fit: 2.05,
    yaw: -0.45,
    pitch: 0.2,
    anchors: { hopper: [0.8, 2.95, 0], roll: [-0.72, 1.6, 0.32], belt: [1.8, 0.62, 0.1] },
  };
}
