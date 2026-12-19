/* A small canvas graphing engine: grid, axes, π-ticks, zoom and pan,
   and correct handling of discontinuities (no lines drawn across asymptotes). */
(function () {
  'use strict';
  const TL = window.TL;
  const live = new Set();
  TL.redrawAll = () => live.forEach((p) => p.draw());

  function niceStep(range, target) {
    const raw = range / target;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }

  class Plot {
    constructor(box, opts) {
      this.box = box;
      this.opts = Object.assign({ xmin: -7, xmax: 7, ymin: -4, ymax: 4, xTicks: 'num', grid: true, pan: true, xLabel: 'x', yLabel: 'y', equal: false }, opts || {});
      this.home = { xmin: this.opts.xmin, xmax: this.opts.xmax, ymin: this.opts.ymin, ymax: this.opts.ymax };
      Object.assign(this, this.home);
      this.series = [];
      this.points = [];
      this.vlines = [];
      this.hlines = [];
      this.extra = null; // function(ctx, plot) for custom drawing
      this.canvas = document.createElement('canvas');
      this.canvas.setAttribute('role', 'img');
      this.canvas.setAttribute('aria-label', opts && opts.label ? opts.label : 'Graph');
      box.appendChild(this.canvas);
      this.ctx = this.canvas.getContext('2d');
      this.hover = null;
      this._bind();
      this.ro = new ResizeObserver(() => this.draw());
      this.ro.observe(box);
      live.add(this);
    }
    destroy() { this.ro.disconnect(); live.delete(this); }
    get W() { return this.box.clientWidth; }
    get H() { return this.box.clientHeight; }
    X(x) { return ((x - this.xmin) / (this.xmax - this.xmin)) * this.W; }
    Y(y) { return this.H - ((y - this.ymin) / (this.ymax - this.ymin)) * this.H; }
    ix(px) { return this.xmin + (px / this.W) * (this.xmax - this.xmin); }
    iy(py) { return this.ymin + ((this.H - py) / this.H) * (this.ymax - this.ymin); }
    setView(v, asHome) {
      Object.assign(this, v);
      if (asHome) this.home = { xmin: this.xmin, xmax: this.xmax, ymin: this.ymin, ymax: this.ymax };
      this.draw();
    }
    reset() { Object.assign(this, this.home); this.draw(); }
    zoom(f) {
      const cx = (this.xmin + this.xmax) / 2, cy = (this.ymin + this.ymax) / 2;
      const hw = ((this.xmax - this.xmin) / 2) * f, hh = ((this.ymax - this.ymin) / 2) * f;
      if (hw < 1e-3 || hw > 1e5) return;
      Object.assign(this, { xmin: cx - hw, xmax: cx + hw, ymin: cy - hh, ymax: cy + hh });
      this.draw();
    }
    _bind() {
      const c = this.canvas;
      let drag = null;
      c.style.touchAction = 'pan-y';
      c.addEventListener('pointerdown', (e) => {
        if (!this.opts.pan || e.pointerType === 'touch') return;
        drag = { x: e.clientX, y: e.clientY, v: { xmin: this.xmin, xmax: this.xmax, ymin: this.ymin, ymax: this.ymax } };
        c.setPointerCapture(e.pointerId);
        c.style.cursor = 'grabbing';
      });
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        this.hover = { px: e.clientX - r.left, py: e.clientY - r.top };
        if (drag) {
          const dx = ((e.clientX - drag.x) / this.W) * (drag.v.xmax - drag.v.xmin);
          const dy = ((e.clientY - drag.y) / this.H) * (drag.v.ymax - drag.v.ymin);
          Object.assign(this, { xmin: drag.v.xmin - dx, xmax: drag.v.xmax - dx, ymin: drag.v.ymin + dy, ymax: drag.v.ymax + dy });
        }
        this.draw();
      });
      const end = () => { drag = null; c.style.cursor = this.opts.pan ? 'grab' : 'crosshair'; };
      c.addEventListener('pointerup', end);
      c.addEventListener('pointercancel', end);
      c.addEventListener('pointerleave', () => { this.hover = null; if (!drag) this.draw(); });
      c.style.cursor = this.opts.pan ? 'grab' : 'crosshair';
    }
    ticks(min, max, kind, target) {
      const out = [];
      if (kind === 'pi') {
        const range = (max - min) / Math.PI;
        const choices = [1 / 12, 1 / 6, 1 / 4, 1 / 2, 1, 2, 4, 8, 16];
        let step = choices.find((s) => range / s <= target) || 32;
        step *= Math.PI;
        for (let k = Math.ceil(min / step); k * step <= max + 1e-9; k++) out.push({ v: k * step, t: TL.piText(k * step, 12) || TL.fmt(k * step, 2) });
        return out;
      }
      if (kind === 'deg') {
        const range = max - min;
        const choices = [5, 10, 15, 30, 45, 90, 180, 360, 720, 1440];
        const step = choices.find((s) => range / s <= target) || 2880;
        for (let k = Math.ceil(min / step); k * step <= max + 1e-9; k++) out.push({ v: k * step, t: TL.fmt(k * step, 0) + '°' });
        return out;
      }
      const step = niceStep(max - min, target);
      const dec = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
      for (let k = Math.ceil(min / step); k * step <= max + 1e-9; k++) out.push({ v: k * step, t: TL.fmt(k * step, dec) });
      return out;
    }
    draw() {
      const W = this.W, H = this.H;
      if (!W || !H) return;
      const dpr = window.devicePixelRatio || 1;
      if (this.canvas.width !== Math.round(W * dpr) || this.canvas.height !== Math.round(H * dpr)) {
        this.canvas.width = Math.round(W * dpr);
        this.canvas.height = Math.round(H * dpr);
      }
      if (this.opts.equal) {
        // Keep one unit the same length on both axes.
        const cy = (this.ymin + this.ymax) / 2, hh = ((this.xmax - this.xmin) * H) / W / 2;
        this.ymin = cy - hh; this.ymax = cy + hh;
      }
      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const col = { grid: TL.cssVar('--grid'), axis: TL.cssVar('--axis'), ink: TL.cssVar('--ink'), muted: TL.cssVar('--muted'), paper: TL.cssVar('--paper') };
      ctx.fillStyle = col.paper; ctx.fillRect(0, 0, W, H);
      const xt = this.ticks(this.xmin, this.xmax, this.opts.xTicks, Math.max(4, Math.floor(W / 80)));
      const yt = this.ticks(this.ymin, this.ymax, 'num', Math.max(4, Math.floor(H / 50)));
      if (this.opts.grid) {
        ctx.strokeStyle = col.grid; ctx.lineWidth = 1;
        ctx.beginPath();
        xt.forEach((t) => { const x = Math.round(this.X(t.v)) + 0.5; ctx.moveTo(x, 0); ctx.lineTo(x, H); });
        yt.forEach((t) => { const y = Math.round(this.Y(t.v)) + 0.5; ctx.moveTo(0, y); ctx.lineTo(W, y); });
        ctx.stroke();
      }
      // axes
      const ax = TL.clamp(this.X(0), 0, W), ay = TL.clamp(this.Y(0), 0, H);
      ctx.strokeStyle = col.axis; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(W, ay); ctx.moveTo(ax, 0); ctx.lineTo(ax, H); ctx.stroke();
      ctx.fillStyle = col.muted; ctx.font = '11.5px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      const ly = ay + 5 > H - 16 ? ay - 18 : ay + 5;
      xt.forEach((t) => { const px = this.X(t.v); if (Math.abs(t.v) > 1e-9 && px > 14 && px < W - 14) ctx.fillText(t.t, px, ly); });
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      const lx = ax - 6 < 28 ? ax + 30 : ax - 6;
      yt.forEach((t) => { const py = this.Y(t.v); if (Math.abs(t.v) > 1e-9 && py > 10 && py < H - 10) ctx.fillText(t.t, lx, py); });
      ctx.font = 'italic 13px "Source Serif 4", Georgia, serif'; ctx.fillStyle = col.ink;
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(this.opts.xLabel, W - 6, ay - 4);
      ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(this.opts.yLabel, ax + 6, 4);

      this.hlines.forEach((l) => this._line(l, true));
      this.vlines.forEach((l) => this._line(l, false));
      this.series.forEach((s) => { if (s.visible !== false) this._series(s); });
      if (this.extra) this.extra(ctx, this);
      this.points.forEach((p) => {
        if (p.x < this.xmin || p.x > this.xmax || p.y < this.ymin || p.y > this.ymax) return;
        ctx.beginPath(); ctx.arc(this.X(p.x), this.Y(p.y), p.r || 4.5, 0, 2 * Math.PI);
        if (p.open) { ctx.fillStyle = col.paper; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = p.color; ctx.stroke(); }
        else { ctx.fillStyle = p.color; ctx.fill(); }
        if (p.label) {
          ctx.font = '12px Inter, system-ui, sans-serif'; ctx.fillStyle = col.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
          ctx.fillText(p.label, this.X(p.x) + 7, this.Y(p.y) - 4);
        }
      });
      if (this.hover && this.opts.showCursor !== false) {
        const x = this.ix(this.hover.px), y = this.iy(this.hover.py);
        const xs = this.opts.xTicks === 'deg' ? TL.fmt(x, 1) + '°' : TL.fmt(x, 3);
        const txt = `(${xs}, ${TL.fmt(y, 3)})`;
        ctx.font = '12px "JetBrains Mono", monospace';
        const w = ctx.measureText(txt).width + 12;
        ctx.fillStyle = col.paper; ctx.globalAlpha = 0.9; ctx.fillRect(8, H - 28, w, 20); ctx.globalAlpha = 1;
        ctx.fillStyle = col.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 14, H - 18);
      }
    }
    _line(l, horiz) {
      const ctx = this.ctx;
      ctx.save();
      ctx.strokeStyle = l.color || TL.cssVar('--axis'); ctx.lineWidth = l.width || 1.2;
      ctx.setLineDash(l.dash || [5, 5]);
      ctx.beginPath();
      if (horiz) { const y = this.Y(l.v); ctx.moveTo(0, y); ctx.lineTo(this.W, y); }
      else { const x = this.X(l.v); ctx.moveTo(x, 0); ctx.lineTo(x, this.H); }
      ctx.stroke();
      if (l.label) {
        ctx.setLineDash([]); ctx.font = '11.5px Inter, sans-serif'; ctx.fillStyle = l.color || TL.cssVar('--muted');
        if (horiz) { ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(l.label, 8, this.Y(l.v) - 3); }
        else { ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(l.label, this.X(l.v) + 4, 22); }
      }
      ctx.restore();
    }
    _series(s) {
      const ctx = this.ctx, W = this.W;
      let a = this.xmin, b = this.xmax;
      if (s.domain) { a = Math.max(a, s.domain[0]); b = Math.min(b, s.domain[1]); }
      if (a >= b) return;
      // Split the interval at known discontinuities so no line crosses an asymptote.
      const cuts = (s.asymptotes ? s.asymptotes(a, b) : []).filter((x) => x > a && x < b).sort((p, q) => p - q);
      if (s.showAsymptotes !== false) cuts.forEach((x) => this._line({ v: x, color: s.color, dash: [4, 5], width: 1 }, false));
      const bounds = [a, ...cuts, b];
      const span = this.ymax - this.ymin, lo = this.ymin - 4 * span, hi = this.ymax + 4 * span;
      ctx.save();
      ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.setLineDash(s.dash || []);
      ctx.globalAlpha = s.alpha || 1;
      ctx.beginPath();
      const n = Math.max(200, Math.ceil(W * 1.5));
      for (let k = 0; k < bounds.length - 1; k++) {
        const x0 = bounds[k], x1 = bounds[k + 1];
        const isCut0 = k > 0, isCut1 = k < bounds.length - 2;
        const e0 = isCut0 ? (x1 - x0) * 1e-6 : 0, e1 = isCut1 ? (x1 - x0) * 1e-6 : 0;
        const m = Math.max(8, Math.ceil((n * (x1 - x0)) / (this.xmax - this.xmin)));
        let pen = false, prevY = null;
        for (let i = 0; i <= m; i++) {
          const x = x0 + e0 + ((x1 - e1 - x0 - e0) * i) / m;
          let y = s.fn(x);
          if (!isFinite(y)) { pen = false; prevY = null; continue; }
          // Fallback jump detector for discontinuities that were not declared.
          if (prevY !== null && Math.abs(y - prevY) > span * 6) pen = false;
          y = TL.clamp(y, lo, hi);
          const px = this.X(x), py = this.Y(y);
          if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          pen = true; prevY = y;
        }
      }
      ctx.stroke();
      ctx.restore();
    }
  }
  TL.Plot = Plot;

  // Toolbar with zoom in/out/reset for a plot.
  TL.plotTools = function (plot) {
    const t = TL.h(`<div class="canvas-tools">
      <button class="icon-btn" data-z="in" aria-label="Zoom in" data-tip="Zoom in" data-tip-pos="left">${TL.icon('zoomin')}</button>
      <button class="icon-btn" data-z="out" aria-label="Zoom out" data-tip="Zoom out" data-tip-pos="left">${TL.icon('zoomout')}</button>
      <button class="icon-btn" data-z="reset" aria-label="Reset view" data-tip="Reset view" data-tip-pos="left">${TL.icon('fit')}</button>
    </div>`);
    t.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.z === 'in') plot.zoom(0.7);
      else if (b.dataset.z === 'out') plot.zoom(1 / 0.7);
      else plot.reset();
    });
    plot.box.appendChild(t);
    return t;
  };
})();
