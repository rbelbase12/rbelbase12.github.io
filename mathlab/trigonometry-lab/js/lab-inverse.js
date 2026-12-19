/* Laboratory 4: Inverse Trigonometric Functions */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs.inverse;
  const PI = Math.PI;
  const INFO = {
    asin: { name: '\\arcsin', base: 'sin', baseTex: '\\sin', f: Math.asin, g: Math.sin, dom: [-1, 1], rng: '\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]', rngDeg: '[-90°, 90°]', restrict: [-PI / 2, PI / 2], col: '--c-4' },
    acos: { name: '\\arccos', base: 'cos', baseTex: '\\cos', f: Math.acos, g: Math.cos, dom: [-1, 1], rng: '[0, \\pi]', rngDeg: '[0°, 180°]', restrict: [0, PI], col: '--c-cos' },
    atan: { name: '\\arctan', base: 'tan', baseTex: '\\tan', f: Math.atan, g: Math.tan, dom: [-Infinity, Infinity], rng: '\\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)', rngDeg: '(−90°, 90°)', restrict: [-PI / 2 + 1e-6, PI / 2 - 1e-6], col: '--c-tan' }
  };

  lab.theory = () => TL.md(`
    <h3>Why sine needs a restricted domain</h3>
    <p>To undo a function, each output must come from exactly one input: the function must be <strong>one-to-one</strong>. Sine is not: $\\sin\\tfrac{\\pi}{6} = \\sin\\tfrac{5\\pi}{6} = \\tfrac12$, and infinitely many other angles give $\\tfrac12$ too (it fails the horizontal line test). We therefore restrict each function to an interval on which it is one-to-one and still takes every value in its range. The inverse returns the unique angle in that interval, the <strong>principal value</strong>.</p>
    <div class="table-wrap"><table class="data"><thead><tr><th>Inverse</th><th>Meaning</th><th>Domain</th><th>Principal range</th></tr></thead><tbody>
      <tr><td>$y = \\arcsin x$</td><td>$\\sin y = x$</td><td>$[-1, 1]$</td><td>$\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$</td></tr>
      <tr><td>$y = \\arccos x$</td><td>$\\cos y = x$</td><td>$[-1, 1]$</td><td>$[0, \\pi]$</td></tr>
      <tr><td>$y = \\arctan x$</td><td>$\\tan y = x$</td><td>$\\mathbb{R}$</td><td>$\\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$</td></tr></tbody></table></div>
    <p>The ranges are chosen so that each contains the acute angles and is a single unbroken interval: sine is increasing on $[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$, cosine is decreasing on $[0, \\pi]$, and tangent is increasing on $(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$.</p>

    <h3>Graphs: reflection in y = x</h3>
    <p>The graph of an inverse function is the reflection of the (restricted) original in the line $y = x$, because a point $(a, b)$ on one becomes $(b, a)$ on the other. The vertical asymptotes $x = \\pm\\tfrac{\\pi}{2}$ of tangent become the horizontal asymptotes $y = \\pm\\tfrac{\\pi}{2}$ of arctangent.</p>

    <h3>Cancellation, and where it fails</h3>
    $$\\sin(\\arcsin x) = x \\text{ for } -1 \\le x \\le 1, \\qquad \\arcsin(\\sin \\theta) = \\theta \\text{ only for } -\\tfrac{\\pi}{2} \\le \\theta \\le \\tfrac{\\pi}{2}.$$
    <p>For example $\\arcsin\\left(\\sin\\tfrac{5\\pi}{6}\\right) = \\arcsin\\tfrac12 = \\tfrac{\\pi}{6}$, not $\\tfrac{5\\pi}{6}$. Similar statements hold for arccos (on $[0, \\pi]$) and arctan (on $(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$).</p>
    <p>A useful identity: $\\arcsin x + \\arccos x = \\tfrac{\\pi}{2}$ for every $x \\in [-1, 1]$.</p>

    <h3>Inverse is not reciprocal</h3>
    <div class="callout warn"><strong>Notation warning</strong><p>$\\sin^{-1} x$ means $\\arcsin x$, the inverse <em>function</em>. It does <strong>not</strong> mean $\\dfrac{1}{\\sin x}$, which is the reciprocal $\\csc x = (\\sin x)^{-1}$. For example, $\\sin^{-1}(0.5) = \\tfrac{\\pi}{6} \\approx 0.524$ while $\\dfrac{1}{\\sin 0.5} \\approx 2.086$. Confusingly, $\\sin^2 x$ <em>does</em> mean $(\\sin x)^2$. The “arc” notation avoids the ambiguity.</p></div>

    <h3>Worked examples</h3>
    <p><strong>1.</strong> $\\arccos\\left(-\\tfrac{\\sqrt2}{2}\\right)$. We need $y \\in [0, \\pi]$ with $\\cos y = -\\tfrac{\\sqrt2}{2}$. The reference angle is $\\tfrac{\\pi}{4}$, and cosine is negative in Quadrant II, so $y = \\pi - \\tfrac{\\pi}{4} = \\tfrac{3\\pi}{4}$.</p>
    <p><strong>2.</strong> $\\arctan(-\\sqrt3)$. We need $y \\in (-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$ with $\\tan y = -\\sqrt3$: $y = -\\tfrac{\\pi}{3}$ (not $\\tfrac{2\\pi}{3}$, which lies outside the range).</p>
    <p><strong>3.</strong> $\\sin\\left(\\arccos\\tfrac{5}{13}\\right)$. Let $\\theta = \\arccos\\tfrac{5}{13} \\in [0, \\pi]$, so $\\sin\\theta \\ge 0$. Then $\\sin\\theta = \\sqrt{1 - \\tfrac{25}{169}} = \\tfrac{12}{13}$.</p>
  `);

  lab.explore = function (root, opts) {
    opts = opts || {};
    const st = { show: { asin: true, acos: false, atan: false }, orig: true, yx: true, fn: 'asin', x: '1/2' };
    root.innerHTML = `
      <div class="split">
        <div>
          <div class="canvas-box wide" data-c></div>
          <div class="legend" data-legend></div>
        </div>
        <div class="stack">
          <div class="card flat">
            <div class="lbl">Show graphs</div>
            <div class="btn-row" style="gap:2px 16px">
              <label class="check"><input type="checkbox" data-s="asin" checked><i class="swatch" style="background:var(--c-4)"></i> arcsin</label>
              <label class="check"><input type="checkbox" data-s="acos"><i class="swatch" style="background:var(--c-cos)"></i> arccos</label>
              <label class="check"><input type="checkbox" data-s="atan"><i class="swatch" style="background:var(--c-tan)"></i> arctan</label>
            </div>
            <div class="btn-row" style="gap:2px 16px">
              <label class="check" data-tip="Original function on its restricted domain"><input type="checkbox" data-orig checked> Restricted original</label>
              <label class="check"><input type="checkbox" data-yx checked> Line y = x</label>
            </div>
          </div>
          <div class="card flat">
            <h3 style="margin-bottom:10px">${TL.icon('target')} Inverse calculator</h3>
            <form class="grid g2" style="gap:10px" data-form autocomplete="off">
              <label class="field"><span>Function</span><select data-fn><option value="asin">arcsin x</option><option value="acos">arccos x</option><option value="atan">arctan x</option></select></label>
              <label class="field"><span>Input x</span><input type="text" data-x value="1/2" placeholder="e.g. 0.5, -sqrt(3)/2"></label>
            </form>
            <div class="chips" data-presets></div>
            <div data-result style="margin-top:12px"></div>
          </div>
        </div>
      </div>
      ${opts.compact ? '' : `<div class="card section"><h3>${TL.icon('pencil')} Step-by-step solution</h3><ol class="steps" data-steps></ol></div>
      <div class="grid g2 section">
        <div class="card"><h3>${TL.icon('layers')} Composition: does arcsin undo sin?</h3>
          <p class="note">Enter any angle θ (radians, e.g. 5pi/6 or 2.5). See when arcsin(sin θ) gives θ back.</p>
          <form class="unit-input" data-cform autocomplete="off"><input type="text" data-ctheta value="5pi/6"><span class="u">rad</span></form>
          <div data-cout style="margin-top:10px"></div>
        </div>
        <div class="card"><h3>${TL.icon('info')} Inverse vs reciprocal</h3>
          <p class="note">Compare sin⁻¹x (an angle) with (sin x)⁻¹ = csc x (a ratio) for the same number x.</p>
          <form class="unit-input" data-rform autocomplete="off"><input type="text" data-rx value="0.5"><span class="u">x</span></form>
          <div data-rout style="margin-top:10px"></div>
        </div>
      </div>
      <div class="card section"><h3>${TL.icon('quiz')} Practice problems</h3><div class="stack" data-practice></div></div>`}`;
    const $ = (s) => root.querySelector(s);
    const plot = new TL.Plot($('[data-c]'), { xmin: -3.2, xmax: 3.2, ymin: -2, ymax: 3.6, equal: true, label: 'Graphs of inverse trigonometric functions' });
    TL.plotTools(plot);

    const PRE = { asin: ['-1', '-sqrt(3)/2', '-sqrt(2)/2', '-1/2', '0', '1/2', 'sqrt(2)/2', 'sqrt(3)/2', '1'], acos: ['-1', '-sqrt(3)/2', '-sqrt(2)/2', '-1/2', '0', '1/2', 'sqrt(2)/2', 'sqrt(3)/2', '1'], atan: ['-sqrt(3)', '-1', '-sqrt(3)/3', '0', 'sqrt(3)/3', '1', 'sqrt(3)', '10'] };
    const prettyIn = (s) => s.replace(/sqrt\((\d)\)/g, '√$1');
    function renderPresets() {
      $('[data-presets]').innerHTML = PRE[st.fn].map((p) => `<button class="chip ${p === st.x ? 'on' : ''}" data-p="${p}">${prettyIn(p)}</button>`).join('');
    }
    $('[data-presets]').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; st.x = b.dataset.p; $('[data-x]').value = st.x; calc(); });
    $('[data-fn]').addEventListener('change', (e) => { st.fn = e.target.value; st.show[st.fn] = true; $(`[data-s="${st.fn}"]`).checked = true; renderPresets(); calc(); });
    $('[data-x]').addEventListener('input', (e) => { st.x = e.target.value; calc(); });
    $('[data-form]').addEventListener('submit', (e) => e.preventDefault());
    root.querySelectorAll('[data-s]').forEach((c) => c.addEventListener('change', () => { st.show[c.dataset.s] = c.checked; draw(); }));
    $('[data-orig]').addEventListener('change', (e) => { st.orig = e.target.checked; draw(); });
    $('[data-yx]').addEventListener('change', (e) => { st.yx = e.target.checked; draw(); });

    let cur = null; // current calculation
    function draw() {
      plot.series = []; plot.points = []; plot.hlines = [];
      const leg = [];
      if (st.yx) { plot.series.push({ fn: (x) => x, color: TL.cssVar('--muted'), width: 1.2, dash: [3, 5] }); leg.push('<span class="muted">dotted: y = x</span>'); }
      Object.keys(INFO).forEach((k) => {
        if (!st.show[k]) return;
        const I = INFO[k], col = TL.cssVar(I.col);
        if (st.orig) plot.series.push({ fn: I.g, color: col, width: 1.6, dash: [7, 5], alpha: 0.6, domain: I.restrict });
        plot.series.push({ fn: I.f, color: col, width: 2.8, domain: k === 'atan' ? null : [-1, 1] });
        if (k === 'atan') { plot.hlines.push({ v: PI / 2, color: col, dash: [3, 5], label: 'y = π/2' }); plot.hlines.push({ v: -PI / 2, color: col, dash: [3, 5], label: 'y = −π/2' }); }
        leg.push(`<span><i class="swatch" style="background:${col}"></i>${TL.tex(`y = ${I.name} x`)}${st.orig ? ` <span class="muted">(dashed: ${TL.tex(`${I.baseTex} x`)} on ${TL.tex(I.rng)})</span>` : ''}</span>`);
        if (k !== 'atan') { plot.points.push({ x: -1, y: I.f(-1), color: col, r: 3.5 }); plot.points.push({ x: 1, y: I.f(1), color: col, r: 3.5 }); }
      });
      if (cur && !cur.err && st.show[st.fn]) {
        const col = TL.cssVar(INFO[st.fn].col);
        plot.points.push({ x: cur.x, y: cur.y, color: col, r: 6, label: `(${TL.fmt(cur.x, 3)}, ${TL.fmt(cur.y, 3)})` });
        if (st.orig) plot.points.push({ x: cur.y, y: cur.x, color: col, r: 5, open: true });
      }
      plot.draw();
      $('[data-legend]').innerHTML = leg.join('') || '<span class="muted">No graph selected.</span>';
    }

    function calc() {
      renderPresets();
      const I = INFO[st.fn];
      const x = TL.parse(st.x);
      const inp = $('[data-x]');
      const res = $('[data-result]'), stepsEl = $('[data-steps]');
      if (!isFinite(x)) {
        inp.classList.add('invalid'); cur = { err: true };
        res.innerHTML = '<div class="error-box">Enter a number or expression, for example 0.5 or sqrt(3)/2.</div>';
        if (stepsEl) stepsEl.innerHTML = '';
        draw(); return;
      }
      if (x < I.dom[0] - 1e-12 || x > I.dom[1] + 1e-12) {
        inp.classList.add('invalid'); cur = { err: true };
        res.innerHTML = `<div class="error-box">${TL.md(`$${I.name}(${TL.fmtTex(x)})$ is undefined: the domain is $[-1, 1]$, because $|${I.baseTex}\\theta| \\le 1$ for every angle.`)}</div>`;
        if (stepsEl) stepsEl.innerHTML = `<li><div>${TL.md(`Domain check: $x = ${TL.fmtTex(x)}$ is outside $[-1, 1]$. No real angle has ${I.base === 'sin' ? 'sine' : 'cosine'} equal to $${TL.fmtTex(x)}$, so there is no real answer.`)}</div></li>`;
        draw(); return;
      }
      inp.classList.remove('invalid');
      const xc = TL.clamp(x, I.dom[0], I.dom[1]);
      const y = I.f(xc);
      cur = { x: xc, y };
      const ex = TL.piTex(y, 12);
      res.innerHTML = `<div class="readout">
          <div class="r"><div class="k">${TL.tex(`${I.name}(x)`)} in radians</div><div class="v">${ex ? TL.tex(ex) + ' ≈ ' : ''}${TL.fmt(y, 6)}</div></div>
          <div class="r"><div class="k">in degrees</div><div class="v">${TL.fmt(TL.rad2deg(y), 4)}°</div></div>
        </div>`;
      if (stepsEl) {
        const xt = TL.fmtTex(x, 6);
        const fname = { sin: 'sine', cos: 'cosine', tan: 'tangent' }[I.base];
        const S = [
          `Domain check: ${st.fn === 'atan' ? 'arctan accepts every real number' : `$x = ${xt}$ lies in $[-1, 1]$`}. ✓`,
          `We want the angle $\\theta$ in the principal range $${I.rng}$ (that is ${I.rngDeg}) with $${I.baseTex}\\theta = ${xt}$.`,
          ex ? `This is a special angle: $${I.baseTex}\\left(${ex}\\right) = ${xt}$${Math.abs(x) > 1e-12 && x < 0 ? `; the negative value puts $\\theta$ ${st.fn === 'acos' ? 'in Quadrant II' : 'below the x-axis (Quadrant IV, negative angle)'}` : ''}, and $${ex}$ is inside the range.`
             : `$${xt}$ is not a special value, so we evaluate numerically: $\\theta = ${I.name}(${xt}) \\approx ${TL.fmtTex(y, 6)}$.`,
          `Convert: $\\theta \\approx ${TL.fmtTex(y, 6)}\\text{ rad} \\times \\dfrac{180^\\circ}{\\pi} \\approx ${TL.fmtTex(TL.rad2deg(y), 4)}^\\circ$.`,
          `Verify: $${I.baseTex}(${TL.fmtTex(y, 6)}) \\approx ${TL.fmtTex(I.g(y), 6)}$ ✓. Other angles also have ${fname} $${xt}$, but only this one lies in the principal range.`
        ];
        stepsEl.innerHTML = S.map((s) => `<li><div>${TL.md(s)}</div></li>`).join('');
      }
      draw();
    }

    // Composition
    const cform = $('[data-cform]');
    if (cform) {
      const comp = () => {
        const t = TL.parse($('[data-ctheta]').value);
        const out = $('[data-cout]');
        if (!isFinite(t)) { out.innerHTML = '<div class="error-box">Enter an angle in radians, e.g. 2 or 5pi/6.</div>'; return; }
        const s = Math.sin(t), back = Math.asin(s);
        const inRange = t >= -PI / 2 - 1e-12 && t <= PI / 2 + 1e-12;
        const tt = TL.piTex(t, 12) || TL.fmtTex(t, 4), bt = TL.piTex(back, 12) || TL.fmtTex(back, 4);
        out.innerHTML = TL.md(`<p>$\\sin(${tt}) \\approx ${TL.fmtTex(s)}$, and $\\arcsin(${TL.fmtTex(s)}) = ${bt}$.</p>
          <div class="callout ${inRange ? 'ok' : 'warn'}"><p>${inRange ? `θ is inside $[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$, so $\\arcsin(\\sin\\theta) = \\theta$. ✓` : `θ is outside $[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$, so arcsin returns the angle <em>in</em> the principal range with the same sine, $${bt}$, not θ.`}</p></div>
          <p class="note">Meanwhile $\\sin(\\arcsin x) = x$ always holds for $x \\in [-1, 1]$.</p>`);
      };
      cform.addEventListener('submit', (e) => { e.preventDefault(); comp(); });
      $('[data-ctheta]').addEventListener('input', comp);
      comp();
      const rec = () => {
        const x = TL.parse($('[data-rx]').value);
        const out = $('[data-rout]');
        if (!isFinite(x)) { out.innerHTML = '<div class="error-box">Enter a number.</div>'; return; }
        const inv = Math.abs(x) <= 1 ? TL.fmt(Math.asin(x), 4) + ' rad' : 'undefined (x outside [−1, 1])';
        const s = Math.sin(x);
        const csc = Math.abs(s) < 1e-12 ? 'undefined (sin x = 0)' : TL.fmt(1 / s, 4);
        out.innerHTML = `<div class="readout">
          <div class="r"><div class="k">${TL.tex('\\sin^{-1}x = \\arcsin x')}</div><div class="v">${inv}</div><div class="d">an angle whose sine is x</div></div>
          <div class="r"><div class="k">${TL.tex('(\\sin x)^{-1} = \\csc x')}</div><div class="v">${csc}</div><div class="d">1 divided by sin of the angle x</div></div></div>`;
      };
      $('[data-rx]').addEventListener('input', rec);
      $('[data-rform]').addEventListener('submit', (e) => { e.preventDefault(); rec(); });
      rec();
      const PR = [
        ['Evaluate $\\arcsin\\left(-\\tfrac{\\sqrt3}{2}\\right)$.', 'The range is $[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$. $\\sin\\tfrac{\\pi}{3} = \\tfrac{\\sqrt3}{2}$ and sine is odd, so the answer is $-\\tfrac{\\pi}{3}$ ($-60^\\circ$).'],
        ['Evaluate $\\arccos(0)$.', 'We need $\\theta \\in [0, \\pi]$ with $\\cos\\theta = 0$: $\\theta = \\tfrac{\\pi}{2}$.'],
        ['Evaluate $\\arctan\\left(\\tfrac{\\sqrt3}{3}\\right)$.', '$\\tan\\tfrac{\\pi}{6} = \\tfrac{1}{\\sqrt3} = \\tfrac{\\sqrt3}{3}$ and $\\tfrac{\\pi}{6} \\in (-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$, so the answer is $\\tfrac{\\pi}{6}$.'],
        ['Evaluate $\\arccos\\left(\\cos\\tfrac{7\\pi}{4}\\right)$.', '$\\cos\\tfrac{7\\pi}{4} = \\tfrac{\\sqrt2}{2}$, and the angle in $[0, \\pi]$ with that cosine is $\\tfrac{\\pi}{4}$. (Not $\\tfrac{7\\pi}{4}$, which is outside the range.)'],
        ['Find $\\tan\\left(\\arcsin\\tfrac{8}{17}\\right)$.', 'Let $\\theta = \\arcsin\\tfrac{8}{17}$, a first-quadrant angle. Then $\\cos\\theta = \\sqrt{1 - \\tfrac{64}{289}} = \\tfrac{15}{17}$, so $\\tan\\theta = \\tfrac{8}{15}$.'],
        ['Solve $2\\sin x = 1$ for $0 \\le x < 2\\pi$.', '$\\sin x = \\tfrac12$. The principal solution is $\\arcsin\\tfrac12 = \\tfrac{\\pi}{6}$; the second solution in Quadrant II is $\\pi - \\tfrac{\\pi}{6} = \\tfrac{5\\pi}{6}$. An inverse function gives only one solution; the unit circle gives the rest.']
      ];
      $('[data-practice]').innerHTML = PR.map(([q, a], i) => `<div class="exp"><div class="q">${i + 1}. ${TL.md(q)}</div><details class="derive"><summary>Show solution</summary>${TL.md(a)}</details></div>`).join('');
    }
    TL.onThemeHooks = TL.onThemeHooks || new Set();
    TL.onThemeHooks.add(draw);
    calc();
    return {
      set(fn, x) { st.fn = fn; st.x = x; $('[data-fn]').value = fn; $('[data-x]').value = x; st.show[fn] = true; $(`[data-s="${fn}"]`).checked = true; calc(); },
      destroy() { plot.destroy(); TL.onThemeHooks.delete(draw); }
    };
  };

  lab.experiments = [
    { id: 'in1', title: 'Principal value of arccos', steps: ['In the calculator choose arccos and enter −1/2.', 'Read the result in degrees and find the point on the graph.'],
      question: 'What is arccos(−1/2) in degrees?', type: 'num', answer: 120, setup: (a) => a.set('acos', '-1/2'),
      explain: 'Arccos returns an angle in $[0^\\circ, 180^\\circ]$. Cosine is negative in Quadrant II, and the reference angle is $60^\\circ$, so the answer is $120^\\circ$.' },
    { id: 'in2', title: 'Reflection in y = x', steps: ['Show arcsin with the restricted original and the line y = x.', 'Enter x = 1/2. The filled point is on arcsin; the hollow point is its mirror image on sine.'],
      question: 'The point (1/2, π/6) is on y = arcsin x. Which point is on y = sin x? ', type: 'mcq', options: ['(1/2, π/6)', '(π/6, 1/2)', '(−1/2, −π/6)', '(π/6, √3/2)'], answer: 1, setup: (a) => a.set('asin', '1/2'),
      explain: 'Reflecting in $y = x$ swaps coordinates: $(a, b) \\mapsto (b, a)$, and indeed $\\sin\\tfrac{\\pi}{6} = \\tfrac12$.' },
    { id: 'in3', title: 'Outside the domain', steps: ['Choose arcsin and enter 1.5.'],
      question: 'Why does the laboratory refuse arcsin(1.5)?', type: 'mcq', options: ['Because 1.5 is not an angle', 'Because |sin θ| ≤ 1, so no angle has sine 1.5', 'Because arcsin only accepts negative numbers', 'Because it equals π/2'], answer: 1, setup: (a) => a.set('asin', '1.5'),
      explain: 'Sine values lie in $[-1, 1]$, so the inputs of arcsin must too. Arctan, by contrast, accepts any real number.' },
    { id: 'in4', title: 'Arctan approaches but never reaches π/2', steps: ['Choose arctan and enter 10, then 100, then 1000.', 'Watch the result approach the dashed asymptote.'],
      question: 'What value (in degrees) does arctan x approach as x grows without bound?', type: 'num', answer: 90, setup: (a) => a.set('atan', '1000'),
      explain: '$\\lim_{x\\to\\infty}\\arctan x = \\tfrac{\\pi}{2} = 90^\\circ$, but it is never attained: $y = \\tfrac{\\pi}{2}$ is a horizontal asymptote.' }
  ];
})();
