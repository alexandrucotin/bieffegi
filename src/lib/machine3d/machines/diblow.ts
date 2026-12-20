import { chain, identity, rotateX, rotateY, scale, smoothstep, translate } from '../math';
import { COLORS } from '../palette';
import { createParts, type Machine } from '../types';

export function diblow(): Machine {
  const { parts, add } = createParts();
  const st = (t: number) => {
    const u = (t / 6) % 1,
      k = Math.floor(t / 6);
    return { u, k, a: Math.PI * (k + smoothstep(0.8, 1, u)) };
  };
  const fr = add(() => identity(), [0, 0.5, 0]);
  [-2.15, 2.15].forEach((x) =>
    [-1.5, 1.5].forEach((z) => {
      fr.box([x, 1.6, z], [0.17, 3.2, 0.17], COLORS.blue);
      fr.box([x, 0.04, z], [0.42, 0.08, 0.42], COLORS.blue, { major: false });
    }),
  );
  [-1.5, 1.5].forEach((z) => {
    fr.box([0, 3.2, z], [4.47, 0.2, 0.17], COLORS.blue);
  });
  [-2.15, 0, 2.15].forEach((x) => fr.box([x, 3.2, 0], [0.17, 0.2, 2.85], COLORS.blue));
  fr.box([1.1, 3.32, 0], [2.1, 0.04, 2.95], COLORS.mid, { major: false });
  [-1.5, 1.5].forEach((z) => {
    for (let i = 0; i <= 5; i++)
      fr.box([-2.15 + i * 0.86, 3.72, z], [0.045, 0.84, 0.045], COLORS.blue, { major: false });
    fr.box([0, 4.14, z], [4.35, 0.05, 0.05], COLORS.blue);
    fr.box([0, 3.78, z], [4.35, 0.035, 0.035], COLORS.blue, { major: false });
  });
  [-2.15, 2.15].forEach((x) => {
    fr.box([x, 4.14, 0], [0.05, 0.05, 3], COLORS.blue);
    fr.box([x, 3.78, 0], [0.035, 0.035, 3], COLORS.blue, { major: false });
  });
  fr.box([0, 0.06, -1.5], [4.3, 0.12, 0.16], COLORS.blue);
  fr.box([0, 0.06, 1.5], [4.3, 0.12, 0.16], COLORS.blue);
  const ex = add(() => identity(), [0, 1.5, 0]);
  ex.box([1.25, 3.72, 0], [0.95, 0.72, 0.8], COLORS.light);
  ex.box([0.6, 3.75, 0], [0.4, 0.5, 0.5], COLORS.mid, { major: false });
  ex.cyl([-0.35, 3.75, 0], 0.17, 1.7, 'x', COLORS.steel, { major: true });
  for (let i = 0; i < 6; i++)
    ex.cyl([-1 + i * 0.26, 3.75, 0], 0.215, 0.14, 'x', i % 2 ? COLORS.mid : COLORS.dark);
  ex.at(translate(0.15, 3.95, 0)).lathe(
    [
      [0, 0],
      [0.08, 0],
      [0.08, 0.18],
      [0.38, 0.6],
      [0.38, 0.78],
      [0.34, 0.78],
      [0.06, 0.2],
      [0, 0.2],
    ],
    COLORS.steel,
    { major: true },
  );
  ex.at();
  ex.cyl([-1.25, 3.72, 0], 0.3, 0.62, 'y', COLORS.steel, { major: true });
  ex.cyl([-1.25, 3.1, 0], 0.22, 0.64, 'y', COLORS.mid);
  ex.cyl([-1.25, 2.66, 0], 0.13, 0.26, 'y', COLORS.yellow, { r2: 0.2 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283;
    ex.cyl([-1.25 + 0.25 * Math.cos(a), 4.06, 0.25 * Math.sin(a)], 0.028, 0.08, 'y', COLORS.dark, { seg: 8 });
  }
  const ro = add((t) => rotateY(st(t).a));
  ro.cyl([0, 0.2, 0], 0.95, 0.16, 'y', COLORS.dark, { seg: 40, major: true });
  ro.cyl([0, 0.38, 0], 0.78, 0.2, 'y', COLORS.yellow, { seg: 40 });
  ro.cyl([0, 1.35, 0], 0.42, 1.8, 'y', COLORS.yellow, { seg: 32, major: true });
  ro.cyl([0, 2.32, 0], 0.52, 0.14, 'y', COLORS.yellow, { seg: 32 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.283;
    ro.cyl([0.68 * Math.cos(a), 0.5, 0.68 * Math.sin(a)], 0.03, 0.05, 'y', COLORS.steel, { seg: 8 });
  }
  [-1, 1].forEach((s) => {
    [-1, 1].forEach((q) => {
      ro.box([s * 1.2, 1.5, q * 1.12], [1.2, 1.42, 0.1], COLORS.yellow);
      ro.box([s * 0.62, 1.5, q * 0.75], [0.12, 1.2, 0.7], COLORS.yellow);
      [0.98, 2.02].forEach((y) =>
        ro.box([s * 1.2, y, q * 1.21], [1.2, 0.08, 0.12], COLORS.yellow, { major: false }),
      );
      [-0.35, 0, 0.35].forEach((x) =>
        ro.box([s * 1.2 + x, 1.5, q * 1.21], [0.05, 1.4, 0.1], COLORS.yellow, { major: false }),
      );
      ro.cyl([s * 1.2, 1.5, q * 1.32], 0.16, 0.34, 'z', COLORS.dark, { major: true });
    });
    [0.92, 2.08].forEach((y) =>
      [-0.5, 0.5].forEach((x) => ro.cyl([s * 1.2 + x, y, 0], 0.04, 2.3, 'z', COLORS.steel, { seg: 12 })),
    );
  });
  [0, 1].forEach((i) => {
    const sx = i ? 1 : -1;
    const open = (t: number) => {
      const { u, k } = st(t),
        front = (k + i) % 2 === 0;
      return front ? 1 - smoothstep(0.45, 0.58, u) : smoothstep(0.3, 0.44, u);
    };
    [-1, 1].forEach((q) => {
      const p = add(
        (t) => chain(rotateY(st(t).a), translate(sx * 1.2, 1.5, q * (0.0 + 0.5 * open(t)))),
        [sx * 0.3, 0, q * 0.5],
      );
      p.box([0, 0, q * 0.17], [0.74, 0.98, 0.3], COLORS.steel);
      p.box([0, 0, q * 0.37], [1.12, 1.3, 0.1], COLORS.yellow);
      p.cyl([0, 0, q * 0.5], 0.085, 0.3, 'z', COLORS.steel);
      for (let y = -3; y <= 3; y++)
        p.box([0.375 * -1, y * 0.13, q * 0.17], [0.03, 0.05, 0.18], COLORS.blue, { major: false });
      [-0.3, 0.3].forEach((x) =>
        [-0.42, 0.42].forEach((y) => p.cyl([x, y, q * 0.015], 0.03, 0.03, 'z', COLORS.dark, { seg: 10 })),
      );
    });
    const prof = [
      [0, -0.42],
      [0.07, -0.42],
    ];
    for (let j = 0; j <= 14; j++) {
      prof.push([j % 2 ? 0.135 : 0.1, -0.34 + j * 0.047]);
    }
    prof.push([0.07, 0.4], [0, 0.4]);
    const pa = add((t) => {
      const { u, k } = st(t),
        back = (k + i) % 2 === 1;
      const s = back ? 1 - smoothstep(0.66, 0.72, u) : 0,
        d = back ? smoothstep(0.52, 0.7, u) : 0;
      return chain(rotateY(st(t).a), translate(sx * 1.2, 1.5 - d * d * 1.1, 0), scale(Math.max(s, 0.0001)));
    });
    pa.lathe(prof, COLORS.light, { seg: 20 });
  });
  const par = add((t) => {
    const { u } = st(t),
      g = smoothstep(0.02, 0.42, u) * (u < 0.6 ? 1 : 0);
    return chain(translate(-1.25, 2.54, 0), scale(1, Math.max(g, 0.0001), 1));
  });
  par.cyl([0, -0.6, 0], 0.07, 1.2, 'y', '#cfe0ee');
  const cb = add(() => identity(), [0.8, 0, 0]);
  cb.box([3, 0.98, -0.75], [0.8, 1.8, 1.3], COLORS.light);
  cb.box([2.99, 0.05, -0.75], [0.84, 0.1, 1.34], COLORS.dark, { major: false });
  [-0.32, 0.32].forEach((z) => cb.box([2.59, 1, -0.75 + z], [0.02, 1.6, 0.58], '#eceff0', { major: false }));
  cb.cyl([2.75, 0.7, 1.75], 0.045, 1.4, 'y', COLORS.mid);
  cb.cyl([2.75, 0.03, 1.75], 0.24, 0.05, 'y', COLORS.dark);
  cb.at(chain(translate(2.75, 1.6, 1.75), rotateX(-0.18)));
  cb.box([0, 0, 0], [0.72, 0.56, 0.16], COLORS.light);
  cb.box([-0.1, 0.02, 0.085], [0.44, 0.36, 0.01], '#0092e0', { em: 0.6, major: false });
  for (let i = 0; i < 4; i++)
    cb.cyl([0.25, 0.16 - i * 0.1, 0.09], 0.026, 0.03, 'z', i ? COLORS.mid : COLORS.red, { seg: 10 });
  cb.at();
  return {
    parts,
    range: [-2.5, 3.5],
    center: [0.35, 2.05, 0],
    fit: 3.05,
    yaw: -0.62,
    pitch: 0.2,
    anchors: { head: [-1.25, 3.1, 0.2], turret: [0, 2.36, 0], hmi: [2.75, 1.8, 1.8] },
  };
}
