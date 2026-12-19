/* Laboratory 2: Right Triangle Laboratory */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs['right-triangle'];
  const d2r = TL.deg2rad, r2d = TL.rad2deg;
  const f = (v, n = 4) => TL.fmtTex(v, n);

  lab.theory = () => TL.md(`
    <h3>Naming the sides</h3>
    <p>In a right triangle, the side opposite the right angle is the <strong>hypotenuse</strong>; it is always the longest side. The other two sides are the <strong>legs</strong>. Relative to a chosen acute angle $\\theta$, one leg is <strong>opposite</strong> $\\theta$ and the other is <strong>adjacent</strong> to it (it forms the angle together with the hypotenuse). The names depend on which acute angle you look from: the side opposite $\\theta$ is adjacent to the other acute angle.</p>

    <h3>The trigonometric ratios: SOH-CAH-TOA</h3>
    $$\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\qquad \\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}, \\qquad \\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}.$$
    <p>These ratios depend only on the angle, not on the size of the triangle. Any two right triangles with the same acute angle $\\theta$ are <em>similar</em> (AA similarity), so corresponding sides are proportional and the ratios agree. This is why a ratio can be treated as a function of $\\theta$.</p>
    <p>The reciprocal ratios are $\\csc\\theta = \\tfrac{\\text{hyp}}{\\text{opp}}$, $\\sec\\theta = \\tfrac{\\text{hyp}}{\\text{adj}}$ and $\\cot\\theta = \\tfrac{\\text{adj}}{\\text{opp}}$.</p>

    <h3>The Pythagorean theorem</h3>
    <p>For legs $a$, $b$ and hypotenuse $c$: $$a^2 + b^2 = c^2.$$ Its converse also holds: if three positive lengths satisfy $a^2 + b^2 = c^2$, they form a right triangle with the right angle opposite $c$. Dividing by $c^2$ gives $\\left(\\tfrac{a}{c}\\right)^2 + \\left(\\tfrac{b}{c}\\right)^2 = 1$, i.e. $\\sin^2\\theta + \\cos^2\\theta = 1$.</p>

    <h3>Solving a right triangle</h3>
    <p>To <em>solve</em> a triangle is to find all three sides and all three angles. In a right triangle the right angle is known, so you need two more pieces of information, at least one of them a side:</p>
    <ul>
      <li><strong>An acute angle and a side.</strong> Choose the ratio that links the known side to the one you want, then solve. Example: with $\\theta = 35^\\circ$ and hypotenuse $10$, the opposite side is $10\\sin 35^\\circ \\approx 5.74$.</li>
      <li><strong>Two sides.</strong> Use the Pythagorean theorem for the third side and an inverse ratio for the angle. Example: legs 5 and 12 give hypotenuse 13 and $\\theta = \\arctan\\tfrac{5}{12} \\approx 22.62^\\circ$.</li>
    </ul>
    <p>The two acute angles are complementary: $\\alpha + \\beta = 90^\\circ$. Since the side opposite one is adjacent to the other, $\\sin\\alpha = \\cos\\beta$: “cosine” is the <em>co</em>mplement’s sine.</p>
    <div class="callout warn"><strong>Validity</strong><p>A right triangle exists only if every side is positive, each acute angle lies strictly between $0^\\circ$ and $90^\\circ$, and each leg is strictly shorter than the hypotenuse. Two angles alone fix the shape but not the size, so at least one length is always required.</p></div>
  `);

  lab.explore = function (root, opts) {
    opts = opts || {};
    const st = { mode: 'angle', theta: 35, known: 'hyp', len: 10, pair: 'oa', s1: 3, s2: 4, hl: null };
    root.innerHTML = `
      <div class="split">
        <div>
          <div class="app-diagram" data-svg style="padding:10px"></div>
          <div class="chips" style="margin-top:10px" data-hl>
            <span class="lbl" style="align-self:center;margin-right:4px">Highlight:</span>
            <button class="chip" data-h="sin" data-tip="Opposite over hypotenuse">SOH · sin</button>
            <button class="chip" data-h="cos" data-tip="Adjacent over hypotenuse">CAH · cos</button>
            <button class="chip" data-h="tan" data-tip="Opposite over adjacent">TOA · tan</button>
          </div>
        </div>
        <div class="card flat">
          <div class="lbl" style="margin-bottom:6px">What do you know?</div>
          ${TL.seg('mode', [['angle', 'An angle and a side'], ['sides', 'Two sides']], 'angle')}
          <div data-angle style="margin-top:14px">
            <div class="slider"><label for="rtS">θ</label><input type="range" id="rtS" min="1" max="89" step="0.5"><output data-o></output></div>
            <div class="grid g2" style="gap:10px;margin-top:6px">
              <label class="field"><span>θ (degrees)</span><input type="text" data-theta inputmode="decimal"></label>
              <label class="field"><span>Known side</span><select data-known><option value="opp">Opposite</option><option value="adj">Adjacent</option><option value="hyp">Hypotenuse</option></select></label>
            </div>
            <label class="field"><span>Length of the known side</span><input type="text" data-len inputmode="decimal"></label>
          </div>
          <div data-sides style="margin-top:14px" hidden>
            <label class="field"><span>Which two sides?</span><select data-pair>
              <option value="oa">Opposite and adjacent (two legs)</option><option value="oh">Opposite and hypotenuse</option><option value="ah">Adjacent and hypotenuse</option></select></label>
            <div class="grid g2" style="gap:10px">
              <label class="field"><span data-l1>Opposite</span><input type="text" data-s1 inputmode="decimal"></label>
              <label class="field"><span data-l2>Adjacent</span><input type="text" data-s2 inputmode="decimal"></label>
            </div>
          </div>
          <div data-err></div>
          <button class="btn ghost sm" data-reset style="margin-top:8px">${TL.icon('reset')} Reset</button>
        </div>
      </div>
      <div class="readout section" data-read style="margin-top:18px"></div>
      ${opts.compact ? '' : `<div class="grid g2 section">
        <div class="card"><h3>${TL.icon('pencil')} Step-by-step solution</h3><ol class="steps" data-steps></ol></div>
        <div class="stack">
          <div class="card"><h3>${TL.icon('book')} SOH-CAH-TOA for this triangle</h3><div data-soh></div></div>
          <div class="card"><h3>${TL.icon('ruler')} Pythagorean theorem calculator</h3>
            <p class="note">Enter any two of the three sides and leave the third blank.</p>
            <form class="grid g3" style="gap:10px" data-py autocomplete="off">
              <label class="field"><span>Leg a</span><input type="text" data-pa inputmode="decimal" value="5"></label>
              <label class="field"><span>Leg b</span><input type="text" data-pb inputmode="decimal" value="12"></label>
              <label class="field"><span>Hypotenuse c</span><input type="text" data-pc inputmode="decimal"></label>
            </form>
            <div class="btn-row"><button class="btn sm" data-pygo>Calculate</button><button class="btn ghost sm" data-pyclr>Clear</button></div>
            <div data-pyout></div>
          </div>
        </div>
      </div>`}`;

    const $ = (s) => root.querySelector(s);
    const slider = $('#rtS');
    const seg = TL.bindSeg(root, 'mode', (v) => { st.mode = v; syncForm(); solve(); });

    function syncForm() {
      $('[data-angle]').hidden = st.mode !== 'angle';
      $('[data-sides]').hidden = st.mode !== 'sides';
      slider.value = st.theta; $('[data-o]').textContent = TL.fmt(st.theta, 2) + '°';
      $('[data-theta]').value = st.theta; $('[data-known]').value = st.known; $('[data-len]').value = st.len;
      $('[data-pair]').value = st.pair; $('[data-s1]').value = st.s1; $('[data-s2]').value = st.s2;
      const names = { oa: ['Opposite', 'Adjacent'], oh: ['Opposite', 'Hypotenuse'], ah: ['Adjacent', 'Hypotenuse'] }[st.pair];
      $('[data-l1]').textContent = names[0]; $('[data-l2]').textContent = names[1];
    }
    slider.addEventListener('input', () => { st.theta = +slider.value; $('[data-theta]').value = st.theta; $('[data-o]').textContent = TL.fmt(st.theta, 2) + '°'; solve(); });
    $('[data-theta]').addEventListener('input', (e) => { st.theta = TL.parse(e.target.value); if (isFinite(st.theta)) { slider.value = st.theta; $('[data-o]').textContent = TL.fmt(st.theta, 2) + '°'; } solve(); });
    $('[data-known]').addEventListener('change', (e) => { st.known = e.target.value; solve(); });
    $('[data-len]').addEventListener('input', (e) => { st.len = TL.parse(e.target.value); solve(); });
    $('[data-pair]').addEventListener('change', (e) => {
      st.pair = e.target.value;
      if (st.pair !== 'oa' && !(st.s2 > st.s1)) { st.s1 = 3; st.s2 = 5; }
      syncForm(); solve();
    });
    $('[data-s1]').addEventListener('input', (e) => { st.s1 = TL.parse(e.target.value); solve(); });
    $('[data-s2]').addEventListener('input', (e) => { st.s2 = TL.parse(e.target.value); solve(); });
    $('[data-reset]').addEventListener('click', () => { Object.assign(st, { mode: 'angle', theta: 35, known: 'hyp', len: 10, pair: 'oa', s1: 3, s2: 4, hl: null }); seg.set('angle'); syncForm(); solve(); });
    $('[data-hl]').addEventListener('click', (e) => {
      const b = e.target.closest('[data-h]');
      if (!b) return;
      st.hl = st.hl === b.dataset.h ? null : b.dataset.h;
      root.querySelectorAll('[data-h]').forEach((x) => x.classList.toggle('on', x.dataset.h === st.hl));
      solve();
    });

    function compute() {
      const okLen = (v) => isFinite(v) && v > 0 && v <= 1e6;
      if (st.mode === 'angle') {
        const t = st.theta, L = st.len;
        if (!isFinite(t)) return { err: 'Enter the angle θ as a number of degrees.' };
        if (!(t > 0 && t < 90)) return { err: 'An acute angle of a right triangle must be strictly between 0° and 90°.' };
        if (!okLen(L)) return { err: 'The side length must be a positive number (up to 1,000,000).' };
        const r = d2r(t);
        let o, a, h;
        if (st.known === 'opp') { o = L; h = L / Math.sin(r); a = L / Math.tan(r); }
        else if (st.known === 'adj') { a = L; o = L * Math.tan(r); h = L / Math.cos(r); }
        else { h = L; o = L * Math.sin(r); a = L * Math.cos(r); }
        return { o, a, h, t };
      }
      const p = st.s1, q = st.s2;
      if (!okLen(p) || !okLen(q)) return { err: 'Both side lengths must be positive numbers (up to 1,000,000).' };
      if (st.pair === 'oa') return { o: p, a: q, h: Math.hypot(p, q), t: r2d(Math.atan2(p, q)) };
      if (q <= p) return { err: `No such triangle: the hypotenuse (${TL.fmt(q)}) must be longer than the ${st.pair === 'oh' ? 'opposite' : 'adjacent'} leg (${TL.fmt(p)}).` };
      if (st.pair === 'oh') return { o: p, h: q, a: Math.sqrt(q * q - p * p), t: r2d(Math.asin(p / q)) };
      return { a: p, h: q, o: Math.sqrt(q * q - p * p), t: r2d(Math.acos(p / q)) };
    }

    function steps(T) {
      const t = f(T.t, 4), o = f(T.o), a = f(T.a), h = f(T.h);
      const S = [];
      if (st.mode === 'angle') {
        const L = f(st.len);
        S.push(`Given: $\\theta = ${f(st.theta, 4)}^\\circ$ and the ${{ opp: 'opposite side', adj: 'adjacent side', hyp: 'hypotenuse' }[st.known]} $= ${L}$.`);
        if (st.known === 'hyp') {
          S.push(`SOH: $\\text{opp} = \\text{hyp}\\cdot\\sin\\theta = ${L}\\sin ${t}^\\circ \\approx ${o}$.`);
          S.push(`CAH: $\\text{adj} = \\text{hyp}\\cdot\\cos\\theta = ${L}\\cos ${t}^\\circ \\approx ${a}$.`);
        } else if (st.known === 'opp') {
          S.push(`SOH: $\\sin\\theta = \\dfrac{\\text{opp}}{\\text{hyp}} \\Rightarrow \\text{hyp} = \\dfrac{${L}}{\\sin ${t}^\\circ} \\approx ${h}$.`);
          S.push(`TOA: $\\tan\\theta = \\dfrac{\\text{opp}}{\\text{adj}} \\Rightarrow \\text{adj} = \\dfrac{${L}}{\\tan ${t}^\\circ} \\approx ${a}$.`);
        } else {
          S.push(`TOA: $\\text{opp} = \\text{adj}\\cdot\\tan\\theta = ${L}\\tan ${t}^\\circ \\approx ${o}$.`);
          S.push(`CAH: $\\cos\\theta = \\dfrac{\\text{adj}}{\\text{hyp}} \\Rightarrow \\text{hyp} = \\dfrac{${L}}{\\cos ${t}^\\circ} \\approx ${h}$.`);
        }
        S.push(`Check with Pythagoras: $${o}^2 + ${a}^2 \\approx ${f(T.o * T.o + T.a * T.a, 3)}$ and $${h}^2 \\approx ${f(T.h * T.h, 3)}$. ✓`);
      } else if (st.pair === 'oa') {
        S.push(`Given the two legs: opposite $= ${o}$, adjacent $= ${a}$.`);
        S.push(`Pythagoras: $\\text{hyp} = \\sqrt{${o}^2 + ${a}^2} = \\sqrt{${f(T.o * T.o + T.a * T.a)}} \\approx ${h}$.`);
        S.push(`TOA: $\\tan\\theta = \\dfrac{${o}}{${a}} \\approx ${f(T.o / T.a)}$, so $\\theta = \\arctan(${f(T.o / T.a)}) \\approx ${t}^\\circ$.`);
      } else if (st.pair === 'oh') {
        S.push(`Given: opposite $= ${o}$, hypotenuse $= ${h}$. Valid because ${o} < ${h}.`);
        S.push(`Pythagoras: $\\text{adj} = \\sqrt{${h}^2 - ${o}^2} = \\sqrt{${f(T.h * T.h - T.o * T.o)}} \\approx ${a}$.`);
        S.push(`SOH: $\\sin\\theta = \\dfrac{${o}}{${h}} \\approx ${f(T.o / T.h)}$, so $\\theta = \\arcsin(${f(T.o / T.h)}) \\approx ${t}^\\circ$.`);
      } else {
        S.push(`Given: adjacent $= ${a}$, hypotenuse $= ${h}$. Valid because ${a} < ${h}.`);
        S.push(`Pythagoras: $\\text{opp} = \\sqrt{${h}^2 - ${a}^2} = \\sqrt{${f(T.h * T.h - T.a * T.a)}} \\approx ${o}$.`);
        S.push(`CAH: $\\cos\\theta = \\dfrac{${a}}{${h}} \\approx ${f(T.a / T.h)}$, so $\\theta = \\arccos(${f(T.a / T.h)}) \\approx ${t}^\\circ$.`);
      }
      S.push(`The acute angles are complementary: $\\varphi = 90^\\circ - \\theta \\approx ${f(90 - T.t, 4)}^\\circ$.`);
      S.push(`Ratios: $\\sin\\theta \\approx ${f(T.o / T.h)}$, $\\cos\\theta \\approx ${f(T.a / T.h)}$, $\\tan\\theta \\approx ${f(T.o / T.a)}$.`);
      return S;
    }

    function svg(T) {
      // Scale the triangle into a 420 × 300 viewBox.
      const Wv = 420, Hv = 300, pad = 56;
      const k = Math.min((Wv - 2 * pad) / T.a, (Hv - 2 * pad) / T.o);
      const aw = T.a * k, oh = T.o * k;
      const ox = (Wv - aw) / 2, oy = Hv - (Hv - oh) / 2;
      const A = [ox, oy], C = [ox + aw, oy], B = [ox + aw, oy - oh];
      const col = (side) => {
        const map = { sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj'] };
        if (!st.hl) return { opp: 'var(--c-sin)', adj: 'var(--c-cos)', hyp: 'var(--ink)' }[side];
        return map[st.hl].includes(side) ? (map[st.hl][0] === side ? 'var(--c-sin)' : 'var(--c-cos)') : 'var(--line-2)';
      };
      const wid = (side) => (st.hl && { sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj'] }[st.hl].includes(side) ? 5 : 3.2);
      const arcR = Math.min(46, aw * 0.4, 60);
      const tr = d2r(T.t);
      const sq = Math.min(16, aw * 0.25, oh * 0.25);
      const hypMid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const nx = -Math.sin(tr), ny = -Math.cos(tr); // outward normal (up-left) of hypotenuse in screen coords
      const known = (side) => (st.mode === 'angle' ? st.known === side : { oa: ['opp', 'adj'], oh: ['opp', 'hyp'], ah: ['adj', 'hyp'] }[st.pair].includes(side));
      const lab = (side, v) => `${{ opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse' }[side]} = ${TL.fmt(v, 3)}${known(side) ? ' (given)' : ''}`;
      return `<svg viewBox="0 0 ${Wv} ${Hv}" role="img" aria-label="Right triangle with angle ${TL.fmt(T.t, 2)} degrees, opposite ${TL.fmt(T.o, 3)}, adjacent ${TL.fmt(T.a, 3)}, hypotenuse ${TL.fmt(T.h, 3)}">
        <polygon points="${A} ${C} ${B}" fill="var(--blue)" fill-opacity=".07"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${col('adj')}" stroke-width="${wid('adj')}" stroke-linecap="round"/>
        <line x1="${C[0]}" y1="${C[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${col('opp')}" stroke-width="${wid('opp')}" stroke-linecap="round"/>
        <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${col('hyp')}" stroke-width="${wid('hyp')}" stroke-linecap="round"/>
        <path d="M${C[0] - sq} ${C[1]} V${C[1] - sq} H${C[0]}" fill="none" stroke="var(--ink-2)" stroke-width="1.4"/>
        <path d="M${A[0] + arcR} ${A[1]} A${arcR} ${arcR} 0 0 0 ${A[0] + arcR * Math.cos(tr)} ${A[1] - arcR * Math.sin(tr)}" fill="none" stroke="var(--blue)" stroke-width="2"/>
        <text x="${A[0] + (arcR + 14) * Math.cos(tr / 2)}" y="${A[1] - (arcR + 14) * Math.sin(tr / 2) + 5}" fill="var(--blue)" font-style="italic" font-weight="600">θ = ${TL.fmt(T.t, 2)}°</text>
        <text x="${B[0] - 8}" y="${B[1] + 30}" text-anchor="end" fill="var(--muted)" font-size="12">${TL.fmt(90 - T.t, 2)}°</text>
        <text x="${(A[0] + C[0]) / 2}" y="${A[1] + 22}" text-anchor="middle" class="lbl-k" fill="${col('adj')}" style="fill:${col('adj') === 'var(--line-2)' ? 'var(--muted)' : col('adj')}">${lab('adj', T.a)}</text>
        <text x="${C[0] + 10}" y="${(C[1] + B[1]) / 2}" class="lbl-k" transform="rotate(90 ${C[0] + 10} ${(C[1] + B[1]) / 2})" text-anchor="middle" style="fill:${col('opp') === 'var(--line-2)' ? 'var(--muted)' : col('opp')}">${lab('opp', T.o)}</text>
        <text x="${hypMid[0] + nx * 14}" y="${hypMid[1] + ny * 14}" class="lbl-k" text-anchor="middle" transform="rotate(${-T.t} ${hypMid[0] + nx * 14} ${hypMid[1] + ny * 14})" style="fill:${col('hyp') === 'var(--line-2)' ? 'var(--muted)' : col('hyp')}">${lab('hyp', T.h)}</text>
        <g font-size="12" fill="var(--muted)"><text x="${A[0] - 14}" y="${A[1] + 4}">A</text><text x="${C[0] + 6}" y="${C[1] + 16}">C</text><text x="${B[0] + 6}" y="${B[1] - 4}">B</text></g>
      </svg>`;
    }

    function solve() {
      const T = compute();
      const errBox = $('[data-err]');
      if (T.err) {
        errBox.innerHTML = `<div class="error-box">${TL.esc(T.err)}</div>`;
        root.querySelectorAll('input[type=text]').forEach((i) => i.classList.remove('invalid'));
        return;
      }
      errBox.innerHTML = '';
      $('[data-svg]').innerHTML = svg(T);
      $('[data-read]').innerHTML = `
        <div class="r"><div class="k">θ</div><div class="v">${TL.fmt(T.t, 3)}°</div><div class="d">other angle ${TL.fmt(90 - T.t, 3)}°</div></div>
        <div class="r sin"><div class="k">Opposite</div><div class="v">${TL.fmt(T.o, 4)}</div></div>
        <div class="r cos"><div class="k">Adjacent</div><div class="v">${TL.fmt(T.a, 4)}</div></div>
        <div class="r"><div class="k">Hypotenuse</div><div class="v">${TL.fmt(T.h, 4)}</div></div>
        <div class="r"><div class="k">sin θ</div><div class="v">${TL.fmt(T.o / T.h, 4)}</div></div>
        <div class="r"><div class="k">cos θ</div><div class="v">${TL.fmt(T.a / T.h, 4)}</div></div>
        <div class="r"><div class="k">tan θ</div><div class="v">${TL.fmt(T.o / T.a, 4)}</div></div>
        <div class="r"><div class="k">Area · Perimeter</div><div class="v" style="font-size:14px">${TL.fmt((T.o * T.a) / 2, 3)} · ${TL.fmt(T.o + T.a + T.h, 3)}</div></div>`;
      const stepsEl = $('[data-steps]');
      if (stepsEl) stepsEl.innerHTML = steps(T).map((s) => `<li><div>${TL.md(s)}</div></li>`).join('');
      const soh = $('[data-soh]');
      if (soh) soh.innerHTML = TL.md(`
        <p><strong style="color:var(--c-sin)">SOH</strong> $\\quad\\sin\\theta = \\dfrac{\\text{opp}}{\\text{hyp}} = \\dfrac{${f(T.o, 3)}}{${f(T.h, 3)}} \\approx ${f(T.o / T.h)}$</p>
        <p><strong style="color:var(--c-cos)">CAH</strong> $\\quad\\cos\\theta = \\dfrac{\\text{adj}}{\\text{hyp}} = \\dfrac{${f(T.a, 3)}}{${f(T.h, 3)}} \\approx ${f(T.a / T.h)}$</p>
        <p><strong style="color:var(--c-tan)">TOA</strong> $\\quad\\tan\\theta = \\dfrac{\\text{opp}}{\\text{adj}} = \\dfrac{${f(T.o, 3)}}{${f(T.a, 3)}} \\approx ${f(T.o / T.a)}$</p>
        <p class="note">Use the Highlight buttons above the diagram to see which two sides each ratio uses. Change the size of the triangle without changing θ: the ratios stay the same.</p>`);
    }

    // Pythagorean calculator
    const py = $('[data-py]');
    if (py) {
      const go = () => {
        const g = (s) => { const v = $(s).value.trim(); return v === '' ? null : TL.parse(v); };
        const a = g('[data-pa]'), b = g('[data-pb]'), c = g('[data-pc]');
        const outEl = $('[data-pyout]');
        const blanks = [a, b, c].filter((v) => v === null).length;
        const bad = [a, b, c].some((v) => v !== null && !(isFinite(v) && v > 0));
        if (bad) { outEl.innerHTML = '<div class="error-box">Side lengths must be positive numbers.</div>'; return; }
        if (blanks !== 1) { outEl.innerHTML = '<div class="error-box">Leave exactly one of the three boxes blank.</div>'; return; }
        let html;
        if (c === null) {
          const r = Math.hypot(a, b);
          html = `$c = \\sqrt{a^2 + b^2} = \\sqrt{${f(a)}^2 + ${f(b)}^2} = \\sqrt{${f(a * a + b * b)}} \\approx ${f(r)}$`;
        } else {
          const leg = a === null ? b : a, name = a === null ? 'a' : 'b';
          if (!(c > leg)) { outEl.innerHTML = '<div class="error-box">The hypotenuse must be longer than each leg.</div>'; return; }
          const r = Math.sqrt(c * c - leg * leg);
          html = `$${name} = \\sqrt{c^2 - ${name === 'a' ? 'b' : 'a'}^2} = \\sqrt{${f(c)}^2 - ${f(leg)}^2} = \\sqrt{${f(c * c - leg * leg)}} \\approx ${f(r)}$`;
        }
        outEl.innerHTML = `<div class="answer">${TL.md(html)}</div>`;
      };
      $('[data-pygo]').addEventListener('click', go);
      py.addEventListener('submit', (e) => { e.preventDefault(); go(); });
      $('[data-pyclr]').addEventListener('click', () => { ['[data-pa]', '[data-pb]', '[data-pc]'].forEach((s) => ($(s).value = '')); $('[data-pyout]').innerHTML = ''; });
      go();
    }

    syncForm();
    solve();
    return {
      set(o) { Object.assign(st, o); seg.set(st.mode); syncForm(); solve(); },
      destroy() {}
    };
  };

  lab.experiments = [
    { id: 'rt1', title: 'The 30-60-90 triangle', steps: ['Choose “An angle and a side”.', 'Set θ = 30° and make the known side the hypotenuse, with length 10.'],
      question: 'How long is the side opposite θ?', type: 'num', answer: 5, setup: (a) => a.set({ mode: 'angle', theta: 30, known: 'hyp', len: 10 }),
      explain: 'opp $= 10\\sin 30^\\circ = 5$. In every 30-60-90 triangle the shortest side is half the hypotenuse.' },
    { id: 'rt2', title: 'Ratios do not depend on size', steps: ['Set θ = 35° with hypotenuse 4 and read sin θ.', 'Change the hypotenuse to 20. Does sin θ change?'],
      question: 'What is sin θ for θ = 35°, whatever the size? (4 decimals)', type: 'num', answer: Math.sin(d2r(35)), tol: 0.002, setup: (a) => a.set({ mode: 'angle', theta: 35, known: 'hyp', len: 4 }),
      explain: 'All right triangles with a 35° angle are similar, so $\\sin 35^\\circ \\approx 0.5736$ every time.' },
    { id: 'rt3', title: 'A Pythagorean triple', steps: ['Choose “Two sides” and the pair opposite and adjacent.', 'Enter legs 3 and 4.'],
      question: 'How long is the hypotenuse?', type: 'num', answer: 5, setup: (a) => a.set({ mode: 'sides', pair: 'oa', s1: 3, s2: 4 }),
      explain: '$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$, the smallest Pythagorean triple.' },
    { id: 'rt4', title: 'Complementary angles', steps: ['Set θ = 25° with any side.', 'Read the other acute angle and compare sin θ with the cosine of the other angle.'],
      question: 'What is the other acute angle (degrees)?', type: 'num', answer: 65, setup: (a) => a.set({ mode: 'angle', theta: 25, known: 'adj', len: 8 }),
      explain: 'The acute angles add to 90°, so the other is 65°, and $\\sin 25^\\circ = \\cos 65^\\circ$ because the side opposite 25° is adjacent to 65°.' },
    { id: 'rt5', title: 'An impossible triangle', steps: ['Choose “Two sides” with opposite and hypotenuse.', 'Enter opposite 12 and hypotenuse 10.'],
      question: 'What does the laboratory report?', type: 'mcq', options: ['θ ≈ 50°', 'No triangle: a leg must be shorter than the hypotenuse', 'θ = 90°', 'The adjacent side is 2'], answer: 1,
      setup: (a) => a.set({ mode: 'sides', pair: 'oh', s1: 12, s2: 10 }),
      explain: 'This would need $\\sin\\theta = \\tfrac{12}{10} > 1$, which is impossible. The hypotenuse is always the longest side.' }
  ];
})();
