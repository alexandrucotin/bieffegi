import {
  linearRgb,
  chain,
  cross,
  identity,
  norm,
  rotateX,
  rotateZ,
  sub,
  transformPoint,
  transformVector,
  translate,
  type Mat4,
  type Vec3,
} from './math';

export type ShapeOptions = {
  /** Glow, 0 = none. */
  em?: number;
  /** Main edges are also drawn in the hand sketch. */
  major?: boolean;
  /** Facets around the axis. */
  seg?: number;
  smooth?: boolean;
  /** One vertical line every n facets. */
  ribs?: number;
  /** One horizontal ring every n profile points. */
  rings?: number;
  /** Second radius, for cones. */
  r2?: number;
};

export class Part {
  /** Triangles: position, normal, colour and glow. */
  triangles: number[] = [];
  /** Drawing lines: position, direction, random seed and weight. */
  lines: number[] = [];
  private m: Mat4 = identity();

  /**
   * @param motion position of the part at time t (seconds)
   * @param explode direction in which the part moves in the exploded view
   */
  constructor(
    readonly motion: (t: number) => Mat4,
    readonly explode: Vec3 = [0, 0, 0],
  ) {}

  /** Local frame for the shapes added next; without arguments it goes back to the origin. */
  at(m: Mat4 = identity()) {
    this.m = m;
    return this;
  }
  tri(a: Vec3, b: Vec3, c: Vec3, col: number[], na?: Vec3, nb?: Vec3, nc?: Vec3) {
    const f = norm(cross(sub(b, a), sub(c, a)));
    (
      [
        [a, na],
        [b, nb],
        [c, nc],
      ] as [Vec3, Vec3 | undefined][]
    ).forEach(([p, n]) => {
      const q = transformPoint(this.m, p),
        k = norm(transformVector(this.m, n || f));
      this.triangles.push(...q, ...k, ...col);
    });
  }
  quad(a: Vec3, b: Vec3, c: Vec3, d: Vec3, col: number[]) {
    this.tri(a, b, c, col);
    this.tri(a, c, d, col);
  }
  line(a: Vec3, b: Vec3, major = false) {
    const p = transformPoint(this.m, a),
      q = transformPoint(this.m, b),
      d = sub(q, p),
      s = Math.random() * 100;
    this.lines.push(...q, ...d, s, major ? 1 : 0, ...p, -d[0], -d[1], -d[2], s + 3.7, major ? 1 : 0);
  }
  box(c: Vec3, s: Vec3, hex: string, o: ShapeOptions = {}) {
    const col = [...linearRgb(hex), o.em || 0],
      [x, y, z] = c,
      [a, b, d] = s.map((k) => k / 2);
    const P = [
      [-a, -b, -d],
      [a, -b, -d],
      [a, b, -d],
      [-a, b, -d],
      [-a, -b, d],
      [a, -b, d],
      [a, b, d],
      [-a, b, d],
    ].map((p) => [p[0] + x, p[1] + y, p[2] + z]);
    [
      [4, 5, 6, 7],
      [1, 0, 3, 2],
      [5, 1, 2, 6],
      [0, 4, 7, 3],
      [7, 6, 2, 3],
      [0, 1, 5, 4],
    ].forEach((f) => this.quad(P[f[0]], P[f[1]], P[f[2]], P[f[3]], col));
    const mj = o.major ?? Math.max(...s) > 0.7;
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ].forEach((e) => this.line(P[e[0]], P[e[1]], mj));
    return this;
  }
  /** Solid of revolution from a [radius, height] profile. */
  lathe(prof: number[][], hex: string, o: ShapeOptions = {}) {
    const col = [...linearRgb(hex), o.em || 0],
      n = o.seg || 24,
      sm = o.smooth;
    const nr = prof.map((p, i) => {
      const a = prof[Math.max(0, i - 1)],
        b = prof[Math.min(prof.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
    });
    const P = (p: number[], k: number) => {
      const t = (k / n) * 2 * Math.PI;
      return [p[0] * Math.cos(t), p[1], -p[0] * Math.sin(t)];
    };
    const N = (q: number[], k: number) => {
      const t = (k / n) * 2 * Math.PI;
      return [q[0] * Math.cos(t), q[1], -q[0] * Math.sin(t)];
    };
    for (let i = 0; i < prof.length - 1; i++) {
      const a = prof[i],
        b = prof[i + 1],
        L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
        f = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L];
      const na = sm ? nr[i] : f,
        nb = sm ? nr[i + 1] : f;
      for (let k = 0; k < n; k++) {
        if (a[0] > 1e-5)
          this.tri(P(a, k), P(a, k + 1), P(b, k + 1), col, N(na, k), N(na, k + 1), N(nb, k + 1));
        if (b[0] > 1e-5) this.tri(P(a, k), P(b, k + 1), P(b, k), col, N(na, k), N(nb, k + 1), N(nb, k));
        if (k % (o.ribs || 6) === 0) this.line(P(a, k), P(b, k), o.major);
      }
    }
    prof.forEach((p, i) => {
      if (p[0] > 1e-5 && i % (o.rings || 1) === 0)
        for (let k = 0; k < n; k++) this.line(P(p, k), P(p, k + 1));
    });
    return this;
  }
  cyl(c: Vec3, r: number, h: number, axis: 'x' | 'y' | 'z', hex: string, o: ShapeOptions = {}) {
    const keep = this.m,
      R = axis === 'x' ? rotateZ(-Math.PI / 2) : axis === 'z' ? rotateX(Math.PI / 2) : identity(),
      r2 = o.r2 ?? r;
    this.m = chain(keep, translate(c[0], c[1], c[2]), R);
    this.lathe(
      [
        [0, -h / 2],
        [r, -h / 2],
        [r2, h / 2],
        [0, h / 2],
      ],
      hex,
      o,
    );
    this.m = keep;
    return this;
  }
  pipe(pts: Vec3[], r: number, hex: string) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i],
        b = pts[i + 1],
        d = norm(sub(b, a)),
        u = norm(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])),
        w = cross(d, u),
        col = [...linearRgb(hex), 0],
        n = 8;
      const C = (p: Vec3, k: number) => {
        const t = (k / n) * 2 * Math.PI;
        return p.map((q, j) => q + r * (Math.cos(t) * u[j] + Math.sin(t) * w[j]));
      };
      const M = (k: number) => {
        const t = (k / n) * 2 * Math.PI;
        return u.map((q, j) => Math.cos(t) * q + Math.sin(t) * w[j]);
      };
      for (let k = 0; k < n; k++) {
        this.tri(C(a, k), C(a, k + 1), C(b, k + 1), col, M(k), M(k + 1), M(k + 1));
        this.tri(C(a, k), C(b, k + 1), C(b, k), col, M(k), M(k + 1), M(k));
      }
      this.line(C(a, 0), C(b, 0));
      this.line(C(a, 4), C(b, 4));
    }
    return this;
  }
  sphere(r: number, hex: string, o: ShapeOptions = {}) {
    const p: number[][] = [];
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * Math.PI;
      p.push([i === 0 || i === 28 ? 0 : r * Math.sin(t), -r * Math.cos(t)]);
    }
    return this.lathe(p, hex, { seg: 48, smooth: true, rings: 4, ribs: 6, major: true, ...o });
  }
}
