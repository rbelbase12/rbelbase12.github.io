/* Laboratory 3: Trigonometric Functions and Graphs */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs.graphs;
  const PI = Math.PI;

  lab.theory = () => TL.md(`
    <h3>From the unit circle to graphs</h3>
    <p>As the angle $x$ increases, the point $(\\cos x, \\sin x)$ travels around the unit circle. Plotting its height against $x$ gives $y = \\sin x$; plotting its horizontal position gives $y = \\cos x$. Both repeat every $2\\pi$, and both stay between $-1$ and $1$.</p>
    <div class="table-wrap"><table class="data"><thead><tr><th>Function</th><th>Domain</th><th>Range</th><th>Period</th><th>Zeros</th><th>Symmetry</th></tr></thead><tbody>
      <tr><td>$\\sin x$</td><td>$\\mathbb{R}$</td><td>$[-1, 1]$</td><td>$2\\pi$</td><td>$k\\pi$</td><td>odd</td></tr>
      <tr><td>$\\cos x$</td><td>$\\mathbb{R}$</td><td>$[-1, 1]$</td><td>$2\\pi$</td><td>$\\tfrac{\\pi}{2} + k\\pi$</td><td>even</td></tr>
      <tr><td>$\\tan x$</td><td>$x \\ne \\tfrac{\\pi}{2} + k\\pi$</td><td>$\\mathbb{R}$</td><td>$\\pi$</td><td>$k\\pi$</td><td>odd</td></tr></tbody></table></div>

    <h3>The general sinusoid</h3>
    $$y = A\\sin(Bx + C) + D \\qquad\\text{and}\\qquad y = A\\cos(Bx + C) + D \\qquad (B > 0)$$
    <ul>
      <li><strong>Amplitude</strong> $|A|$: half the distance from maximum to minimum. If $A < 0$ the graph is also reflected in its midline.</li>
      <li><strong>Period</strong> $\\dfrac{2\\pi}{B}$: larger $B$ means faster oscillation. The <em>frequency</em> is $\\dfrac{B}{2\\pi}$ cycles per unit.</li>
      <li><strong>Phase shift</strong> $-\\dfrac{C}{B}$: write $Bx + C = B\\left(x + \\tfrac{C}{B}\\right)$. A positive result shifts right, a negative one left. Note that the shift is <em>not</em> $C$ unless $B = 1$.</li>
      <li><strong>Vertical shift</strong> $D$: the midline is $y = D$; the range is $[D - |A|,\\ D + |A|]$.</li>
    </ul>
    <p>A cycle of $A\\sin(Bx + C) + D$ starts where $Bx + C = 0$. Dividing that cycle into quarters gives five <strong>key points</strong>: midline, maximum, midline, minimum, midline (for $A > 0$). Sketching through them gives an accurate graph.</p>

    <h3>Tangent and its asymptotes</h3>
    <p>$\\tan x = \\dfrac{\\sin x}{\\cos x}$ is undefined where $\\cos x = 0$. Near these points the denominator approaches 0 while the numerator approaches $\\pm 1$, so $|\\tan x| \\to \\infty$: the lines $x = \\tfrac{\\pi}{2} + k\\pi$ are <strong>vertical asymptotes</strong>. For $y = A\\tan(Bx + C) + D$:</p>
    $$\\text{period} = \\frac{\\pi}{B}, \\qquad \\text{asymptotes where } Bx + C = \\frac{\\pi}{2} + k\\pi.$$
    <p>Tangent has no amplitude because it is unbounded. The factor $A$ is a vertical stretch: the points a quarter period either side of the centre are at heights $D \\pm A$.</p>
    <div class="callout warn"><strong>A common graphing error</strong><p>A naive plotter joins consecutive sample points, drawing near-vertical lines across each asymptote, as if the function jumped continuously from $+\\infty$ to $-\\infty$. This laboratory splits the curve at every asymptote, so no connecting line is drawn across a discontinuity.</p></div>

    <h3>Degrees or radians?</h3>
    <p>The same graph can be labelled in either unit. In calculus and physics the horizontal axis is almost always in radians (or time), because $\\frac{d}{dx}\\sin x = \\cos x$ only in radians. Switch units in the explorer to see that only the labels change.</p>
  `);

  const DEF = () => ({
    sin: { on: true, A: 1, B: 1, C: 0, D: 0 },
    cos: { on: false, A: 1, B: 1, C: 0, D: 0 },
    tan: { on: false, A: 1, B: 1, C: 0, D: 0 }
  });

  lab.explore = function (root, opts) {
    opts = opts || {};
    let F = DEF(), sel = 'sin', unit = 'rad', compare = false, grid = true;
    root.innerHTML = `
      <div class="split">
        <div>
          <div class="canvas-box wide" data-c></div>
          <div class="legend" data-legend></div>
          <p class="note">Drag the graph with a mouse to pan. Hover to read coordinates.</p>
        </div>
        <div class="stack">
          <div class="card flat">
            <div class="lbl" style="margin-bottom:4px">Show graphs</div>
            <div class="btn-row" style="gap:2px 16px">
              <label class="check"><input type="checkbox" data-on="sin" checked><i class="swatch" style="background:var(--c-sin)"></i> sine</label>
              <label class="check"><input type="checkbox" data-on="cos"><i class="swatch" style="background:var(--c-cos)"></i> cosine</label>
              <label class="check"><input type="checkbox" data-on="tan"><i class="swatch" style="background:var(--c-tan)"></i> tangent</label>
            </div>
            <div class="btn-row" style="justify-content:space-between;margin:10px 0 4px">
              <span class="lbl">Edit parameters of</span>${TL.seg('sel', [['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan']], 'sin')}
            </div>
            <div data-eq style="font-size:17px;margin:6px 0 4px;overflow-x:auto;overflow-y:hidden"></div>
            <div class="slider"><label for="gA" data-tip="Amplitude (vertical stretch)">A</label><input type="range" id="gA" min="-5" max="5" step="0.1"><output data-oA></output></div>
            <div class="slider"><label for="gB" data-tip="Frequency parameter">B</label><input type="range" id="gB" min="0.1" max="5" step="0.05"><output data-oB></output></div>
            <div class="slider"><label for="gC" data-tip="Phase parameter">C</label><input type="range" id="gC" min="${(-2 * PI).toFixed(5)}" max="${(2 * PI).toFixed(5)}" step="${(PI / 72).toFixed(6)}"><output data-oC></output></div>
            <div class="slider"><label for="gD" data-tip="Vertical shift">D</label><input type="range" id="gD" min="-5" max="5" step="0.1"><output data-oD></output></div>
            <div class="btn-row" style="margin-top:10px">
              ${TL.seg('unit', [['rad', 'Radians'], ['deg', 'Degrees']], 'rad')}
              <button class="btn ghost sm" data-parent data-tip="A = 1, B = 1, C = 0, D = 0">Parent function</button>
              <button class="btn ghost sm" data-reset>${TL.icon('reset')} Reset graph</button>
            </div>
            <div class="btn-row" style="margin-top:8px;gap:2px 16px">
              <label class="check" data-tip="Overlay the untransformed parent functions"><input type="checkbox" data-cmp> Comparison mode</label>
              <label class="check"><input type="checkbox" data-grid checked> Grid lines</label>
            </div>
          </div>
        </div>
      </div>
      <div class="card section" data-info></div>`;
    const $ = (s) => root.querySelector(s);
    const plot = new TL.Plot($('[data-c]'), { xmin: -2 * PI, xmax: 2 * PI, ymin: -4, ymax: 4, xTicks: 'pi', label: 'Graph of trigonometric functions' });
    TL.plotTools(plot);
    const segSel = TL.bindSeg(root, 'sel', (v) => { sel = v; syncSliders(); render(); });
    const segUnit = TL.bindSeg(root, 'unit', (v) => { setUnit(v); });
    const COL = { sin: '--c-sin', cos: '--c-cos', tan: '--c-tan' };

    const toX = (xr) => (unit === 'deg' ? TL.rad2deg(xr) : xr); // radians -> axis units
    const fromX = (xa) => (unit === 'deg' ? TL.deg2rad(xa) : xa);
    const angT = (r) => (unit === 'deg' ? TL.fmtTex(TL.rad2deg(r), 2) + '^\\circ' : TL.piTex(r, 72) || TL.fmtTex(r, 3));
    const angS = (r) => (unit === 'deg' ? TL.fmt(TL.rad2deg(r), 2) + '°' : TL.piText(r, 72) || TL.fmt(r, 3));
    const num = (v) => TL.fmtTex(v, 3);

    function setUnit(u) {
      unit = u;
      plot.opts.xTicks = u === 'deg' ? 'deg' : 'pi';
      const k = u === 'deg' ? 180 / PI : PI / 180;
      plot.setView({ xmin: plot.xmin * k, xmax: plot.xmax * k }, false);
      plot.home = Object.assign({}, plot.home, u === 'deg' ? { xmin: -360, xmax: 360 } : { xmin: -2 * PI, xmax: 2 * PI });
      syncSliders(); render();
    }
    function syncSliders() {
      const p = F[sel];
      ['A', 'B', 'C', 'D'].forEach((k) => ($('#g' + k).value = p[k]));
      $('[data-oA]').textContent = TL.fmt(p.A, 2);
      $('[data-oB]').textContent = TL.fmt(p.B, 2);
      $('[data-oC]').textContent = angS(p.C);
      $('[data-oD]').textContent = TL.fmt(p.D, 2);
    }
    ['A', 'B', 'C', 'D'].forEach((k) => $('#g' + k).addEventListener('input', (e) => {
      let v = +e.target.value;
      if (k === 'C') { const m = Math.round(v / (PI / 72)); v = (m * PI) / 72; }
      F[sel][k] = v;
      if (!F[sel].on) { F[sel].on = true; $(`[data-on="${sel}"]`).checked = true; }
      syncSliders(); render();
    }));
    root.querySelectorAll('[data-on]').forEach((c) => c.addEventListener('change', () => {
      F[c.dataset.on].on = c.checked;
      if (c.checked) { sel = c.dataset.on; segSel.set(sel); syncSliders(); }
      render();
    }));
    $('[data-cmp]').addEventListener('change', (e) => { compare = e.target.checked; render(); });
    $('[data-grid]').addEventListener('change', (e) => { grid = e.target.checked; plot.opts.grid = grid; plot.draw(); });
    $('[data-parent]').addEventListener('click', () => { Object.assign(F[sel], { A: 1, B: 1, C: 0, D: 0 }); syncSliders(); render(); });
    $('[data-reset]').addEventListener('click', () => {
      F = DEF(); sel = 'sin'; segSel.set('sin'); compare = false; $('[data-cmp]').checked = false;
      root.querySelectorAll('[data-on]').forEach((c) => (c.checked = F[c.dataset.on].on));
      if (unit !== 'rad') { segUnit.set('rad'); setUnit('rad'); }
      plot.reset(); syncSliders(); render();
    });

    const base = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
    function evalF(name, p, xr) { return p.A * base[name](p.B * xr + p.C) + p.D; }
    function tanAsym(p) {
      return (a, b) => {
        const ar = fromX(a), br = fromX(b), out = [];
        const k0 = Math.ceil((p.B * ar + p.C - PI / 2) / PI), k1 = Math.floor((p.B * br + p.C - PI / 2) / PI);
        for (let k = k0; k <= k1 && out.length < 400; k++) out.push(toX((PI / 2 + k * PI - p.C) / p.B));
        return out;
      };
    }
    function equation(name, p) {
      const A = Math.abs(p.A - 1) < 1e-9 ? '' : Math.abs(p.A + 1) < 1e-9 ? '-' : num(p.A);
      const B = Math.abs(p.B - 1) < 1e-9 ? '' : num(p.B);
      const C = Math.abs(p.C) < 1e-9 ? '' : (p.C > 0 ? ' + ' : ' - ') + angT(Math.abs(p.C));
      const D = Math.abs(p.D) < 1e-9 ? '' : (p.D > 0 ? ' + ' : ' - ') + num(Math.abs(p.D));
      return `y = ${A}\\${name}\\left(${B}x${C}\\right)${D}`;
    }

    function info(name, p) {
      const period = (name === 'tan' ? PI : 2 * PI) / p.B;
      const shift = -p.C / p.B;
      const rows = [];
      const sh = Math.abs(shift) < 1e-9 ? 'none' : `${angS(Math.abs(shift))} to the ${shift > 0 ? 'right' : 'left'}`;
      if (name === 'tan') {
        rows.push(['Amplitude', 'none (tangent is unbounded)']);
        rows.push(['Vertical stretch', `|A| = ${TL.fmt(Math.abs(p.A), 3)}${p.A < 0 ? ', reflected' : ''}`]);
      } else rows.push(['Amplitude', `|A| = ${TL.fmt(Math.abs(p.A), 3)}${p.A < 0 ? ' (reflected in the midline)' : ''}`]);
      rows.push(['Period', `${TL.tex(name === 'tan' ? `\\dfrac{\\pi}{${num(p.B)}}` : `\\dfrac{2\\pi}{${num(p.B)}}`)} = ${angS(period)}${unit === 'rad' ? ' ≈ ' + TL.fmt(period, 4) : ''}`]);
      rows.push(['Phase shift', `${TL.tex('-\\tfrac{C}{B}')} : ${sh}`]);
      rows.push(['Vertical shift', `D = ${TL.fmt(p.D, 3)} (midline y = ${TL.fmt(p.D, 3)})`]);
      if (name === 'tan') {
        rows.push(['Domain', `all x except the asymptotes ${TL.tex(`x = ${angT(shift + period / 2)} + k\\cdot ${angT(period)}`)}`]);
        rows.push(['Range', 'all real numbers']);
        rows.push(['Maximum / minimum', 'none']);
      } else {
        rows.push(['Domain', 'all real numbers']);
        rows.push(['Range', `[${TL.fmt(p.D - Math.abs(p.A), 3)}, ${TL.fmt(p.D + Math.abs(p.A), 3)}]`]);
        rows.push(['Maximum / minimum', `${TL.fmt(p.D + Math.abs(p.A), 3)} / ${TL.fmt(p.D - Math.abs(p.A), 3)}`]);
      }
      // key points of one cycle, starting at the phase shift
      const pts = [];
      if (name === 'tan') {
        [-0.25, 0, 0.25].forEach((q) => { const xr = shift + q * period; pts.push([xr, evalF(name, p, xr)]); });
      } else {
        for (let q = 0; q <= 4; q++) { const xr = shift + (q * period) / 4; pts.push([xr, evalF(name, p, xr)]); }
      }
      return { rows, pts, period, shift };
    }

    function render() {
      plot.series = [];
      plot.points = [];
      plot.hlines = [];
      const legend = [];
      ['sin', 'cos', 'tan'].forEach((name) => {
        const p = F[name];
        if (!p.on) return;
        const color = TL.cssVar(COL[name]);
        if (compare) {
          const parent = { A: 1, B: 1, C: 0, D: 0 };
          plot.series.push({ fn: (x) => evalF(name, parent, fromX(x)), color, width: 1.6, dash: [6, 6], alpha: 0.55, asymptotes: name === 'tan' ? tanAsym(parent) : null, showAsymptotes: false });
        }
        plot.series.push({ fn: (x) => evalF(name, p, fromX(x)), color, width: name === sel ? 3 : 2.2, asymptotes: name === 'tan' ? tanAsym(p) : null });
        legend.push(`<span><i class="swatch" style="background:${color}"></i>${TL.tex(equation(name, p))}</span>`);
      });
      if (compare) legend.push('<span class="muted">dashed: parent functions</span>');
      const sp = F[sel];
      const I = info(sel, sp);
      if (sp.on) {
        if (sel !== 'tan' && Math.abs(sp.D) > 1e-9) plot.hlines.push({ v: sp.D, color: TL.cssVar('--muted'), dash: [2, 5], label: 'midline' });
        I.pts.forEach(([xr, y]) => plot.points.push({ x: toX(xr), y, color: TL.cssVar(COL[sel]) }));
      }
      plot.draw();
      $('[data-legend]').innerHTML = legend.join('') || '<span class="muted">No graph selected. Tick a function above.</span>';
      $('[data-eq]').innerHTML = TL.tex(equation(sel, sp), false);
      $('[data-info]').innerHTML = `<h3>${TL.icon('info')} Properties of ${TL.tex(equation(sel, sp))}</h3>
        ${sp.on ? '' : '<p class="note">This function is hidden on the graph. Tick it to show it.</p>'}
        <div class="grid g2" style="gap:24px">
          <div class="table-wrap"><table class="data"><tbody>${I.rows.map(([k, v]) => `<tr><th style="width:40%">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
          <div><div class="lbl" style="margin-bottom:6px">Key points of one ${sel === 'tan' ? 'period (centre and quarter points)' : 'cycle (start at the phase shift)'}</div>
            <div class="table-wrap"><table class="data"><thead><tr><th>x</th><th>y</th><th></th></tr></thead><tbody>
            ${I.pts.map(([xr, y], k) => `<tr><td>${TL.tex(angT(xr))}</td><td>${TL.fmt(y, 3)}</td><td class="muted small">${sel === 'tan' ? ['quarter point', 'centre (zero of the base tangent)', 'quarter point'][k] : (() => {
              const lab2 = ['midline', 'max', 'midline', 'min', 'midline'][k];
              return sp.A < 0 ? lab2.replace('max', 'MIN').replace('min', 'max').replace('MIN', 'min') : lab2;
            })()}</td></tr>`).join('')}</tbody></table></div>
            ${sel === 'tan' ? `<p class="note" style="margin-top:8px">Asymptotes nearest the centre: ${TL.tex(`x = ${angT(I.shift - I.period / 2)}`)} and ${TL.tex(`x = ${angT(I.shift + I.period / 2)}`)}.</p>` : ''}
          </div>
        </div>`;
    }
    TL.onThemeHooks = TL.onThemeHooks || new Set();
    const themeHook = () => render();
    TL.onThemeHooks.add(themeHook);
    syncSliders();
    render();
    return {
      set(name, p, show) {
        sel = name; segSel.set(name);
        Object.assign(F[name], p);
        if (show) { Object.keys(F).forEach((k) => { F[k].on = show.includes(k); }); }
        else F[name].on = true;
        root.querySelectorAll('[data-on]').forEach((c) => (c.checked = F[c.dataset.on].on));
        syncSliders(); render();
      },
      compare(v) { compare = v; $('[data-cmp]').checked = v; render(); },
      destroy() { plot.destroy(); TL.onThemeHooks.delete(themeHook); }
    };
  };

  lab.experiments = [
    { id: 'gr1', title: 'Amplitude', steps: ['Show only sine and press “Parent function”.', 'Move the A slider to 3. Watch how high the graph reaches.'],
      question: 'What is the maximum value of y = 3 sin x?', type: 'num', answer: 3, setup: (a) => a.set('sin', { A: 3, B: 1, C: 0, D: 0 }, ['sin']),
      explain: 'The amplitude is $|A| = 3$, so the graph oscillates between $-3$ and $3$.' },
    { id: 'gr2', title: 'Period and the parameter B', steps: ['Set A = 1, C = 0, D = 0 for sine.', 'Increase B to 2 and count how many full cycles fit between 0 and 2π.'],
      question: 'What is the period of y = sin(2x)? (decimal or expression)', type: 'num', answer: PI, setup: (a) => a.set('sin', { A: 1, B: 2, C: 0, D: 0 }, ['sin']),
      explain: 'Period $= \\tfrac{2\\pi}{B} = \\tfrac{2\\pi}{2} = \\pi \\approx 3.1416$. Doubling B halves the period.' },
    { id: 'gr3', title: 'Phase shift is −C/B', steps: ['Set sine with B = 2 and C = π/2 (drag the C slider until it reads π/2).', 'Compare with the parent graph in comparison mode. Find where the new cycle starts.'],
      question: 'How far is y = sin(2x + π/2) shifted, and which way?', type: 'mcq', options: ['π/2 to the left', 'π/4 to the left', 'π/4 to the right', 'π/2 to the right'], answer: 1,
      setup: (a) => { a.set('sin', { A: 1, B: 2, C: PI / 2, D: 0 }, ['sin']); a.compare(true); },
      explain: '$2x + \\tfrac{\\pi}{2} = 2\\left(x + \\tfrac{\\pi}{4}\\right)$, so the shift is $-\\tfrac{C}{B} = -\\tfrac{\\pi}{4}$: $\\tfrac{\\pi}{4}$ to the left, not $\\tfrac{\\pi}{2}$.' },
    { id: 'gr4', title: 'Sine and cosine are shifts of each other', steps: ['Show sine and cosine together, both as parent functions.', 'Change C for sine until its graph lies exactly on top of cosine.'],
      question: 'Which smallest positive C makes sin(x + C) identical to cos x? (decimal or expression)', type: 'num', answer: PI / 2, setup: (a) => { a.set('cos', { A: 1, B: 1, C: 0, D: 0 }, ['sin', 'cos']); a.set('sin', { A: 1, B: 1, C: 0, D: 0 }, ['sin', 'cos']); },
      explain: '$\\sin\\left(x + \\tfrac{\\pi}{2}\\right) = \\cos x$: cosine is sine shifted $\\tfrac{\\pi}{2}$ to the left.' },
    { id: 'gr5', title: 'Tangent asymptotes', steps: ['Show only tangent with B = 2 (A = 1, C = 0, D = 0).', 'Read the dashed asymptote nearest the origin on the right.'],
      question: 'Where is the first asymptote of y = tan(2x) to the right of x = 0? (decimal or expression)', type: 'num', answer: PI / 4, setup: (a) => a.set('tan', { A: 1, B: 2, C: 0, D: 0 }, ['tan']),
      explain: 'Asymptotes occur where $2x = \\tfrac{\\pi}{2} + k\\pi$, i.e. $x = \\tfrac{\\pi}{4} + \\tfrac{k\\pi}{2}$. The first positive one is $\\tfrac{\\pi}{4} \\approx 0.785$.' }
  ];
})();
