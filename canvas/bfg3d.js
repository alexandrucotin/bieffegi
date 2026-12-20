/* Bieffegi 3D: plain WebGL2, no libraries. Sketch -> wireframe -> solid. */
(function () {
  const I = () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3]; return o; };
  const T = (x, y, z) => [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1];
  const S = (x, y = x, z = x) => [x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1];
  const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]; };
  const RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; };
  const RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]; };
  const chain = (...m) => m.reduce(mul);
  const pt = (m, p) => [m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12], m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
  const vec = (m, p) => [m[0]*p[0]+m[4]*p[1]+m[8]*p[2], m[1]*p[0]+m[5]*p[1]+m[9]*p[2], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]];
  const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const norm = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
  const look = (e, c, u) => { const z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x); return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]), -(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]), -(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]), 1]; };
  const persp = (f, a, n, r) => { const t = 1 / Math.tan(f / 2); return [t/a,0,0,0, 0,t,0,0, 0,0,(r+n)/(n-r),-1, 0,0,2*r*n/(n-r),0]; };
  const ortho = (s, n, f) => [1/s,0,0,0, 0,1/s,0,0, 0,0,2/(n-f),0, 0,0,(f+n)/(n-f),1];
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rgb = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
  const raw = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  /* ---------- geometry ---------- */
  class Node3 {
    constructor(fn, ex) { this.fn = fn; this.ex = ex || [0,0,0]; this.v = []; this.l = []; this.m = I(); }
    at(m) { this.m = m || I(); return this; }
    tri(a, b, c, col, na, nb, nc) {
      const f = norm(cross(sub(b, a), sub(c, a)));
      [[a, na], [b, nb], [c, nc]].forEach(([p, n]) => { const q = pt(this.m, p), k = norm(vec(this.m, n || f)); this.v.push(...q, ...k, ...col); });
    }
    quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
    line(a, b, major) {
      const p = pt(this.m, a), q = pt(this.m, b), d = sub(q, p), s = Math.random() * 100;
      this.l.push(...q, ...d, s, major ? 1 : 0, ...p, -d[0], -d[1], -d[2], s + 3.7, major ? 1 : 0);
    }
    box(c, s, hex, o = {}) {
      const col = [...rgb(hex), o.em || 0], [x, y, z] = c, [a, b, d] = s.map(k => k / 2);
      const P = [[-a,-b,-d],[a,-b,-d],[a,b,-d],[-a,b,-d],[-a,-b,d],[a,-b,d],[a,b,d],[-a,b,d]].map(p => [p[0]+x, p[1]+y, p[2]+z]);
      [[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]].forEach(f => this.quad(P[f[0]], P[f[1]], P[f[2]], P[f[3]], col));
      const mj = o.major ?? Math.max(...s) > 0.7;
      [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(e => this.line(P[e[0]], P[e[1]], mj));
      return this;
    }
    lathe(prof, hex, o = {}) {
      const col = [...rgb(hex), o.em || 0], n = o.seg || 24, sm = o.smooth;
      const nr = prof.map((p, i) => { const a = prof[Math.max(0, i-1)], b = prof[Math.min(prof.length-1, i+1)]; const l = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1; return [(b[1]-a[1])/l, -(b[0]-a[0])/l]; });
      const P = (p, k) => { const t = k / n * 2 * Math.PI; return [p[0]*Math.cos(t), p[1], -p[0]*Math.sin(t)]; };
      const N = (q, k) => { const t = k / n * 2 * Math.PI; return [q[0]*Math.cos(t), q[1], -q[0]*Math.sin(t)]; };
      for (let i = 0; i < prof.length - 1; i++) {
        const a = prof[i], b = prof[i+1], L = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1, f = [(b[1]-a[1])/L, -(b[0]-a[0])/L];
        const na = sm ? nr[i] : f, nb = sm ? nr[i+1] : f;
        for (let k = 0; k < n; k++) {
          if (a[0] > 1e-5) this.tri(P(a,k), P(a,k+1), P(b,k+1), col, N(na,k), N(na,k+1), N(nb,k+1));
          if (b[0] > 1e-5) this.tri(P(a,k), P(b,k+1), P(b,k), col, N(na,k), N(nb,k+1), N(nb,k));
          if (k % (o.ribs || 6) === 0) this.line(P(a,k), P(b,k), o.major);
        }
      }
      prof.forEach((p, i) => { if (p[0] > 1e-5 && i % (o.rings || 1) === 0) for (let k = 0; k < n; k++) this.line(P(p,k), P(p,k+1), 0); });
      return this;
    }
    cyl(c, r, h, axis, hex, o = {}) {
      const keep = this.m, R = axis === 'x' ? RZ(-Math.PI/2) : axis === 'z' ? RX(Math.PI/2) : I(), r2 = o.r2 ?? r;
      this.m = chain(keep, T(...c), R);
      this.lathe([[0,-h/2],[r,-h/2],[r2,h/2],[0,h/2]], hex, o);
      this.m = keep; return this;
    }
    pipe(pts, r, hex) {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i+1], d = norm(sub(b, a)), u = norm(cross(d, Math.abs(d[1]) > .9 ? [1,0,0] : [0,1,0])), w = cross(d, u), col = [...rgb(hex), 0], n = 8;
        const C = (p, k) => { const t = k/n*2*Math.PI; return p.map((q, j) => q + r*(Math.cos(t)*u[j] + Math.sin(t)*w[j])); };
        const M = k => { const t = k/n*2*Math.PI; return u.map((q, j) => Math.cos(t)*q + Math.sin(t)*w[j]); };
        for (let k = 0; k < n; k++) { this.tri(C(a,k), C(a,k+1), C(b,k+1), col, M(k), M(k+1), M(k+1)); this.tri(C(a,k), C(b,k+1), C(b,k), col, M(k), M(k+1), M(k)); }
        this.line(C(a,0), C(b,0)); this.line(C(a,4), C(b,4));
      }
      return this;
    }
    sphere(r, hex, o = {}) { const p = []; for (let i = 0; i <= 28; i++) { const t = i/28*Math.PI; p.push([i === 0 || i === 28 ? 0 : r*Math.sin(t), -r*Math.cos(t)]); } return this.lathe(p, hex, { seg: 48, smooth: 1, rings: 4, ribs: 6, major: 1, ...o }); }
  }

  /* ---------- machines ---------- */
  const C = { steel: '#aeb6bb', dark: '#2c323a', mid: '#69727a', light: '#dfe3e4', blue: '#1f4fa8', logo: '#1a3c72', yellow: '#e0a010', red: '#d8402a', violet: '#663388', green: '#3a7d2a' };
  const BOTTLE = [[0,0],[.066,0],[.072,.012],[.072,.2],[.066,.225],[.034,.25],[.03,.26],[.03,.3],[0,.3]];

  function diblow() {
    const N = [], add = (f, e) => { const n = new Node3(f, e); N.push(n); return n; };
    const st = t => { const u = (t / 6) % 1, k = Math.floor(t / 6); return { u, k, a: Math.PI * (k + ss(.8, 1, u)) }; };
    const fr = add(() => I(), [0,.5,0]);
    [-2.15, 2.15].forEach(x => [-1.5, 1.5].forEach(z => { fr.box([x,1.6,z],[.17,3.2,.17],C.blue); fr.box([x,.04,z],[.42,.08,.42],C.blue,{major:0}); }));
    [-1.5, 1.5].forEach(z => { fr.box([0,3.2,z],[4.47,.2,.17],C.blue); });
    [-2.15, 0, 2.15].forEach(x => fr.box([x,3.2,0],[.17,.2,2.85],C.blue));
    fr.box([1.1,3.32,0],[2.1,.04,2.95],C.mid,{major:0});
    [-1.5, 1.5].forEach(z => { for (let i = 0; i <= 5; i++) fr.box([-2.15+i*.86,3.72,z],[.045,.84,.045],C.blue,{major:0}); fr.box([0,4.14,z],[4.35,.05,.05],C.blue); fr.box([0,3.78,z],[4.35,.035,.035],C.blue,{major:0}); });
    [-2.15, 2.15].forEach(x => { fr.box([x,4.14,0],[.05,.05,3],C.blue); fr.box([x,3.78,0],[.035,.035,3],C.blue,{major:0}); });
    fr.box([0,.06,-1.5],[4.3,.12,.16],C.blue); fr.box([0,.06,1.5],[4.3,.12,.16],C.blue);
    const ex = add(() => I(), [0,1.5,0]);
    ex.box([1.25,3.72,0],[.95,.72,.8],C.light); ex.box([.6,3.75,0],[.4,.5,.5],C.mid,{major:0});
    ex.cyl([-.35,3.75,0],.17,1.7,'x',C.steel,{major:1});
    for (let i = 0; i < 6; i++) ex.cyl([-1+i*.26,3.75,0],.215,.14,'x',i%2?C.mid:C.dark);
    ex.lathe.call(ex.at(T(.15,3.95,0)), [[0,0],[.08,0],[.08,.18],[.38,.6],[.38,.78],[.34,.78],[.06,.2],[0,.2]], C.steel, {major:1}); ex.at();
    ex.cyl([-1.25,3.72,0],.3,.62,'y',C.steel,{major:1}); ex.cyl([-1.25,3.1,0],.22,.64,'y',C.mid); ex.cyl([-1.25,2.66,0],.13,.26,'y',C.yellow,{r2:.2});
    for (let i = 0; i < 8; i++) { const a = i/8*6.283; ex.cyl([-1.25+.25*Math.cos(a),4.06,.25*Math.sin(a)],.028,.08,'y',C.dark,{seg:8}); }
    const ro = add(t => RY(st(t).a));
    ro.cyl([0,.2,0],.95,.16,'y',C.dark,{seg:40,major:1}); ro.cyl([0,.38,0],.78,.2,'y',C.yellow,{seg:40}); ro.cyl([0,1.35,0],.42,1.8,'y',C.yellow,{seg:32,major:1}); ro.cyl([0,2.32,0],.52,.14,'y',C.yellow,{seg:32});
    for (let i = 0; i < 16; i++) { const a = i/16*6.283; ro.cyl([.68*Math.cos(a),.5,.68*Math.sin(a)],.03,.05,'y',C.steel,{seg:8}); }
    [-1, 1].forEach(s => {
      [-1, 1].forEach(q => {
        ro.box([s*1.2,1.5,q*1.12],[1.2,1.42,.1],C.yellow);
        ro.box([s*.62,1.5,q*.75],[.12,1.2,.7],C.yellow);
        [.98, 2.02].forEach(y => ro.box([s*1.2,y,q*1.21],[1.2,.08,.12],C.yellow,{major:0}));
        [-.35, 0, .35].forEach(x => ro.box([s*1.2+x,1.5,q*1.21],[.05,1.4,.1],C.yellow,{major:0}));
        ro.cyl([s*1.2,1.5,q*1.32],.16,.34,'z',C.dark,{major:1});
      });
      [.92, 2.08].forEach(y => [-.5, .5].forEach(x => ro.cyl([s*1.2+x,y,0],.04,2.3,'z',C.steel,{seg:12})));
    });
    [0, 1].forEach(i => {
      const sx = i ? 1 : -1;
      const open = t => { const { u, k } = st(t), front = (k + i) % 2 === 0; return front ? 1 - ss(.45, .58, u) : ss(.3, .44, u); };
      [-1, 1].forEach(q => {
        const p = add(t => chain(RY(st(t).a), T(sx*1.2, 1.5, q*(.0 + .5*open(t)))), [sx*.3,0,q*.5]);
        p.box([0,0,q*.17],[.74,.98,.3],C.steel); p.box([0,0,q*.37],[1.12,1.3,.1],C.yellow); p.cyl([0,0,q*.5],.085,.3,'z',C.steel);
        for (let y = -3; y <= 3; y++) p.box([.375*-1,y*.13,q*.17],[.03,.05,.18],C.blue,{major:0});
        [-.3,.3].forEach(x => [-.42,.42].forEach(y => p.cyl([x,y,q*.015],.03,.03,'z',C.dark,{seg:10})));
      });
      const prof = [[0,-.42],[.07,-.42]]; for (let j = 0; j <= 14; j++) { prof.push([j%2?.135:.1, -.34+j*.047]); } prof.push([.07,.4],[0,.4]);
      const pa = add(t => { const { u, k } = st(t), back = (k + i) % 2 === 1; const s = back ? 1 - ss(.66, .72, u) : 0, d = back ? ss(.52, .7, u) : 0; return chain(RY(st(t).a), T(sx*1.2, 1.5 - d*d*1.1, 0), S(Math.max(s, .0001))); });
      pa.lathe(prof, C.light, { seg: 20 });
    });
    const par = add(t => { const { u } = st(t), g = ss(.02, .42, u) * (u < .6 ? 1 : 0); return chain(T(-1.25,2.54,0), S(1, Math.max(g, .0001), 1)); });
    par.cyl([0,-.6,0],.07,1.2,'y','#cfe0ee');
    const cb = add(() => I(), [.8,0,0]);
    cb.box([3,.98,-.75],[.8,1.8,1.3],C.light); cb.box([2.99,.05,-.75],[.84,.1,1.34],C.dark,{major:0});
    [-.32,.32].forEach(z => cb.box([2.59,1,-.75+z],[.02,1.6,.58],'#eceff0',{major:0}));
    cb.cyl([2.75,.7,1.75],.045,1.4,'y',C.mid); cb.cyl([2.75,.03,1.75],.24,.05,'y',C.dark);
    cb.at(chain(T(2.75,1.6,1.75),RX(-.18))); cb.box([0,0,0],[.72,.56,.16],C.light); cb.box([-.1,.02,.085],[.44,.36,.01],'#0092e0',{em:.6,major:0});
    for (let i = 0; i < 4; i++) cb.cyl([.25,.16-i*.1,.09],.026,.03,'z',i ? C.mid : C.red,{seg:10}); cb.at();
    return { nodes: N, range: [-2.5, 3.5], center: [.35, 2.05, 0], fit: 3.05, yaw: -.62, pitch: .2, anchors: { head: [-1.25,3.1,.2], turret: [0,2.36,0], hmi: [2.75,1.8,1.8] } };
  }

  function serilin(o = {}) {
    const n = o.colors || 3, N = [], add = (f, e) => { const k = new Node3(f, e); N.push(k); return k; };
    const L = n === 3 ? 6.3 : 4.7, pit = .425, per = 1.5, xs = n === 3 ? [-1.7, 0, 1.7] : [-.85, .85], ink = ['#0092e0', '#e7372e', '#f2b705'];
    const bd = add(() => I(), [0,-.15,0]);
    bd.box([0,.46,0],[L,.66,1.1],'#9aa2a7'); bd.box([0,.84,0],[L+.06,.07,1.2],C.steel); bd.box([0,.67,.556],[L,.05,.02],C.violet,{em:.12});
    for (let i = 0; i < Math.round(L/.8); i++) { const w = L/Math.round(L/.8), x = -L/2+w*(i+.5); bd.box([x,.39,.556],[w-.05,.42,.014],'#c9ced1',{major:0}); bd.box([x+w/2-.09,.4,.57],[.02,.14,.02],C.steel,{major:0}); }
    for (let i = 0; i < 6; i++) [-.45,.45].forEach(z => bd.cyl([-L/2+.25+i*(L-.5)/5,.07,z],.05,.14,'y',C.mid,{seg:12}));
    const gd = add(() => I(), [0,.9,0]), gp = n === 3 ? [-L/2+.05,-.85,.85,L/2-.05] : [-L/2+.05,0,L/2-.05];
    gp.forEach(x => [-.55,.55].forEach(z => gd.box([x,1.44,z],[.05,1.13,.05],C.steel)));
    [-.55,.55].forEach(z => gd.box([0,2,z],[L-.05,.06,.06],C.steel)); gp.forEach(x => gd.box([x,2,0],[.05,.05,1.08],C.steel,{major:0}));
    gd.box([0,2.05,-.36],[L-.1,.04,.4],'#d5761f',{major:0});
    const step = t => { const u = (t/per) % 1; return { u, k: Math.floor(t/per), s: ss(.72, 1, u) }; };
    const bt = Math.floor((L - .3) / pit), x0 = -Math.floor(bt/2) * pit;
    const cv = add(() => I());
    cv.box([0,.93,0],[L-.1,.1,.2],C.mid); [-.13,.13].forEach(z => cv.box([0,1,z],[L-.1,.05,.03],C.steel,{major:0}));
    [-L/2+.12, L/2-.12].forEach(x => cv.cyl([x,.93,0],.1,.24,'z',C.dark));
    for (let i = 0; i < bt; i++) {
      const pos = t => { const { k, s } = step(t); let j = (i + k) % bt; return x0 + (j + s) * pit; };
      const mat = t => { const { u, k, s } = step(t), x = pos(t); const on = s === 0 && xs.some(q => Math.abs(q - x) < .06); const w = on ? ss(.02,.16,u)*(1-ss(.56,.7,u)) : 0; const j = (i+k)%bt, f = j === bt-1 ? 1-s : 1; return chain(T(x, 1 + w*.14, w*-.14), RX(w*Math.PI/2), RY(on ? ss(.16,.56,u)*Math.PI*2 : 0), S(Math.max(f,.0001))); };
      const b = add(mat, [0,0,0]); b.lathe(BOTTLE, '#f4f6f6', { seg: 20, smooth: 0 }); b.cyl([0,-.012,0],.085,.03,'y',C.dark,{seg:14});
      xs.forEach((q, c) => { const g = add(t => { const x = pos(t), { u } = step(t); return mul(mat(t), S(x > q + .06 || (Math.abs(x-q) < .06 && u > .5) ? 1 : .0001)); }); g.lathe([[.0735,.05+c*.048],[.0735,.085+c*.048]], ink[c], { seg: 20, rings: 9 }); });
    }
    xs.forEach((x, i) => {
      const s = add(() => I(), [0,.35,-.55]);
      [-.36,.36].forEach(d => { s.box([x+d,1.3,-.42],[.1,.86,.12],C.dark); s.box([x+d,1.3,-.355],[.03,.8,.02],C.steel,{major:0}); });
      s.box([x,1.72,-.42],[.94,.14,.16],C.dark); s.cyl([x,1.87,-.42],.07,.2,'y',C.mid); s.box([x,1.72,-.2],[.16,.12,.34],C.mid,{major:0});
      const v = t => { const { u } = step(t); return -.13 + .26*ss(.16,.56,u)*(1-ss(.72,1,u)); };
      const f = add(t => T(x+v(t),1.27,-.02), [0,.55,.1]);
      [-.3,.3].forEach(z => f.box([0,0,z],[.8,.045,.05],C.steel)); [-.4,.4].forEach(d => f.box([d,0,0],[.05,.045,.65],C.steel));
      f.box([0,-.012,0],[.76,.008,.56],ink[i],{em:.1,major:0});
      const r = add(() => I(), [0,.85,.1]);
      r.box([x,1.36,-.02],[.035,.14,.42],C.light,{major:0}); r.box([x,1.46,-.02],[.09,.08,.48],C.dark,{major:0}); r.box([x,1.56,-.1],[.1,.16,.12],C.red,{major:0}); r.cyl([x+.09,1.5,.1],.022,.26,'y',C.steel,{seg:10});
      const uv = add(() => I(), [0,.15,.5]);
      uv.box([x+pit*1.5,1.3,-.2],[.26,.46,.2],C.mid); uv.box([x+pit*1.5,1.2,-.096],[.17,.2,.01],'#8a4dff',{em:1.6,major:0});
      uv.pipe([[x+pit*1.5,1.53,-.2],[x+pit*1.5,1.75,-.22],[x+pit*1.5+.1,2,-.3]],.03,C.dark);
    });
    const h = add(() => I(), [.3,.1,.5]);
    h.cyl([L/2-.35,1.3,.62],.03,.9,'y',C.mid); h.at(chain(T(L/2-.35,1.62,.7),RX(-.15))); h.box([0,0,0],[.62,.42,.07],C.dark,{major:1}); h.box([0,.005,.037],[.55,.34,.006],'#0092e0',{em:.55,major:0}); h.box([-.14,.02,.042],[.2,.22,.004],'#eef1f2',{em:.5,major:0}); h.at();
    return { nodes: N, range: [-L/2-.1, L/2+.1], center: [0,1,0], fit: L*.43, yaw: -.5, pitch: .26, anchors: { uv: [xs[0]+pit*1.5,1.3,-.1], hmi: [L/2-.35,1.75,.72], screen: [xs[1],1.5,0], conv: [-L/2+.5,1.05,.2] } };
  }

  function oblipack() {
    const N = [], add = (f, e) => { const k = new Node3(f, e); N.push(k); return k; }, TL = chain(T(-.1,1.55,0), RZ(-.72)), per = 2.6;
    const b = add(() => I());
    b.box([-.75,.55,0],[1.15,.86,1],C.light); b.box([-.75,.07,0],[1.2,.14,1.05],C.dark); [-.28,.28].forEach(x => b.box([-.75+x,.56,.506],[.52,.74,.014],'#eef1f2',{major:0}));
    b.box([-.75,1,0],[1.2,.05,1.05],C.green,{em:.04});
    [-.42,.42].forEach(z => { b.box([-1.15,1.6,z],[.09,1.2,.09],C.mid); b.box([.2,.55,z],[.09,1.1,.09],C.mid); });
    const p = add(() => TL);
    [-.42,.42].forEach(z => p.box([-.12,.15,z],[.12,2.2,.08],C.light)); p.box([-.14,.1,0],[.03,1.9,.8],'#cdd3d5');
    for (let i = 0; i < 5; i++) p.cyl([-.02,-.5+i*.1,.0],.02,.7,'z',C.steel,{seg:8});
    p.lathe.call(p.at(chain(TL,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]) && T(.2,.3,0)), [[0,-.75],[.14,-.75],[.14,.45],[.15,.47],[.36,.72],[.36,.76],[.13,.5],[.13,-.74],[0,-.74]], C.steel, {major:1}); p.at();
    [-1,1].forEach(q => { p.box([.2,-.05,q*.2],[.1,.5,.07],C.dark); p.cyl([.2,.16,q*.2],.06,.08,'z',C.mid); p.cyl([.2,-.26,q*.2],.06,.08,'z',C.mid); });
    p.cyl([-.42,.45,0],.3,.62,'z','#e9eef0',{seg:32,major:1}); p.cyl([-.42,.45,0],.06,.86,'z',C.dark);
    [.0,.75].forEach(y => p.cyl([-.16,1.0+y*.2,0],.035,.74,'z',C.steel,{seg:12}));
    [-1,1].forEach(q => { const j = add(t => { const u = (t/per)%1; const c = ss(.35,.45,u)*(1-ss(.6,.7,u)); return mul(TL, T(.2,-.62,q*(.22-.14*c))); }); j.box([0,0,0],[.42,.12,.1],C.green); j.box([0,0,q*.12],[.2,.08,.16],C.dark,{major:0}); });
    const hp = add(() => I(), [0,.6,0]);
    hp.lathe.call(hp.at(T(.8,2.4,0)), [[0,0],[.1,0],[.1,.08],[.5,.42],[.5,.56],[.47,.56],[.08,.12],[0,.12]], C.steel, {seg:32,major:1}); hp.at();
    hp.box([-1.15,2.28,0],[.1,.5,.94],C.mid,{major:0}); [-.46,.46].forEach(z => hp.box([-.2,2.5,z],[2,.06,.06],C.mid));
    const cv = add(() => I(), [.6,0,0]);
    cv.box([1.45,.5,0],[1.7,.08,.6],C.dark); [-.31,.31].forEach(z => cv.box([1.45,.53,z],[1.75,.12,.03],C.steel)); [.75,2.15].forEach(x => [-.26,.26].forEach(z => cv.box([x,.24,z],[.06,.48,.06],C.mid,{major:0}))); [.6,2.3].forEach(x => cv.cyl([x,.5,0],.06,.6,'z',C.steel));
    for (let i = 0; i < 3; i++) {
      const g = add(t => { const w = (t/per + i) % 3; if (w < 1) { const u = w; const s = ss(0,.35,u), d = ss(.68,1,u); const a = pt(TL,[.2,-.72-.12*s,0]), q = [a[0]+(0.95-a[0])*d, a[1]+(.6-a[1])*d, 0]; return chain(T(...q), RZ(-.72 + (.72-Math.PI/2)*d), S(Math.max(s,.0001))); } const x = .95 + (w-1)*.62, f = 1-ss(2.75,3,w); return chain(T(x,.6,0), RZ(-Math.PI/2), S(Math.max(f,.0001))); });
      g.at(S(.32,1,1)); g.lathe([[0,-.17],[.13,-.165],[.145,-.1],[.15,0],[.145,.1],[.13,.165],[0,.17]], '#d9ecd2', {seg:16,smooth:1,major:1}); g.at();
      [-.19,.19].forEach(y => g.box([0,y,0],[.012,.04,.28],'#eef5ea',{major:0})); g.box([.05,0,0],[.01,.12,.14],C.green,{major:0});
    }
    const h = add(() => I(), [0,0,.4]);
    h.cyl([-1.05,1.35,.66],.03,.7,'y',C.mid); h.box([-1.05,1.0,.58],[.06,.06,.2],C.mid,{major:0}); h.box([-1.05,1.78,.68],[.5,.36,.07],C.dark); h.box([-1.05,1.785,.718],[.43,.28,.006],'#0092e0',{em:.55,major:0});
    return { nodes: N, range: [-1.5, 2.5], center: [.35,1.42,0], fit: 2.05, yaw: -.45, pitch: .2, anchors: { hopper: [.8,2.95,0], roll: [-.72,1.6,.32], belt: [1.8,.62,.1] } };
  }

  function logo() {
    const N = [], per = 7, add = (f, e) => { const k = new Node3(f, e); N.push(k); return k; };
    const op = t => { const u = (t/per)%1; return 1 - ss(0,.14,u) + ss(.4,.56,u); }, inf = t => { const u = (t/per)%1; return ss(.14,.34,u)*(1-ss(.93,.99,u)); };
    const s = add(t => S(.18 + .82*inf(t))); s.sphere(1, '#1f4a8f');
    [-1, 1].forEach(q => {
      const m = add(t => T(q*.42*op(t),0,0)), w = .62, h = .95, back = 1.5, n = 14, g = [...rgb('#8d9599'), 0];
      const P = (k, z) => { const y = -h/2 + h*k/n; return [q*Math.sqrt(Math.max(0, 1.03*1.03 - y*y - (w/2)*(w/2)*0)) , y, z]; };
      for (let k = 0; k < n; k++) {
        const a = P(k,-w/2), b = P(k+1,-w/2), c = P(k+1,w/2), d = P(k,w/2), bk = (y, z) => [q*back, y, z], y0 = a[1], y1 = b[1];
        const Q = (...v) => q > 0 ? m.quad(v[0],v[1],v[2],v[3],g) : m.quad(v[3],v[2],v[1],v[0],g);
        Q(a,d,c,b); Q(d,bk(y0,w/2),bk(y1,w/2),c); Q(b,bk(y1,-w/2),bk(y0,-w/2),a); Q(bk(y0,w/2),bk(y0,-w/2),bk(y1,-w/2),bk(y1,w/2));
        m.line(a,b,1); m.line(d,c,1);
      }
      const xi = Math.abs(P(n,0)[0]);
      const strips = q > 0 ? ['#35a936','#f0f1ea','#e7372e'] : ['#a6adb0','#a6adb0','#a6adb0'], W = (back - xi)/3;
      strips.forEach((c, i) => m.box([q*(xi+W*(i+.5)),h/2+.012,0],[W,.024,w],c,{major:0}));
      m.box([q*(xi+back)/2,-h/2-.012,0],[back-xi,.024,w],'#7e868a',{major:1});
      [-.3,.3].forEach(y => [-.18,.18].forEach(z => m.cyl([q*(back+.02),y,z],.045,.05,'x','#4f575b',{seg:14})));
    });
    const b = add(() => I()); b.cyl([0,1.45,0],.1,.4,'y','#7e868a',{r2:.16,major:1});
    const par = add(t => chain(T(0,1.27,0), S(1, Math.max(.0001, .35 + .65*(1-inf(t))), 1))); par.cyl([0,-.55,0],.06,1.1,'y','#1f4a8f');
    return { nodes: N, range: [-2.1,2.1], center: [0,.12,0], fit: 1.75, yaw: .72, pitch: .42, floor: -1.25 };
  }
  const MODELS = { diblow, serilin, oblipack, logo };

  /* ---------- shaders ---------- */
  const VS = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;
