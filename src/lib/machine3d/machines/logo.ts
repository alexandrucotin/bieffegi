import { linearRgb, chain, identity, scale, smoothstep, translate, type Vec3 } from '../math';
import { createParts, type Machine } from '../types';

export function logo(): Machine {
  const { parts, add } = createParts(),
    per = 7;
  const op = (t: number) => {
      const u = (t / per) % 1;
      return 1 - smoothstep(0, 0.14, u) + smoothstep(0.4, 0.56, u);
    },
    inf = (t: number) => {
      const u = (t / per) % 1;
      return smoothstep(0.14, 0.34, u) * (1 - smoothstep(0.93, 0.99, u));
    };
  const s = add((t) => scale(0.18 + 0.82 * inf(t)));
  s.sphere(1, '#1f4a8f');
  [-1, 1].forEach((q) => {
    const m = add((t) => translate(q * 0.42 * op(t), 0, 0)),
      w = 0.62,
      h = 0.95,
      back = 1.5,
      n = 14,
      g = [...linearRgb('#8d9599'), 0];
    const P = (k: number, z: number) => {
      const y = -h / 2 + (h * k) / n;
      return [q * Math.sqrt(Math.max(0, 1.03 * 1.03 - y * y - (w / 2) * (w / 2) * 0)), y, z];
    };
    for (let k = 0; k < n; k++) {
      const a = P(k, -w / 2),
        b = P(k + 1, -w / 2),
        c = P(k + 1, w / 2),
        d = P(k, w / 2),
        bk = (y: number, z: number) => [q * back, y, z],
        y0 = a[1],
        y1 = b[1];
      const Q = (...v: Vec3[]) =>
        q > 0 ? m.quad(v[0], v[1], v[2], v[3], g) : m.quad(v[3], v[2], v[1], v[0], g);
      Q(a, d, c, b);
      Q(d, bk(y0, w / 2), bk(y1, w / 2), c);
      Q(b, bk(y1, -w / 2), bk(y0, -w / 2), a);
      Q(bk(y0, w / 2), bk(y0, -w / 2), bk(y1, -w / 2), bk(y1, w / 2));
      m.line(a, b, true);
      m.line(d, c, true);
    }
    const xi = Math.abs(P(n, 0)[0]);
    const strips = q > 0 ? ['#35a936', '#f0f1ea', '#e7372e'] : ['#a6adb0', '#a6adb0', '#a6adb0'],
      W = (back - xi) / 3;
    strips.forEach((c, i) =>
      m.box([q * (xi + W * (i + 0.5)), h / 2 + 0.012, 0], [W, 0.024, w], c, { major: false }),
    );
    m.box([(q * (xi + back)) / 2, -h / 2 - 0.012, 0], [back - xi, 0.024, w], '#7e868a', { major: true });
    [-0.3, 0.3].forEach((y) =>
      [-0.18, 0.18].forEach((z) =>
        m.cyl([q * (back + 0.02), y, z], 0.045, 0.05, 'x', '#4f575b', { seg: 14 }),
      ),
    );
  });
  const b = add(() => identity());
  b.cyl([0, 1.45, 0], 0.1, 0.4, 'y', '#7e868a', { r2: 0.16, major: true });
  const par = add((t) =>
    chain(translate(0, 1.27, 0), scale(1, Math.max(0.0001, 0.35 + 0.65 * (1 - inf(t))), 1)),
  );
  par.cyl([0, -0.55, 0], 0.06, 1.1, 'y', '#1f4a8f');
  return { parts, range: [-2.1, 2.1], center: [0, 0.12, 0], fit: 1.75, yaw: 0.72, pitch: 0.42, floor: -1.25 };
}
