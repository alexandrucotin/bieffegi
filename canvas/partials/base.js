class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: false, /*STATE*/ };
    this.models = [];
    this.rootRef = (el) => { this.root = el; };
    this.menuRef = (el) => { this.menuEl = el; };
    this.panelRef = (el) => { this.panelEl = el; };
    this.toggle = () => this.setOpen(!this.state.open);
    this.onKey = (e) => { if (e.key === 'Escape' && this.state.open) { this.setOpen(false); this.menuEl.focus(); } };
    this.onSize = () => { if (this.state.open && !this.menuEl.offsetWidth) this.setOpen(false); };
/*INIT*/
  }
  // The full-screen menu locks the page behind it: no scrolling, no focus outside menu and header.
  setOpen(open) {
    this.setState({ open });
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const wrap = this.panelEl.parentElement, head = this.menuEl.parentElement;
    [...this.root.children].forEach((el) => { if (el !== wrap && el !== head) el.inert = open; });
  }
  componentDidMount() { document.addEventListener('keydown', this.onKey); window.addEventListener('resize', this.onSize); this.start(0); }
  start(n) {
    if (this.gone) return;
    const B = window.BFG3D;
    if (!B || !this.root) { if (n < 60) setTimeout(() => this.start(n + 1), 100); return; }
    this.k = {}; this.root.querySelectorAll('[data-k]').forEach((e) => { this.k[e.dataset.k] = e; });
    this.pars = [...this.root.querySelectorAll('[data-par]')]; this.says = [...this.root.querySelectorAll('[data-say]')];
    this.counts = [...this.root.querySelectorAll('[data-count]')];
    if (this.setup) this.setup(B);
    this.sc = B.scrolly(this.root, (f) => { this.common(f); if (this.frame) this.frame(f); }, (live) => {
      if (!live) {
        this.pars.forEach((e) => { e.style.transform = 'scale(1.12)'; }); this.counts.forEach((e) => { e.textContent = e.dataset.count; });
        this.says.forEach((h) => [...h.children].forEach((s) => { s.style.opacity = 1; }));
      }
      if (this.onLive) this.onLive(live);
    });
  }
  mount(el, opt) { const m = window.BFG3D.mount(el, { noScroll: 1, ...opt }); this.models.push(m); return m; }
  // Motion shared by every page: photo parallax, headings that light up, figures that count.
  common({ enter, damp }) {
    const { ss, cl } = window.BFG3D, vh = window.innerHeight;
    this.pars.forEach((e) => { const b = e.parentElement.getBoundingClientRect(); e.style.transform = 'scale(1.16) translateY(' + (cl((b.top + b.height / 2 - vh / 2) / vh, -1, 1) * -6).toFixed(2) + '%)'; });
    this.says.forEach((h, i) => { const w = damp('say' + i, enter(h)), n = h.children.length; [...h.children].forEach((s, j) => { const a = .2 + j * .45 / n; s.style.opacity = (.22 + .78 * ss(a, a + .14, w)).toFixed(3); }); });
    this.counts.forEach((e, i) => { e.textContent = Math.round(e.dataset.count * ss(.12, .6, damp('cnt' + i, enter(e)))); });
  }
/*METHODS*/
  componentWillUnmount() {
    this.gone = true; document.removeEventListener('keydown', this.onKey); window.removeEventListener('resize', this.onSize); document.documentElement.style.overflow = '';
    cancelAnimationFrame(this.tw); if (this.sc) this.sc.destroy(); this.models.forEach((m) => m.destroy());
  }
  renderVals() {
    const open = this.state.open;
    return {
      rootRef: this.rootRef, menuRef: this.menuRef, panelRef: this.panelRef, toggle: this.toggle, open, openStr: open ? 'true' : 'false', menuLabel: open ? 'Chiudi' : 'Menu',
      ...this.vals()
    };
  }
  vals() {
/*VALS*/
    return {};
  }
}