uniform mat4 uM,uVP,uL;out vec3 w;out vec3 N;out vec4 k;out vec4 sh;
void main(){vec4 q=uM*vec4(p,1.);w=q.xyz;N=mat3(uM)*n;k=c;sh=uL*q;gl_Position=uVP*q;}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 w;in vec3 N;in vec4 k;in vec4 sh;uniform vec3 uEye,uGlow;uniform float uSolid,uFloor;uniform sampler2DShadow uS;out vec4 o;
void main(){float e=uSolid-w.x-sin(w.y*9.)*.02;if(e<0.)discard;
vec3 n=normalize(N),v=normalize(uEye-w);if(dot(n,v)<0.)n=-n;vec3 l=normalize(vec3(-.45,.95,.75)),h=normalize(l+v),r=reflect(-v,n);
vec3 s=sh.xyz*.5+.5;float q=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)q+=texture(uS,vec3(s.xy+vec2(i,j)/1500.,s.z-.0022));q/=9.;
float d=max(dot(n,l),0.)*q,a=mix(.62,1.,smoothstep(uFloor,uFloor+1.1,w.y));
vec3 sky=mix(vec3(.20,.22,.26),vec3(.78,.86,.98),n.y*.5+.5);
float soft=smoothstep(.15,.45,r.y)*smoothstep(.95,.6,r.y)*smoothstep(-.6,.5,r.x*-1.+r.z*.4);
vec3 c=k.rgb*(sky*.42*a+vec3(1.,.97,.92)*d*1.12)+vec3(1.)*pow(max(dot(n,h),0.),48.)*.35*q+soft*.085+pow(1.-max(dot(n,v),0.),4.)*.14*sky+k.rgb*k.a*1.6;
c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
c=mix(c,uGlow,smoothstep(.09,0.,e)*.9);o=vec4(c,1.);}`;
  const LVS = `#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 d;layout(location=2) in vec2 a;
