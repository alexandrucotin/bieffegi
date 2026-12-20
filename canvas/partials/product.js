  // One pinned scene: technical drawing, then the machine, then its exploded view.
  product() {
    this.cfg = { /*CONFIG*/ };
    this.a = {}; this.tags = this.cfg.anchors.map((name) => (el) => { this.a[name] = el; });
    this.stageRef = (el) => { this.el = el; };
    const view = (v, f) => () => {
      if (!this.s) return;
      if (this.sc.live) { this.sc.jump(this.k.pin, f); return; }
      this.setState({ v }); this.s.setExplode(v === 'ex' ? 1 : 0); this.s.setPhase(v === 'draw' ? 1 : 2);
    };
    this.vDraw = view('draw', 0); this.vBuild = view('build', .42); this.vEx = view('ex', .9);
  }
  setup() { this.s = this.mount(this.el, { phase: 2, wire: '#1a3c72', anchors: this.a, ...this.cfg.opt }); }
  onLive(live) { if (!live) { this.s.cam(0, 0, 1); this.s.setExplode(0); this.s.setPhase(2); this.setState({ v: 'build' }); } }
  frame({ pin }) {
    const { ss } = window.BFG3D, p = pin(this.k.pin), e = ss(.52, .86, p);
    this.s.scrub(1 + ss(.04, .36, p)); this.s.explodeNow(e); this.s.cam(-.45 + p * .75, e * .12, (this.state.n === 2 ? .84 : 1) * (1 - e * (this.cfg.back || 0)));
    const v = p < .2 ? 'draw' : p < .66 ? 'build' : 'ex'; if (v !== this.state.v) this.setState({ v });
  }
  productVals() {
    const v = this.state.v, bg = (b) => (b ? '#1a3c72' : '#ffffff'), fg = (b) => (b ? '#ffffff' : '#1a3c72');
    return {
      stageRef: this.stageRef, tag0: this.tags[0], tag1: this.tags[1], tag2: this.tags[2], vDraw: this.vDraw, vBuild: this.vBuild, vEx: this.vEx,
      isDraw: v === 'draw', isBuild: v === 'build', isEx: v === 'ex', bgDraw: bg(v === 'draw'), fgDraw: fg(v === 'draw'), bgBuild: bg(v === 'build'), fgBuild: fg(v === 'build'), bgEx: bg(v === 'ex'), fgEx: fg(v === 'ex')
    };
  }
