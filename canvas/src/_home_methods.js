  setM(m) {
    if (m === this.state.m) return;
    this.setState({ m });
    this.stage.setModel({ b: 'diblow', s: 'serilin', p: 'oblipack' }[m]);
    if (!this.sc || !this.sc.live) this.k.bar.style.transform = 'scaleY(' + { b: .333, s: .667, p: 1 }[m] + ')';
  }
  tween(to, from) {
    cancelAnimationFrame(this.tw);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this.paintHero(to); this.hero.setPhase(to); return; }
    let p = from ?? this.p ?? 2, last = 0, hold = from === undefined ? 0 : 1.2;
    const step = (t) => {
      const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (hold > 0) hold -= dt; else { const q = p; p += Math.sign(to - p) * Math.min(Math.abs(to - p), dt * .6); if (from !== undefined && q < 1 && p >= 1) { p = 1; hold = 1.2; } }
      this.paintHero(p); this.hero.scrub(p);
      if (p !== to || hold > 0) this.tw = requestAnimationFrame(step);
    };
    this.tw = requestAnimationFrame(step);
  }
  paintHero(p) {
    this.p = p;
    const { ss, cl } = window.BFG3D, mix = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t)), css = (c) => 'rgb(' + c.join(',') + ')';
    const a = ss(.38, .58, p), b = ss(1.15, 1.6, p), dark = p < .48;
    this.k.heroBox.style.background = css(mix(mix([238, 241, 242], [26, 60, 114], a), [12, 16, 23], b));
    this.k.heroBox.style.color = css(mix([12, 16, 23], [255, 255, 255], ss(.44, .52, p)));
    this.k.heroCta.style.background = dark ? '#1a3c72' : '#ffffff'; this.k.heroCta.style.color = dark ? '#ffffff' : '#1a3c72';
    this.words.forEach((w, i) => { const d = cl(1 - Math.abs(p - i) * 1.5); w.style.opacity = (.45 + .55 * d).toFixed(3); w.style.transform = 'translateX(' + (d * .1).toFixed(3) + 'em)'; });
    this.texts.forEach((t, i) => { const d = cl(1 - Math.abs(p - i) * 2.4); t.style.opacity = d.toFixed(3); t.style.transform = 'translateY(' + ((i - p) * 28).toFixed(1) + 'px)'; });
  }