uniform mat4 uM,uVP;uniform float uSk,uTick,uSeed;out float x;out float mj;
float h(float n){return fract(sin(n*127.1)*43758.5)-.5;}
void main(){vec3 q=(uM*vec4(p,1.)).xyz;vec3 D=mat3(uM)*d;float s=a.x+uTick*7.3+uSeed*31.;
q+=uSk*(normalize(D+1e-6)*(.05+.16*(h(s)+.5))+vec3(h(s+1.),h(s+2.),h(s+3.))*.05);
x=q.x;mj=a.y;gl_Position=uVP*vec4(q,1.);gl_Position.z-=.0006*gl_Position.w;}`;
  const LFS = `#version 300 es
precision highp float;in float x;in float mj;uniform float uSolid,uWire,uSk,uA;uniform vec3 uC,uE;out vec4 o;
void main(){float al;vec3 c=uC;if(uSk>.5){if(mj<.5||x<uWire)discard;al=uA;}else{if(x>uWire)discard;bool so=x<uSolid;al=(so?.28:mix(.42,.95,mj));if(so)c=uE;al*=mix(1.,1.,uA);
if(!so)al=mix(al,1.,smoothstep(.25,0.,uWire-x));}o=vec4(c*al,al);}`;
  const GVS = `#version 300 es
