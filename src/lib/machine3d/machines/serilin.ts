import { chain, identity, multiply, rotateX, rotateY, scale, smoothstep, translate } from '../math';
import { COLORS } from '../palette';
import { createParts, type Machine, type MachineOptions } from '../types';

const BOTTLE = [
  [0, 0],
  [0.066, 0],
  [0.072, 0.012],
  [0.072, 0.2],
  [0.066, 0.225],
  [0.034, 0.25],
  [0.03, 0.26],
  [0.03, 0.3],
  [0, 0.3],
];

export function serilin(o: MachineOptions = {}): Machine {
  const n = o.colors || 3,
    { parts, add } = createParts();
  const L = n === 3 ? 6.3 : 4.7,
    pit = 0.425,
    per = 1.5,
    xs = n === 3 ? [-1.7, 0, 1.7] : [-0.85, 0.85],
    ink = ['#0092e0', '#e7372e', '#f2b705'];
  const bd = add(() => identity(), [0, -0.15, 0]);
  bd.box([0, 0.46, 0], [L, 0.66, 1.1], '#9aa2a7');
  bd.box([0, 0.84, 0], [L + 0.06, 0.07, 1.2], COLORS.steel);
  bd.box([0, 0.67, 0.556], [L, 0.05, 0.02], COLORS.violet, { em: 0.12 });
  for (let i = 0; i < Math.round(L / 0.8); i++) {
    const w = L / Math.round(L / 0.8),
      x = -L / 2 + w * (i + 0.5);
    bd.box([x, 0.39, 0.556], [w - 0.05, 0.42, 0.014], '#c9ced1', { major: false });
    bd.box([x + w / 2 - 0.09, 0.4, 0.57], [0.02, 0.14, 0.02], COLORS.steel, { major: false });
  }
  for (let i = 0; i < 6; i++)
    [-0.45, 0.45].forEach((z) =>
      bd.cyl([-L / 2 + 0.25 + (i * (L - 0.5)) / 5, 0.07, z], 0.05, 0.14, 'y', COLORS.mid, { seg: 12 }),
    );
  const gd = add(() => identity(), [0, 0.9, 0]),
    gp = n === 3 ? [-L / 2 + 0.05, -0.85, 0.85, L / 2 - 0.05] : [-L / 2 + 0.05, 0, L / 2 - 0.05];
  gp.forEach((x) => [-0.55, 0.55].forEach((z) => gd.box([x, 1.44, z], [0.05, 1.13, 0.05], COLORS.steel)));
  [-0.55, 0.55].forEach((z) => gd.box([0, 2, z], [L - 0.05, 0.06, 0.06], COLORS.steel));
  gp.forEach((x) => gd.box([x, 2, 0], [0.05, 0.05, 1.08], COLORS.steel, { major: false }));
  gd.box([0, 2.05, -0.36], [L - 0.1, 0.04, 0.4], '#d5761f', { major: false });
  const step = (t: number) => {
    const u = (t / per) % 1;
    return { u, k: Math.floor(t / per), s: smoothstep(0.72, 1, u) };
  };
  const bt = Math.floor((L - 0.3) / pit),
    x0 = -Math.floor(bt / 2) * pit;
  const cv = add(() => identity());
  cv.box([0, 0.93, 0], [L - 0.1, 0.1, 0.2], COLORS.mid);
  [-0.13, 0.13].forEach((z) => cv.box([0, 1, z], [L - 0.1, 0.05, 0.03], COLORS.steel, { major: false }));
  [-L / 2 + 0.12, L / 2 - 0.12].forEach((x) => cv.cyl([x, 0.93, 0], 0.1, 0.24, 'z', COLORS.dark));
  for (let i = 0; i < bt; i++) {
    const pos = (t: number) => {
      const { k, s } = step(t);
      const j = (i + k) % bt;
      return x0 + (j + s) * pit;
    };
    const mat = (t: number) => {
      const { u, k, s } = step(t),
        x = pos(t);
      const on = s === 0 && xs.some((q) => Math.abs(q - x) < 0.06);
      const w = on ? smoothstep(0.02, 0.16, u) * (1 - smoothstep(0.56, 0.7, u)) : 0;
      const j = (i + k) % bt,
        f = j === bt - 1 ? 1 - s : 1;
      return chain(
        translate(x, 1 + w * 0.14, w * -0.14),
        rotateX((w * Math.PI) / 2),
        rotateY(on ? smoothstep(0.16, 0.56, u) * Math.PI * 2 : 0),
        scale(Math.max(f, 0.0001)),
      );
    };
    const b = add(mat, [0, 0, 0]);
    b.lathe(BOTTLE, '#f4f6f6', { seg: 20, smooth: false });
    b.cyl([0, -0.012, 0], 0.085, 0.03, 'y', COLORS.dark, { seg: 14 });
    xs.forEach((q, c) => {
      const g = add((t) => {
        const x = pos(t),
          { u } = step(t);
        return multiply(mat(t), scale(x > q + 0.06 || (Math.abs(x - q) < 0.06 && u > 0.5) ? 1 : 0.0001));
      });
      g.lathe(
        [
          [0.0735, 0.05 + c * 0.048],
          [0.0735, 0.085 + c * 0.048],
        ],
        ink[c],
        { seg: 20, rings: 9 },
      );
    });
  }
  xs.forEach((x, i) => {
    const s = add(() => identity(), [0, 0.35, -0.55]);
    [-0.36, 0.36].forEach((d) => {
      s.box([x + d, 1.3, -0.42], [0.1, 0.86, 0.12], COLORS.dark);
      s.box([x + d, 1.3, -0.355], [0.03, 0.8, 0.02], COLORS.steel, { major: false });
    });
    s.box([x, 1.72, -0.42], [0.94, 0.14, 0.16], COLORS.dark);
    s.cyl([x, 1.87, -0.42], 0.07, 0.2, 'y', COLORS.mid);
    s.box([x, 1.72, -0.2], [0.16, 0.12, 0.34], COLORS.mid, { major: false });
    const v = (t: number) => {
      const { u } = step(t);
      return -0.13 + 0.26 * smoothstep(0.16, 0.56, u) * (1 - smoothstep(0.72, 1, u));
    };
    const f = add((t) => translate(x + v(t), 1.27, -0.02), [0, 0.55, 0.1]);
    [-0.3, 0.3].forEach((z) => f.box([0, 0, z], [0.8, 0.045, 0.05], COLORS.steel));
    [-0.4, 0.4].forEach((d) => f.box([d, 0, 0], [0.05, 0.045, 0.65], COLORS.steel));
    f.box([0, -0.012, 0], [0.76, 0.008, 0.56], ink[i], { em: 0.1, major: false });
    const r = add(() => identity(), [0, 0.85, 0.1]);
    r.box([x, 1.36, -0.02], [0.035, 0.14, 0.42], COLORS.light, { major: false });
    r.box([x, 1.46, -0.02], [0.09, 0.08, 0.48], COLORS.dark, { major: false });
    r.box([x, 1.56, -0.1], [0.1, 0.16, 0.12], COLORS.red, { major: false });
    r.cyl([x + 0.09, 1.5, 0.1], 0.022, 0.26, 'y', COLORS.steel, { seg: 10 });
    const uv = add(() => identity(), [0, 0.15, 0.5]);
    uv.box([x + pit * 1.5, 1.3, -0.2], [0.26, 0.46, 0.2], COLORS.mid);
    uv.box([x + pit * 1.5, 1.2, -0.096], [0.17, 0.2, 0.01], '#8a4dff', { em: 1.6, major: false });
    uv.pipe(
      [
        [x + pit * 1.5, 1.53, -0.2],
        [x + pit * 1.5, 1.75, -0.22],
        [x + pit * 1.5 + 0.1, 2, -0.3],
      ],
      0.03,
      COLORS.dark,
    );
  });
  const h = add(() => identity(), [0.3, 0.1, 0.5]);
  h.cyl([L / 2 - 0.35, 1.3, 0.62], 0.03, 0.9, 'y', COLORS.mid);
  h.at(chain(translate(L / 2 - 0.35, 1.62, 0.7), rotateX(-0.15)));
  h.box([0, 0, 0], [0.62, 0.42, 0.07], COLORS.dark, { major: true });
  h.box([0, 0.005, 0.037], [0.55, 0.34, 0.006], '#0092e0', { em: 0.55, major: false });
  h.box([-0.14, 0.02, 0.042], [0.2, 0.22, 0.004], '#eef1f2', { em: 0.5, major: false });
  h.at();
  return {
    parts,
    range: [-L / 2 - 0.1, L / 2 + 0.1],
    center: [0, 1, 0],
    fit: L * 0.43,
    yaw: -0.5,
    pitch: 0.26,
    anchors: {
      uv: [xs[0] + pit * 1.5, 1.3, -0.1],
      hmi: [L / 2 - 0.35, 1.75, 0.72],
      screen: [xs[1], 1.5, 0],
      conv: [-L / 2 + 0.5, 1.05, 0.2],
    },
  };
}
