/* Laboratory 1: Unit Circle Explorer */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs['unit-circle'];
  const COMMON = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

  lab.theory = () => TL.md(`
    <h3>The unit circle</h3>
    <p>The <strong>unit circle</strong> is the circle of radius 1 centred at the origin, $x^2 + y^2 = 1$. An angle $\\theta$ in <em>standard position</em> starts on the positive $x$-axis (its initial side) and rotates to its terminal side: counter-clockwise for positive angles, clockwise for negative ones. The terminal side meets the circle at exactly one point $P$.</p>
    <div class="callout"><strong>Definition</strong><p>The coordinates of $P$ define cosine and sine for <em>every</em> real angle:
    $$P = (x, y) = (\\cos\\theta,\\ \\sin\\theta), \\qquad \\tan\\theta = \\frac{y}{x} = \\frac{\\sin\\theta}{\\cos\\theta}\\ \\ (x \\ne 0).$$</p></div>
    <p>For an acute angle this agrees with SOH-CAH-TOA: the right triangle under the radius has hypotenuse 1, adjacent side $x$ and opposite side $y$. The circle definition extends the ratios to angles of any size, and shows at once that $-1 \\le \\cos\\theta \\le 1$, $-1 \\le \\sin\\theta \\le 1$ and $\\sin^2\\theta + \\cos^2\\theta = 1$.</p>

    <h3>Degrees and radians</h3>
    <p>A <strong>radian</strong> is the angle that cuts off an arc equal in length to the radius. Because the circumference of the unit circle is $2\\pi$, a full turn is $2\\pi$ radians:</p>
    $$360^\\circ = 2\\pi \\text{ rad}, \\qquad \\theta_{\\text{rad}} = \\theta_{\\deg}\\cdot\\frac{\\pi}{180}, \\qquad \\theta_{\\deg} = \\theta_{\\text{rad}}\\cdot\\frac{180}{\\pi}.$$
    <p>On the unit circle, the radian measure of an angle <em>is</em> the length of its arc ($s = r\\theta$ with $r = 1$). Radians are the natural unit in calculus: the derivative $\\frac{d}{dx}\\sin x = \\cos x$ only holds when $x$ is measured in radians.</p>

    <h3>Quadrants and signs</h3>
    <p>The axes split the plane into four quadrants, numbered counter-clockwise. The sign of each function follows the signs of $x$ and $y$:</p>
    <div class="table-wrap"><table class="data"><thead><tr><th>Quadrant</th><th>Angles</th><th>$\\cos\\theta$ ($x$)</th><th>$\\sin\\theta$ ($y$)</th><th>$\\tan\\theta$</th></tr></thead><tbody>
      <tr><td>I</td><td>$0^\\circ$ to $90^\\circ$</td><td>+</td><td>+</td><td>+</td></tr>
      <tr><td>II</td><td>$90^\\circ$ to $180^\\circ$</td><td>−</td><td>+</td><td>−</td></tr>
      <tr><td>III</td><td>$180^\\circ$ to $270^\\circ$</td><td>−</td><td>−</td><td>+</td></tr>
      <tr><td>IV</td><td>$270^\\circ$ to $360^\\circ$</td><td>+</td><td>−</td><td>−</td></tr></tbody></table></div>
    <p class="note">Mnemonic “All Students Take Calculus”: All positive in I, Sine in II, Tangent in III, Cosine in IV. Angles on an axis (multiples of $90^\\circ$) are <em>quadrantal</em> and belong to no quadrant.</p>

    <h3>Reference angles</h3>
    <p>The <strong>reference angle</strong> $\\theta'$ is the acute angle between the terminal side and the $x$-axis. Every trigonometric value of $\\theta$ equals the value at $\\theta'$, up to the sign given by the quadrant:</p>
    $$\\theta' = \\theta\\ (\\text{I}),\\quad 180^\\circ - \\theta\\ (\\text{II}),\\quad \\theta - 180^\\circ\\ (\\text{III}),\\quad 360^\\circ - \\theta\\ (\\text{IV}).$$
    <p>Example: $\\sin 210^\\circ$. The reference angle is $30^\\circ$ and sine is negative in Quadrant III, so $\\sin 210^\\circ = -\\sin 30^\\circ = -\\tfrac12$.</p>

    <h3>Exact values</h3>
    <p>The special triangles give exact values at $30^\\circ$, $45^\\circ$ and $60^\\circ$. The 45-45-90 triangle with hypotenuse 1 has legs $\\tfrac{\\sqrt2}{2}$; the 30-60-90 triangle has legs $\\tfrac12$ and $\\tfrac{\\sqrt3}{2}$. Combined with reference angles, these give exact values for all 16 common angles shown in the explorer.</p>

    <h3>Coterminal angles and periodicity</h3>
    <p>Adding a full turn returns to the same point, so $\\theta$ and $\\theta + 360^\\circ k$ ($k \\in \\mathbb{Z}$) are <strong>coterminal</strong> and share all trigonometric values. Hence sine and cosine are periodic with period $2\\pi$. Tangent repeats every $\\pi$, because $P$ and its opposite point $-P$ have the same slope $y/x$.</p>
  `);

  /* ---------------- Explorer ---------------- */
  lab.explore = function (root, opts) {
    opts = opts || {};
    let deg = 45, unit = 'deg', anim = null, spinning = false;
    let showCommon = true, showTan = true, showRef = true, snap = true;
    root.innerHTML = `
      <div class="split">
        <div>
          <div class="canvas-box square" data-c></div>
          <div class="legend">
            <span><i class="swatch" style="background:var(--c-cos)"></i> cos θ = x</span>
            <span><i class="swatch" style="background:var(--c-sin)"></i> sin θ = y</span>
            <span><i class="swatch" style="background:var(--c-tan)"></i> tan θ (on the line x = 1)</span>
            <span><i class="swatch" style="background:var(--c-5)"></i> reference angle</span>
          </div>
          <p class="note">Drag the point around the circle, or use the controls.</p>
        </div>
        <div class="stack">
          <div class="card flat">
            <div class="btn-row" style="justify-content:space-between;margin-bottom:8px">
              <span class="lbl">Angle θ</span>${TL.seg('unit', [['deg', 'Degrees'], ['rad', 'Radians']], 'deg')}
            </div>
            <div class="slider"><label for="ucS">θ</label><input type="range" id="ucS" min="0" max="360" step="1" value="45"><output data-o></output></div>
            <form class="unit-input" data-f style="margin-top:6px" autocomplete="off">
              <input type="text" data-in aria-label="Type an angle" placeholder="e.g. 150, -30, 5pi/6">
              <span class="u" data-u>deg</span>
              <button class="btn sm" type="submit">Set</button>
            </form>
            <div class="note" data-err style="min-height:1.3em"></div>
            <div class="lbl" style="margin:6px 0">Common angles</div>
            <div class="chips" data-chips></div>
            <div class="btn-row" style="margin-top:12px">
              <button class="btn ghost sm" data-spin>${TL.icon('play')} <span>Animate</span></button>
              <button class="btn ghost sm" data-reset>${TL.icon('reset')} Reset</button>
            </div>
            <div class="btn-row" style="margin-top:10px;gap:4px 14px">
              <label class="check"><input type="checkbox" data-t="common" checked> Angle markers</label>
              <label class="check"><input type="checkbox" data-t="tan" checked> Tangent segment</label>
              <label class="check"><input type="checkbox" data-t="ref" checked> Reference angle</label>
              <label class="check" data-tip="Snap to the nearest common angle while dragging"><input type="checkbox" data-t="snap" checked> Snap</label>
            </div>
          </div>
          <div class="readout" data-read></div>
        </div>
      </div>
      ${opts.compact ? '' : `<div class="card section"><h3>${TL.icon('book')} Common angles: exact values</h3><p class="note">Click a row to move the radius to that angle.</p><div class="table-wrap"><table class="data" data-table></table></div></div>`}`;

    const box = root.querySelector('[data-c]');
    const cv = document.createElement('canvas');
    cv.setAttribute('role', 'img');
    box.appendChild(cv);
    const ctx = cv.getContext('2d');
    const slider = root.querySelector('#ucS'), out = root.querySelector('[data-o]');
    const input = root.querySelector('[data-in]'), err = root.querySelector('[data-err]');
    const segUnit = TL.bindSeg(root, 'unit', (v) => { unit = v; syncControls(); renderChips(); });

    function renderChips() {
      root.querySelector('[data-chips]').innerHTML = COMMON.map((d) =>
        `<button class="chip ${Math.abs(TL.mod(deg, 360) - d) < 1e-9 || (d === 360 && Math.abs(deg - 360) < 1e-9) ? 'on' : ''}" data-d="${d}">${unit === 'deg' ? d + '°' : TL.piText(TL.deg2rad(d))}</button>`).join('');
    }
    root.querySelector('[data-chips]').addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (b) setDeg(+b.dataset.d, true);
    });
    const table = root.querySelector('[data-table]');
    if (table) {
      table.innerHTML = `<thead><tr><th>Degrees</th><th>Radians</th><th>cos θ</th><th>sin θ</th><th>tan θ</th></tr></thead><tbody>${COMMON.map((d) => {
        const e = TL.exactTrig(d);
        return `<tr data-d="${d}" style="cursor:pointer"><td>${d}°</td><td>${TL.tex(TL.piTex(TL.deg2rad(d)))}</td><td>${TL.tex(e.cos)}</td><td>${TL.tex(e.sin)}</td><td>${e.tan === null ? '<span class="muted">undefined</span>' : TL.tex(e.tan)}</td></tr>`;
      }).join('')}</tbody>`;
      table.addEventListener('click', (e) => { const tr = e.target.closest('tr[data-d]'); if (tr) setDeg(+tr.dataset.d, true); });
    }

    function syncControls() {
      const nd = TL.mod(deg, 360) === 0 && deg !== 0 ? 360 : TL.mod(deg, 360);
      if (unit === 'deg') { slider.max = 360; slider.step = 1; slider.value = nd; out.textContent = TL.fmt(deg, 2) + '°'; }
      else { slider.max = (2 * Math.PI).toFixed(4); slider.step = 0.01; slider.value = TL.deg2rad(nd); out.textContent = TL.fmt(TL.deg2rad(deg), 3); }
      root.querySelector('[data-u]').textContent = unit === 'deg' ? 'deg' : 'rad';
      input.placeholder = unit === 'deg' ? 'e.g. 150, -30, 405' : 'e.g. 5pi/6, -pi/4, 2';
    }

    function setDeg(d, animate) {
      if (anim) cancelAnimationFrame(anim), (anim = null);
      if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { deg = d; update(); return; }
      const from = deg, to = d, t0 = performance.now(), dur = 450;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        deg = from + (to - from) * e;
        draw();
        if (k < 1) anim = requestAnimationFrame(step); else { anim = null; deg = to; update(); }
      };
      anim = requestAnimationFrame(step);
    }

    slider.addEventListener('input', () => {
      stopSpin();
      deg = unit === 'deg' ? +slider.value : TL.rad2deg(+slider.value);
      if (unit === 'rad') { // snap slider to exact common angles when very close
        const c = COMMON.find((x) => Math.abs(x - deg) < 0.4);
        if (c !== undefined) deg = c;
      }
      update();
    });
    root.querySelector('[data-f]').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = TL.parse(input.value);
      if (!isFinite(v)) { input.classList.add('invalid'); err.textContent = 'Enter a number or an expression such as 5pi/6.'; return; }
      if (Math.abs(v) > (unit === 'deg' ? 3600 : 20 * Math.PI)) { input.classList.add('invalid'); err.textContent = 'Please keep the angle within ±10 turns.'; return; }
      input.classList.remove('invalid'); err.textContent = '';
      stopSpin();
      setDeg(unit === 'deg' ? v : TL.round(TL.rad2deg(v), 9), true);
    });
    root.querySelectorAll('[data-t]').forEach((c) => c.addEventListener('change', () => {
      if (c.dataset.t === 'common') showCommon = c.checked;
      if (c.dataset.t === 'tan') showTan = c.checked;
      if (c.dataset.t === 'ref') showRef = c.checked;
      if (c.dataset.t === 'snap') snap = c.checked;
      draw();
    }));
    const spinBtn = root.querySelector('[data-spin]');
    let spinLast = 0;
    function spinFrame(t) {
      if (!spinning) return;
      if (spinLast) deg = TL.mod(deg + ((t - spinLast) / 1000) * 40, 360);
      spinLast = t;
      update(true);
      requestAnimationFrame(spinFrame);
    }
    function stopSpin() { spinning = false; spinLast = 0; spinBtn.querySelector('span').textContent = 'Animate'; }
    spinBtn.addEventListener('click', () => {
      if (spinning) { stopSpin(); update(); return; }
      spinning = true; spinBtn.querySelector('span').textContent = 'Pause';
      requestAnimationFrame(spinFrame);
    });
    root.querySelector('[data-reset]').addEventListener('click', () => {
      stopSpin(); unit = 'deg'; segUnit.set('deg'); input.value = ''; err.textContent = ''; input.classList.remove('invalid');
      setDeg(45, true); syncControls(); renderChips();
    });

    // Dragging the point
    let dragging = false;
    function angleFromEvent(e) {
      const r = cv.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = r.height / 2 - (e.clientY - r.top);
      let a = TL.mod(TL.rad2deg(Math.atan2(y, x)), 360);
      if (snap) { const c = COMMON.find((d) => Math.abs(d - a) < 3 || Math.abs(d - a - 360) < 3); if (c !== undefined) a = c === 360 ? 0 : c; }
      return TL.round(a, 2);
    }
    cv.addEventListener('pointerdown', (e) => { dragging = true; stopSpin(); cv.setPointerCapture(e.pointerId); deg = angleFromEvent(e); update(); });
    cv.addEventListener('pointermove', (e) => { if (dragging) { deg = angleFromEvent(e); update(); } });
    cv.addEventListener('pointerup', () => (dragging = false));
    cv.addEventListener('pointercancel', () => (dragging = false));
    cv.style.cursor = 'pointer';

    function info() {
      const n = TL.mod(deg, 360);
      const r = TL.deg2rad(deg);
      const c = Math.cos(r), s = Math.sin(r);
      const near = (a, b) => Math.abs(a - b) < 1e-9;
      let quad, ref;
      if (near(n, 0) || near(n, 90) || near(n, 180) || near(n, 270) || near(n, 360)) {
        quad = ['positive x-axis', 'positive y-axis', 'negative x-axis', 'negative y-axis'][Math.round(n / 90) % 4];
        ref = Math.round(n / 90) % 2 ? 90 : 0;
        quad = 'Quadrantal (' + quad + ')';
      } else if (n < 90) { quad = 'Quadrant I'; ref = n; }
      else if (n < 180) { quad = 'Quadrant II'; ref = 180 - n; }
      else if (n < 270) { quad = 'Quadrant III'; ref = n - 180; }
      else { quad = 'Quadrant IV'; ref = 360 - n; }
      return { n, r, c: Math.abs(c) < 1e-12 ? 0 : c, s: Math.abs(s) < 1e-12 ? 0 : s, quad, ref, exact: TL.exactTrig(deg) };
    }

    function update(fromSpin) {
      syncControls();
      if (!fromSpin) renderChips();
      draw();
      const I = info();
      const radEx = TL.piTex(I.r);
      const ex = I.exact;
      const tanUndef = Math.abs(I.c) < 1e-12;
      const val = (exactTex, dec) => (exactTex !== null && exactTex !== undefined ? TL.tex(exactTex) + `<div class="d">≈ ${TL.fmt(dec, 4)}</div>` : TL.fmt(dec, 4));
      root.querySelector('[data-read]').innerHTML = `
        <div class="r"><div class="k">Angle</div><div class="v">${TL.fmt(deg, 2)}°</div><div class="d">${radEx ? TL.tex(radEx) + ' ≈ ' : ''}${TL.fmt(I.r, 4)} rad</div></div>
        <div class="r"><div class="k">Position</div><div class="v" style="font-size:14.5px">${I.quad}</div><div class="d">${Math.abs(deg - I.n) > 1e-9 ? 'coterminal with ' + TL.fmt(I.n, 2) + '°' : '&nbsp;'}</div></div>
        <div class="r"><div class="k">Reference angle</div><div class="v">${TL.fmt(I.ref, 2)}°</div><div class="d">${TL.piText(TL.deg2rad(I.ref)) || TL.fmt(TL.deg2rad(I.ref), 4)} rad</div></div>
        <div class="r"><div class="k">Point P</div><div class="v" style="font-size:14px">${ex ? TL.tex(`\\left(${ex.cos},\\ ${ex.sin}\\right)`) : `(${TL.fmt(I.c, 3)}, ${TL.fmt(I.s, 3)})`}</div></div>
        <div class="r cos"><div class="k">cos θ = x</div><div class="v">${val(ex && ex.cos, I.c)}</div></div>
        <div class="r sin"><div class="k">sin θ = y</div><div class="v">${val(ex && ex.sin, I.s)}</div></div>
        <div class="r tan"><div class="k">tan θ = y / x</div><div class="v">${tanUndef ? '<span class="muted">undefined</span><div class="d">cos θ = 0</div>' : val(ex && ex.tan, I.s / I.c)}</div></div>
        <div class="r"><div class="k">Check</div><div class="v" style="font-size:13.5px">x² + y² = ${TL.fmt(I.c * I.c + I.s * I.s, 6)}</div></div>`;
      if (table) table.querySelectorAll('tr[data-d]').forEach((tr) => tr.classList.toggle('hl', Math.abs(+tr.dataset.d - I.n) < 1e-9 || (+tr.dataset.d === 360 && Math.abs(deg - 360) < 1e-9)));
      cv.setAttribute('aria-label', `Unit circle at θ = ${TL.fmt(deg, 2)} degrees: cos θ = ${TL.fmt(I.c, 4)}, sin θ = ${TL.fmt(I.s, 4)}, ${I.quad}`);
    }

    function draw() {
      const W = box.clientWidth, H = box.clientHeight;
      if (!W) return;
      const dpr = window.devicePixelRatio || 1;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const C = { ink: TL.cssVar('--ink'), muted: TL.cssVar('--muted'), axis: TL.cssVar('--axis'), grid: TL.cssVar('--grid'), paper: TL.cssVar('--paper'),
        cos: TL.cssVar('--c-cos'), sin: TL.cssVar('--c-sin'), tan: TL.cssVar('--c-tan'), ref: TL.cssVar('--c-5'), blue: TL.cssVar('--blue') };
      ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2, R = Math.min(W, H) * (W < 420 ? 0.33 : 0.36);
      const X = (x) => cx + x * R, Y = (y) => cy - y * R;
      const I = info();
      const r = TL.deg2rad(deg);
      // quadrant highlight
      const qi = /Quadrant (I|II|III|IV)$/.exec(I.quad);
      if (qi) {
        const k = { I: 0, II: 1, III: 2, IV: 3 }[qi[1]];
        ctx.fillStyle = C.blue; ctx.globalAlpha = 0.07;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * 1.45, -k * Math.PI / 2, -(k + 1) * Math.PI / 2, true); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
      }
      // grid
      ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let g = -1.5; g <= 1.51; g += 0.5) { ctx.moveTo(X(g), 0); ctx.lineTo(X(g), H); ctx.moveTo(0, Y(g)); ctx.lineTo(W, Y(g)); }
      ctx.stroke();
      // axes
      ctx.strokeStyle = C.axis; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
      ctx.fillStyle = C.muted; ctx.font = '12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [[-1, '−1'], [1, '1']].forEach(([v, t]) => { ctx.fillText(t, X(v) + (v > 0 ? 8 : -10), cy + 4); });
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.textAlign = 'right'; [[-1, '−1'], [1, '1']].forEach(([v, t]) => ctx.fillText(t, cx - 5, Y(v) + (v > 0 ? 10 : -10)));
      ctx.font = 'italic 14px "Source Serif 4", serif'; ctx.fillStyle = C.ink;
      ctx.fillText('x', W - 16, cy - 12); ctx.fillText('y', cx + 8, 12);
      // quadrant labels
      ctx.font = '600 12px Inter, sans-serif'; ctx.fillStyle = C.muted; ctx.textAlign = 'center';
      const qd = R * 1.18;
      [['I', 1, 1], ['II', -1, 1], ['III', -1, -1], ['IV', 1, -1]].forEach(([t, sx, sy]) => ctx.fillText(t, cx + sx * qd * 0.85, cy - sy * qd * 0.85));
      // circle
      ctx.strokeStyle = C.ink; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
      // common angle markers
      if (showCommon) {
        ctx.font = '11px Inter, sans-serif';
        COMMON.slice(0, 16).forEach((d) => {
          const a = TL.deg2rad(d);
          ctx.fillStyle = C.muted;
          ctx.beginPath(); ctx.arc(X(Math.cos(a)), Y(Math.sin(a)), 2.6, 0, 2 * Math.PI); ctx.fill();
          if (W >= 380) {
            const lr = 1.13;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(unit === 'deg' ? d + '°' : TL.piText(a), X(lr * Math.cos(a)), Y(lr * Math.sin(a)));
          }
        });
      }
      const c = Math.cos(r), s = Math.sin(r);
      // angle arc
      const turns = deg / 360;
      ctx.strokeStyle = C.blue; ctx.lineWidth = 2;
      ctx.beginPath();
      const steps = Math.max(24, Math.ceil(Math.abs(deg) / 3));
      for (let k = 0; k <= steps; k++) {
        const t = (r * k) / steps;
        const rr = R * (0.2 + 0.035 * Math.abs((turns * k) / steps));
        const px = cx + rr * Math.cos(t), py = cy - rr * Math.sin(t);
        k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
      // arrow head at the end of the arc
      {
        const rr = R * (0.2 + 0.035 * Math.abs(turns));
        const px = cx + rr * Math.cos(r), py = cy - rr * Math.sin(r);
        const dir = deg >= 0 ? 1 : -1;
        const tx = -Math.sin(r) * dir, ty = -Math.cos(r) * dir; // tangent direction in screen coords
        ctx.fillStyle = C.blue; ctx.beginPath();
        ctx.moveTo(px + tx * 7, py + ty * 7);
        ctx.lineTo(px - tx * 2 + Math.cos(r) * 5, py - ty * 2 - Math.sin(r) * 5);
        ctx.lineTo(px - tx * 2 - Math.cos(r) * 5, py - ty * 2 + Math.sin(r) * 5);
        ctx.fill();
        ctx.font = 'italic 15px "Source Serif 4", serif'; ctx.fillStyle = C.blue; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const mid = r / 2;
        ctx.fillText('θ', cx + R * 0.3 * Math.cos(mid), cy - R * 0.3 * Math.sin(mid));
      }
      // reference angle
      if (showRef && /Quadrant (II|III|IV)$/.test(I.quad)) {
        const n = TL.deg2rad(I.n);
        const axisA = I.n < 180 ? Math.PI : I.n < 270 ? Math.PI : 2 * Math.PI;
        ctx.fillStyle = C.ref; ctx.globalAlpha = 0.22;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * 0.42, -axisA, -n, axisA < n); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1; ctx.strokeStyle = C.ref; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, R * 0.42, -axisA, -n, axisA < n); ctx.stroke();
        const m = (axisA + n) / 2;
        ctx.font = '600 12.5px Inter, sans-serif'; ctx.fillStyle = C.ref; ctx.textAlign = 'center';
        ctx.fillText(`θ′ = ${TL.fmt(I.ref, 1)}°`, cx + R * 0.58 * Math.cos(m), cy - R * 0.58 * Math.sin(m));
      }
      // tangent segment on x = 1
      if (showTan && Math.abs(c) > 1e-9) {
        const t = s / c;
        if (Math.abs(t) < 3.2) {
          ctx.strokeStyle = C.axis; ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(X(1), 0); ctx.lineTo(X(1), H); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X(1), Y(t)); ctx.strokeStyle = C.tan; ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = C.tan; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(X(1), cy); ctx.lineTo(X(1), Y(t)); ctx.stroke();
          ctx.fillStyle = C.tan; ctx.font = '600 12px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText('tan θ', X(1) + 6, Y(t / 2));
        }
      }
      // projections
      ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2; ctx.strokeStyle = C.muted;
      ctx.beginPath(); ctx.moveTo(X(c), Y(s)); ctx.lineTo(cx, Y(s)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.strokeStyle = C.cos; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X(c), cy); ctx.stroke();
      ctx.strokeStyle = C.sin; ctx.beginPath(); ctx.moveTo(X(c), cy); ctx.lineTo(X(c), Y(s)); ctx.stroke();
      // radius
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X(c), Y(s)); ctx.stroke();
      ctx.lineCap = 'butt';
      // labels for projections
      ctx.font = '600 12.5px Inter, sans-serif'; ctx.textBaseline = 'middle';
      ctx.fillStyle = C.cos; ctx.textAlign = 'center';
      if (Math.abs(c) > 0.12) ctx.fillText('cos θ', X(c / 2), cy + (s >= 0 ? 14 : -14));
      ctx.fillStyle = C.sin; ctx.textAlign = c >= 0 ? 'left' : 'right';
      if (Math.abs(s) > 0.12) ctx.fillText('sin θ', X(c) + (c >= 0 ? 7 : -7), Y(s / 2));
      // point
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(X(c), Y(s), 7, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = C.paper; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.font = '600 13px "JetBrains Mono", monospace'; ctx.fillStyle = C.ink;
      ctx.textAlign = c >= 0 ? 'left' : 'right'; ctx.textBaseline = s >= 0 ? 'bottom' : 'top';
      const lbl = `P(${TL.fmt(c, 3)}, ${TL.fmt(s, 3)})`;
      const tw = ctx.measureText(lbl).width;
      let lx = X(c) + (c >= 0 ? 10 : -10);
      const ly = Y(s) + (s >= 0 ? -8 : 8);
      if (c >= 0 && lx + tw > W - 4) lx = W - 4 - tw;
      if (c < 0 && lx - tw < 4) lx = 4 + tw;
      ctx.fillStyle = C.paper; ctx.globalAlpha = 0.85;
      ctx.fillRect(c >= 0 ? lx - 3 : lx - tw - 3, s >= 0 ? ly - 17 : ly - 1, tw + 6, 18); ctx.globalAlpha = 1;
      ctx.fillStyle = C.ink; ctx.fillText(lbl, lx, ly);
    }

    const ro = new ResizeObserver(draw);
    ro.observe(box);
    TL.onThemeHooks = TL.onThemeHooks || new Set();
    TL.onThemeHooks.add(draw);
    renderChips();
    update();
    return {
      setDeg: (d) => { stopSpin(); setDeg(d, true); },
      setUnit: (u) => { unit = u; segUnit.set(u); syncControls(); renderChips(); draw(); },
      destroy: () => { ro.disconnect(); TL.onThemeHooks.delete(draw); stopSpin(); }
    };
  };

  lab.experiments = [
    { id: 'uc1', title: 'Coordinates are cosine and sine', steps: ['Set θ = 60°.', 'Look at the blue horizontal segment from the origin to the foot of P. Its length is the x-coordinate of P.'],
      question: 'What is the x-coordinate of P at θ = 60°?', type: 'num', answer: 0.5, setup: (a) => a.setDeg(60),
      explain: 'The x-coordinate is $\\cos 60^\\circ = \\tfrac12$. The point is $P = \\left(\\tfrac12, \\tfrac{\\sqrt3}{2}\\right)$.' },
    { id: 'uc2', title: 'Finding a reference angle', steps: ['Set θ = 300°.', 'Notice the shaded orange angle between the terminal side and the x-axis.'],
      question: 'What is the reference angle of 300°, in degrees?', type: 'num', answer: 60, setup: (a) => a.setDeg(300),
      explain: '300° is in Quadrant IV, so $\\theta\' = 360^\\circ - 300^\\circ = 60^\\circ$. Hence $\\cos 300^\\circ = \\cos 60^\\circ = \\tfrac12$ and $\\sin 300^\\circ = -\\sin 60^\\circ$.' },
    { id: 'uc3', title: 'Signs in Quadrant III', steps: ['Drag P slowly through Quadrant III (between 180° and 270°).', 'Watch the signs of cos θ, sin θ and tan θ in the readouts.'],
      question: 'Which function stays positive throughout Quadrant III?', type: 'mcq', options: ['sine', 'cosine', 'tangent', 'none of them'], answer: 2, setup: (a) => a.setDeg(225),
      explain: 'Both coordinates are negative, so $\\tan\\theta = \\tfrac{y}{x}$ is a negative divided by a negative: positive. (The “T” in All Students Take Calculus.)' },
    { id: 'uc4', title: 'Supplementary angles share a sine', steps: ['Set θ = 40° and note sin θ.', 'Move θ into Quadrant II until sin θ takes the same value again.'],
      question: 'Which angle between 90° and 180° has the same sine as 40°? (degrees)', type: 'num', answer: 140, setup: (a) => a.setDeg(40),
      explain: 'Reflecting P in the y-axis keeps its height: $\\sin(180^\\circ - \\theta) = \\sin\\theta$. So $\\sin 140^\\circ = \\sin 40^\\circ$.' },
    { id: 'uc5', title: 'How big is one radian?', steps: ['Switch the unit to Radians.', 'Type 1 in the angle box and press Set. Read the angle in degrees.'],
      question: 'One radian is approximately how many degrees? (2 decimals)', type: 'num', answer: 180 / Math.PI, tol: 0.02, setup: (a) => { a.setUnit('rad'); a.setDeg(180 / Math.PI); },
      explain: '$1 \\text{ rad} = \\dfrac{180^\\circ}{\\pi} \\approx 57.30^\\circ$: the angle whose arc on the unit circle has length 1.' }
  ];
})();