layout(location=0) in vec3 p;uniform mat4 uVP,uL;uniform vec4 uG;out vec4 sh;out vec2 g;
void main(){vec4 q=vec4(p.x*uG.w+uG.x,uG.y,p.z*uG.w+uG.z,1.);g=p.xz;sh=uL*q;gl_Position=uVP*q;}`;
  const GFS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec4 sh;in vec2 g;uniform sampler2DShadow uS;uniform float uGrid,uR,uSh;uniform vec3 uC;out vec4 o;
void main(){vec3 s=sh.xyz*.5+.5;float q=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)q+=texture(uS,vec3(s.xy+vec2(i,j)/620.,s.z-.002));q=1.-q/25.;
float f=smoothstep(1.,.25,length(g));vec2 u=g*uR*2.;vec2 e=abs(fract(u-.5)-.5)/fwidth(u);float gr=(1.-min(min(e.x,e.y),1.))*uGrid*f*.32;
float a=q*uSh*f;o=vec4(uC*gr,max(a,gr));}`;
  const SFS = `#version 300 es
precision highp float;in vec3 w;in vec3 N;in vec4 k;in vec4 sh;uniform float uSolid;void main(){if(w.x>uSolid)discard;}`;

  function mount(canvas, opt) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) { canvas.style.display = 'none'; return { setPhase(){}, setModel(){}, setExplode(){}, destroy(){} }; }
    const prog = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); } return { p, u }; };
    const pS = prog(VS, FS), pL = prog(LVS, LFS), pG = prog(GVS, GFS), pD = prog(VS, SFS), SZ = 2048;
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SZ, SZ);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]].forEach(a => gl.texParameteri(gl.TEXTURE_2D, ...a));
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const vao = (data, sizes) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); const st = sizes.reduce((x, y) => x + y, 0); let o = 0; sizes.forEach((s, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, s, gl.FLOAT, false, st * 4, o * 4); o += s; }); gl.bindVertexArray(null); return { a, b, n: data.length / st }; };
    const floor = vao([-1,0,-1, -1,0,1, 1,0,1, -1,0,-1, 1,0,1, 1,0,-1], [3]);
    let mdl = null;
    const free = () => mdl && mdl.nodes.forEach(n => [n.tv, n.lv].forEach(v => { gl.deleteVertexArray(v.a); gl.deleteBuffer(v.b); }));
    const load = (name, o) => { free(); mdl = MODELS[name](o); mdl.nodes.forEach(n => { n.tv = vao(n.v, [3,3,4]); n.lv = vao(n.l, [3,3,2]); n.v = n.l = null; }); };
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let still = mq.matches, phase = still ? 2 : (opt.phase ?? 2), target = opt.target ?? phase, speed = opt.speed || .75, clock = opt.clock ?? 2, ex = 0, exT = 0, yaw = 0, pitch = 0, vy = 0, drag = null, queue = null, raf = 0, last = 0, seen = true, dead = false, age = 0, cy = 0, cp = 0, cz = 1, fix = null;
    const wireC = raw(opt.wire || '#1a3c72'), skC = raw(opt.sketch || '#1c2733'), edge = raw(opt.edge || '#0b0e14'), glow = raw(opt.glow || '#0092e0');
    load(opt.model, opt.modelOpt); if (still) target = phase;

    function size() { const r = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * r), h = Math.round(canvas.clientHeight * r); if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; } }
    function draw() {
      size(); const W = canvas.width, H = canvas.height; if (!W || !H) return;
      const asp = W / H, tall = asp < (opt.tallAt || 1), [a, b] = mdl.range, pad = .35, ph = phase;
      const sol = a - pad + (b - a + 2*pad) * ss(1, 2, ph), wi = a - pad + (b - a + 2*pad) * ss(.25, 1, ph), solid = ph >= 1.999 ? 1e3 : ph <= 1 ? -1e3 : sol, wire = ph >= .999 ? 1e3 : ph <= .25 ? -1e3 : wi;
      const fov = .5, fl = mdl.floor || 0, sx = tall ? 0 : (opt.shiftX || 0), sy = tall ? (opt.shiftYTall ?? 0) : (opt.shiftY || 0);
      const room = tall ? asp * (opt.zoomTall || 1.05) : Math.min(1, asp * (1 - Math.abs(sx)) * 1.02) * (opt.zoom || 1);
      const R = mdl.fit * (1 + ex * .22), dist = R / Math.tan(fov / 2) / (room * cz) + R * .35;
      const rect = canvas.getBoundingClientRect(), scr = still || opt.noScroll ? 0 : cl((rect.top + rect.height / 2) / (window.innerHeight || 900) - .5, -1, 1);
      const Y = mdl.yaw + yaw + cy + (still ? 0 : Math.sin(age * .22) * .1) + scr * -.25, X = cl(mdl.pitch + pitch + cp, .02, 1.2), c = [mdl.center[0], mdl.center[1] + ex * .25, mdl.center[2]];
      const eye = [c[0] + dist*Math.sin(Y)*Math.cos(X), c[1] + dist*Math.sin(X), c[2] + dist*Math.cos(Y)*Math.cos(X)];
      const P = persp(fov, asp, dist * .2, dist * 3 + 20); P[8] = -sx; P[9] = -sy; const VP = mul(P, look(eye, c, [0,1,0]));
      const ld = norm([-.45,.95,.75]), ls = mdl.fit * 1.7, LM = mul(ortho(ls, .1, ls * 5), look([c[0]+ld[0]*ls*2.4, c[1]+ld[1]*ls*2.4, c[2]+ld[2]*ls*2.4], c, [0,1,0]));
      const ms = mdl.nodes.map(n => { const m = n.fn(clock); return ex ? mul(T(n.ex[0]*ex, n.ex[1]*ex, n.ex[2]*ex), m) : m; });
      const U = (g, o) => { gl.useProgram(g.p); for (const k in o) { const v = o[k], l = g.u[k]; if (l == null) continue; if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 4) gl.uniform4fv(l, v); else gl.uniform3fv(l, v); } };
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindTexture(gl.TEXTURE_2D, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, SZ, SZ); gl.clear(gl.DEPTH_BUFFER_BIT);
      if (ph > 1) { U(pD, { uVP: LM, uL: LM, uSolid: solid }); mdl.nodes.forEach((n, i) => { gl.uniformMatrix4fv(pD.u.uM, false, ms[i]); gl.bindVertexArray(n.tv.a); gl.drawArrays(gl.TRIANGLES, 0, n.tv.n); }); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bindTexture(gl.TEXTURE_2D, tex);
      const mixC = opt.sketch ? skC.map((q, i) => q + (wireC[i] - q) * ss(.3, .55, ph)) : wireC;
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      U(pG, { uVP: VP, uL: LM, uG: [c[0], fl - .005, c[2], mdl.fit * 2.4], uR: mdl.fit * 2.4, uGrid: ss(.4, .9, ph) * (1 - .72 * ss(1.3, 2, ph)), uSh: opt.shadow ?? .45, uC: wireC }); gl.bindVertexArray(floor.a); gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.depthMask(true); gl.disable(gl.BLEND);
      if (ph > 1) { U(pS, { uVP: VP, uL: LM, uSolid: solid, uEye: eye, uGlow: glow, uFloor: fl }); mdl.nodes.forEach((n, i) => { gl.uniformMatrix4fv(pS.u.uM, false, ms[i]); gl.bindVertexArray(n.tv.a); gl.drawArrays(gl.TRIANGLES, 0, n.tv.n); }); }
      gl.enable(gl.BLEND); gl.depthMask(false);
      const lines = o => { U(pL, { uVP: VP, uSolid: solid, uWire: wire, uC: mixC, uE: edge, uA: 1, uSk: 0, uSeed: 0, uTick: still ? 1 : Math.floor(age * 5), ...o }); mdl.nodes.forEach((n, i) => { if (Math.abs(ms[i][0]) + Math.abs(ms[i][1]) + Math.abs(ms[i][2]) < .01) return; gl.uniformMatrix4fv(pL.u.uM, false, ms[i]); gl.bindVertexArray(n.lv.a); gl.drawArrays(gl.LINES, 0, n.lv.n); }); };
      if (ph > .25) lines({});
      if (ph < 1) [0, 1, 2].forEach(k => lines({ uSk: 1, uSeed: k, uA: [.75, .5, .35][k] }));
      gl.depthMask(true); gl.bindVertexArray(null);
      if (opt.anchors && mdl.anchors) for (const k in opt.anchors) { const el = opt.anchors[k], q = mdl.anchors[k]; if (!el || !q) continue; const w4 = VP[3]*q[0]+VP[7]*q[1]+VP[11]*q[2]+VP[15], x = (VP[0]*q[0]+VP[4]*q[1]+VP[8]*q[2]+VP[12])/w4, y = (VP[1]*q[0]+VP[5]*q[1]+VP[9]*q[2]+VP[13])/w4; el.style.left = ((x*.5+.5)*100).toFixed(2) + '%'; el.style.top = ((.5-y*.5)*100).toFixed(2) + '%'; el.style.opacity = ph > 1.9 && ex < .05 ? 1 : 0; }
    }
    function frame(now) {
      raf = 0; if (dead) return; const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; age += dt;
      const d = target - phase; phase = Math.abs(d) < .002 ? target : phase + Math.sign(d) * Math.min(Math.abs(d), dt * speed * (queue ? 3.2 : 1));
      if (queue && phase === target) { load(...queue); queue = null; phase = .3; target = 2; opt.onSwap && opt.onSwap(); }
      if (fix === null) clock += dt * ss(1, 2, phase); else clock = fix; ex += (exT - ex) * Math.min(1, dt * 5);
      if (!drag) { yaw += vy; vy *= .93; }
      draw(); opt.onPhase && opt.onPhase(phase); kick();
    }
    function kick() { if (!raf && !dead && seen && !still) raf = requestAnimationFrame(frame); }
    const dn = e => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; };
    const mv = e => { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; drag = [e.clientX, e.clientY]; yaw -= dx * .006; vy = -dx * .002; pitch = cl(pitch + dy * .004, -.25, .7); if (still) draw(); };
    const up = () => { drag = null; canvas.style.cursor = 'grab'; };
    canvas.style.cursor = 'grab'; canvas.style.touchAction = 'pan-y';
    canvas.addEventListener('pointerdown', dn); canvas.addEventListener('pointermove', mv); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    const io = new IntersectionObserver(es => { seen = es[es.length-1].isIntersecting; last = 0; kick(); }, { rootMargin: '80px' }); io.observe(canvas);
    const ro = new ResizeObserver(() => draw()); ro.observe(canvas);
    const onMq = () => { still = mq.matches; if (still) { phase = target; draw(); } else { last = 0; kick(); } }; mq.addEventListener('change', onMq);
    draw(); kick();
    return {
      setPhase(p) { target = p; if (still) { phase = p; draw(); opt.onPhase && opt.onPhase(p); } kick(); },
      setModel(n, o) { if (still) { load(n, o); draw(); opt.onSwap && opt.onSwap(); return; } queue = [n, o]; target = .3; kick(); },
      scrub(p) { if (queue) return; phase = target = p; kick(); },
      cam(y, p, z) { cy = y; cp = p; cz = z; },
      clock(v) { fix = v; },
      explodeNow(v) { ex = exT = v; kick(); },
      setExplode(v) { exT = v; if (still) { ex = v; draw(); } kick(); },
      destroy() { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mq.removeEventListener('change', onMq); free(); const e = gl.getExtension('WEBGL_lose_context'); e && e.loseContext(); }
    };
  }
  /* Scroll-linked motion. Native scrolling is never hijacked: pinned sections use
     position: sticky and progress values are damped. Off (static layout, finished
     states) on the canvas, where nothing scrolls, and with Reduce Motion. */
  function scrolly(root, onFrame, onLive) {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)'), mem = new Map(), rv = [...root.querySelectorAll('[data-rv]')];
    let live = null, raf = 0, last = 0, k = 1, dead = false;
    const damp = (key, v) => { const o = mem.get(key), n = o === undefined || Math.abs(v - o) < .0004 ? v : o + (v - o) * k; mem.set(key, n); return n; };
    const pin = el => { const b = el.getBoundingClientRect(); return damp(el, cl(-b.top / Math.max(1, b.height - window.innerHeight))); };
    const enter = el => { const b = el.getBoundingClientRect(); return cl((window.innerHeight - b.top) / window.innerHeight); };
    const tick = now => {
      raf = 0; if (dead || !live) return; const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; k = 1 - Math.exp(-dt * 10);
      rv.forEach(el => { const y = el._y || 0, t = el.getBoundingClientRect().top - y, e = damp(el, cl((window.innerHeight * .98 - t) / (window.innerHeight * .3))), q = 1 - Math.pow(1 - e, 3); el._y = (1 - q) * 64; el.style.transform = q > .999 ? 'none' : 'translateY(' + el._y.toFixed(1) + 'px)'; el.style.opacity = q.toFixed(3); });
      onFrame({ pin, enter, damp, dt }); raf = requestAnimationFrame(tick);
    };
    const check = () => {
      const l = !mq.matches && window.innerHeight < 1700; root.style.setProperty('--sh', window.innerHeight + 'px');
      if (l === live) return; live = l; root.classList.toggle('live', l); mem.clear(); last = 0;
      if (!l) rv.forEach(el => { el._y = 0; el.style.transform = 'none'; el.style.opacity = 1; });
      onLive(l); if (l && !raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('resize', check); mq.addEventListener('change', check); check();
    return {
      get live() { return live; },
      jump(el, f) {
        const b = el.getBoundingClientRect(), d = b.top + f * Math.max(0, b.height - window.innerHeight);
        let p = el.parentElement; while (p && !(p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement;
        (p && p !== document.body && p !== document.documentElement ? p : window).scrollBy({ top: d, behavior: 'smooth' });
      },
      destroy() { dead = true; cancelAnimationFrame(raf); window.removeEventListener('resize', check); mq.removeEventListener('change', check); }
    };
  }
  window.BFG3D = { mount, scrolly, ss, cl };
})();
