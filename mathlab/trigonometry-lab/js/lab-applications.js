/* Laboratory 6: Real-World Applications */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs.applications;
  const d2r = TL.deg2rad, r2d = TL.rad2deg, PI = Math.PI;
  const F = (v, n = 2) => TL.fmtTex(v, n);
  const T = (v, n = 2) => TL.fmt(v, n);
  const G = 9.81;

  // Fit a list of points into a box; returns a mapper.
  function fitter(pts, W, H, pad) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * pad) / Math.max(x1 - x0, 1e-9), (H - 2 * pad) / Math.max(y1 - y0, 1e-9));
    const ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2;
    return (p) => [ox + (p[0] - x0) * k, H - (oy + (p[1] - y0) * k)];
  }
  const arcPath = (c, r, a0, a1) => { // math angles (deg), screen coords (y down)
    const p = (a) => [c[0] + r * Math.cos(d2r(a)), c[1] - r * Math.sin(d2r(a))];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0} ${y0} A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${x1} ${y1}`;
  };
  const person = (x, y, s = 1) => `<g stroke="var(--ink-2)" stroke-width="2" fill="none"><circle cx="${x}" cy="${y - 34 * s}" r="${5 * s}" fill="var(--ink-2)"/><line x1="${x}" y1="${y - 29 * s}" x2="${x}" y2="${y - 12 * s}"/><line x1="${x}" y1="${y - 12 * s}" x2="${x - 5 * s}" y2="${y}"/><line x1="${x}" y1="${y - 12 * s}" x2="${x + 5 * s}" y2="${y}"/></g>`;
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${o.anchor ? `text-anchor="${o.anchor}"` : ''} ${o.col ? `style="fill:${o.col}"` : ''} ${o.cls ? `class="${o.cls}"` : ''}>${s}</text>`;

  const S = [
    /* ---------------- Height and distance ---------------- */
    { id: 'building', cat: 'Height and distance', title: 'Height of a building',
      scenario: 'A surveyor stands on level ground at a measured distance from the base of a building and uses a clinometer to measure the angle of elevation to the roof line.',
      assumptions: ['The ground between surveyor and building is level.', 'The building wall is vertical.', 'The angle is measured from the surveyor’s eye height.'],
      inputs: [{ k: 'd', label: 'Distance to the base', unit: 'm', v: 40 }, { k: 'a', label: 'Angle of elevation', unit: '°', v: 52 }, { k: 'e', label: 'Eye height', unit: 'm', v: 1.6 }],
      validate: (v) => (!(v.d > 0) ? 'Distance must be positive.' : !(v.a > 0 && v.a < 90) ? 'The angle of elevation must be between 0° and 90°.' : !(v.e >= 0) ? 'Eye height cannot be negative.' : null),
      model: 'h = e + d\\tan\\alpha',
      solve: (v) => {
        const x = v.d * Math.tan(d2r(v.a)), h = x + v.e;
        return { steps: [
          `The line of sight, the horizontal at eye level and the wall form a right triangle with angle $\\alpha = ${F(v.a, 1)}^\\circ$ at the eye.`,
          `The side opposite $\\alpha$ is the height above eye level, $x$; the adjacent side is $d = ${F(v.d)}$ m. TOA: $\\tan\\alpha = \\dfrac{x}{d}$.`,
          `$x = ${F(v.d)}\\tan ${F(v.a, 1)}^\\circ \\approx ${F(v.d)} \\times ${F(Math.tan(d2r(v.a)), 4)} \\approx ${F(x)}$ m.`,
          `Add the eye height: $h = ${F(x)} + ${F(v.e)} \\approx ${F(h)}$ m.`],
          answer: `The building is about <strong>${T(h)} m</strong> tall.` };
      },
      diagram: (v) => {
        const x = v.d * Math.tan(d2r(v.a)), h = x + v.e;
        const m = fitter([[0, 0], [v.d, 0], [v.d, h], [-0.12 * v.d, 0]], 480, 260, 34);
        const O = m([0, 0]), E = m([0, v.e]), B = m([v.d, 0]), Tp = m([v.d, h]), H = m([v.d, v.e]);
        return `<svg viewBox="0 0 480 260">
          <line x1="10" y1="${O[1]}" x2="470" y2="${O[1]}" stroke="var(--ink-2)" stroke-width="2"/>
          <rect x="${B[0]}" y="${Tp[1]}" width="46" height="${O[1] - Tp[1]}" fill="var(--blue)" fill-opacity=".15" stroke="var(--blue)"/>
          ${person(O[0], O[1], Math.max(0.7, (O[1] - E[1]) / 36))}
          <line x1="${E[0]}" y1="${E[1]}" x2="${Tp[0]}" y2="${Tp[1]}" stroke="var(--c-sin)" stroke-width="2" stroke-dasharray="6 4"/>
          <line x1="${E[0]}" y1="${E[1]}" x2="${H[0]}" y2="${H[1]}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="3 4"/>
          <path d="${arcPath(E, 44, 0, v.a)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(E[0] + 50, E[1] - 8, `α = ${T(v.a, 1)}°`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt((O[0] + B[0]) / 2, O[1] + 20, `d = ${T(v.d)} m`, { anchor: 'middle' })}
          ${txt(B[0] + 54, (Tp[1] + O[1]) / 2, `h ≈ ${T(h)} m`, { cls: 'lbl-k' })}
        </svg>`;
      } },
    { id: 'tree', cat: 'Height and distance', title: 'Height of a tree (two-angle method)',
      scenario: 'The base of a tree cannot be reached because of a river, so its distance is unknown. A student measures the angle of elevation to the top, walks straight towards the tree a known distance, and measures again.',
      assumptions: ['Both measurements are taken on level ground along a straight line to the tree.', 'The tree is vertical.', 'Both angles are measured at the same eye height.'],
      inputs: [{ k: 'a1', label: 'First angle α₁ (farther)', unit: '°', v: 28 }, { k: 'a2', label: 'Second angle α₂ (nearer)', unit: '°', v: 41 }, { k: 'w', label: 'Distance walked', unit: 'm', v: 15 }, { k: 'e', label: 'Eye height', unit: 'm', v: 1.5 }],
      validate: (v) => (!(v.a1 > 0 && v.a2 < 90) ? 'Angles must be between 0° and 90°.' : !(v.a2 > v.a1) ? 'Walking closer must increase the angle: α₂ must be larger than α₁.' : !(v.w > 0) ? 'The distance walked must be positive.' : !(v.e >= 0) ? 'Eye height cannot be negative.' : null),
      model: 'x = \\dfrac{w\\tan\\alpha_1\\tan\\alpha_2}{\\tan\\alpha_2 - \\tan\\alpha_1},\\quad h = x + e',
      solve: (v) => {
        const t1 = Math.tan(d2r(v.a1)), t2 = Math.tan(d2r(v.a2));
        const x = (v.w * t1 * t2) / (t2 - t1), dn = x / t2;
        return { steps: [
          `Let $x$ be the height above eye level and $D$ the distance from the nearer point. Two right triangles share the side $x$.`,
          `Nearer: $x = D\\tan\\alpha_2$. Farther: $x = (D + w)\\tan\\alpha_1$.`,
          `Equate and solve for $D$: $D(\\tan\\alpha_2 - \\tan\\alpha_1) = w\\tan\\alpha_1$, so $D = \\dfrac{${F(v.w)}\\times ${F(t1, 4)}}{${F(t2, 4)} - ${F(t1, 4)}} \\approx ${F(dn)}$ m.`,
          `$x = D\\tan\\alpha_2 \\approx ${F(dn)} \\times ${F(t2, 4)} \\approx ${F(x)}$ m.`,
          `Add the eye height: $h = ${F(x)} + ${F(v.e)} \\approx ${F(x + v.e)}$ m.`],
          answer: `The tree is about <strong>${T(x + v.e)} m</strong> tall, and its base is about <strong>${T(dn)} m</strong> from the second position.` };
      },
      diagram: (v) => {
        const t1 = Math.tan(d2r(v.a1)), t2 = Math.tan(d2r(v.a2));
        const x = (v.w * t1 * t2) / (t2 - t1), dn = x / t2, h = x + v.e;
        const m = fitter([[0, 0], [v.w + dn, 0], [v.w + dn, h]], 480, 260, 36);
        const P1 = m([0, v.e]), P2 = m([v.w, v.e]), Tp = m([v.w + dn, h]), B = m([v.w + dn, 0]), G0 = m([0, 0]), G1 = m([v.w, 0]);
        return `<svg viewBox="0 0 480 260">
          <line x1="10" y1="${B[1]}" x2="470" y2="${B[1]}" stroke="var(--ink-2)" stroke-width="2"/>
          <line x1="${B[0]}" y1="${B[1]}" x2="${Tp[0]}" y2="${Tp[1]}" stroke="#7a5a2f" stroke-width="5"/>
          <circle cx="${Tp[0]}" cy="${Tp[1] + 14}" r="22" fill="var(--c-tan)" opacity=".35"/>
          ${person(G0[0], G0[1], 0.8)}${person(G1[0], G1[1], 0.8)}
          <line x1="${P1[0]}" y1="${P1[1]}" x2="${Tp[0]}" y2="${Tp[1]}" stroke="var(--c-sin)" stroke-width="1.8" stroke-dasharray="6 4"/>
          <line x1="${P2[0]}" y1="${P2[1]}" x2="${Tp[0]}" y2="${Tp[1]}" stroke="var(--c-cos)" stroke-width="1.8" stroke-dasharray="6 4"/>
          <path d="${arcPath(P1, 36, 0, v.a1)}" fill="none" stroke="var(--c-sin)" stroke-width="2"/>
          <path d="${arcPath(P2, 30, 0, v.a2)}" fill="none" stroke="var(--c-cos)" stroke-width="2"/>
          ${txt(P1[0] + 40, P1[1] - 4, `${T(v.a1, 1)}°`, { col: 'var(--c-sin)' })}${txt(P2[0] + 34, P2[1] - 4, `${T(v.a2, 1)}°`, { col: 'var(--c-cos)' })}
          ${txt((G0[0] + G1[0]) / 2, G0[1] + 20, `w = ${T(v.w)} m`, { anchor: 'middle' })}
          ${txt(Tp[0] - 8, (Tp[1] + B[1]) / 2, `h ≈ ${T(h)} m`, { anchor: 'end', cls: 'lbl-k' })}
        </svg>`;
      } },
    { id: 'lighthouse', cat: 'Height and distance', title: 'Distance to a boat from a lighthouse',
      scenario: 'A keeper at the top of a lighthouse sees a boat and measures the angle of depression to it. The height of the lamp above sea level is known.',
      assumptions: ['The sea surface is flat (curvature of the Earth is ignored, reasonable within a few kilometres).', 'The angle of depression equals the angle of elevation from the boat (alternate angles).'],
      inputs: [{ k: 'H', label: 'Height above sea level', unit: 'm', v: 45 }, { k: 'dep', label: 'Angle of depression', unit: '°', v: 8 }],
      validate: (v) => (!(v.H > 0) ? 'Height must be positive.' : !(v.dep > 0 && v.dep < 90) ? 'The angle of depression must be between 0° and 90°.' : null),
      model: 'd = \\dfrac{H}{\\tan\\delta}',
      solve: (v) => {
        const d = v.H / Math.tan(d2r(v.dep));
        return { steps: [
          `The horizontal through the lamp is parallel to the sea, so the angle of elevation from the boat equals $\\delta = ${F(v.dep, 1)}^\\circ$.`,
          `In the right triangle, $H$ is opposite $\\delta$ (at the boat) and $d$ is adjacent: $\\tan\\delta = \\dfrac{H}{d}$.`,
          `$d = \\dfrac{${F(v.H)}}{\\tan ${F(v.dep, 1)}^\\circ} \\approx \\dfrac{${F(v.H)}}{${F(Math.tan(d2r(v.dep)), 4)}} \\approx ${F(d)}$ m.`,
          `Line-of-sight distance: $\\sqrt{H^2 + d^2} \\approx ${F(Math.hypot(v.H, d))}$ m.`],
          answer: `The boat is about <strong>${T(d)} m</strong> (${T(d / 1000, 3)} km) from the base of the lighthouse.` };
      },
      diagram: (v) => {
        const d = v.H / Math.tan(d2r(v.dep));
        const m = fitter([[0, 0], [d, 0], [0, v.H], [d * 1.05, 0]], 480, 240, 34);
        const B = m([0, 0]), L = m([0, v.H]), Bt = m([d, 0]);
        return `<svg viewBox="0 0 480 240">
          <rect x="0" y="${B[1]}" width="480" height="${240 - B[1]}" fill="var(--c-cos)" opacity=".12"/>
          <line x1="0" y1="${B[1]}" x2="480" y2="${B[1]}" stroke="var(--c-cos)" stroke-width="2"/>
          <path d="M${B[0] - 10} ${B[1]} L${L[0] - 5} ${L[1]} H${L[0] + 5} L${B[0] + 10} ${B[1]} Z" fill="var(--paper)" stroke="var(--ink-2)" stroke-width="2"/>
          <circle cx="${L[0]}" cy="${L[1]}" r="5" fill="var(--c-5)"/>
          <path d="M${Bt[0] - 14} ${Bt[1] - 6} H${Bt[0] + 14} L${Bt[0] + 8} ${Bt[1]} H${Bt[0] - 8} Z" fill="var(--ink-2)"/>
          <line x1="${L[0]}" y1="${L[1]}" x2="${Math.min(470, L[0] + 260)}" y2="${L[1]}" stroke="var(--muted)" stroke-dasharray="3 4"/>
          <line x1="${L[0]}" y1="${L[1]}" x2="${Bt[0]}" y2="${Bt[1] - 6}" stroke="var(--c-sin)" stroke-width="1.8" stroke-dasharray="6 4"/>
          <path d="${arcPath(L, 60, 0, -v.dep)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(L[0] + 66, L[1] + 14, `δ = ${T(v.dep, 1)}°`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt(L[0] - 14, (L[1] + B[1]) / 2, `H = ${T(v.H)} m`, { anchor: 'end' })}
          ${txt((B[0] + Bt[0]) / 2, B[1] + 18, `d ≈ ${T(d)} m`, { anchor: 'middle', cls: 'lbl-k' })}
        </svg>`;
      } },

    /* ---------------- Engineering ---------------- */
    { id: 'ramp', cat: 'Engineering', title: 'Designing an access ramp',
      scenario: 'A ramp must climb from a path to a doorway. Accessibility guidance in many countries (for example the US ADA standard) limits a ramp’s slope to 1:12, i.e. 1 unit of rise per 12 units of horizontal run.',
      assumptions: ['The ramp is a straight inclined plane with no landings.', 'Rise and run are measured horizontally and vertically.', 'The 1:12 limit is used as the design criterion; local codes may differ.'],
      inputs: [{ k: 'rise', label: 'Rise (height to climb)', unit: 'm', v: 0.6 }, { k: 'run', label: 'Horizontal run available', unit: 'm', v: 6 }],
      validate: (v) => (!(v.rise > 0) ? 'Rise must be positive.' : !(v.run > 0) ? 'Run must be positive.' : null),
      model: '\\theta = \\arctan\\dfrac{\\text{rise}}{\\text{run}},\\quad L = \\sqrt{\\text{rise}^2 + \\text{run}^2}',
      solve: (v) => {
        const th = r2d(Math.atan(v.rise / v.run)), L = Math.hypot(v.rise, v.run), lim = r2d(Math.atan(1 / 12)), need = 12 * v.rise;
        const ok = v.rise / v.run <= 1 / 12 + 1e-12;
        return { steps: [
          `Slope (rise over run): $\\dfrac{${F(v.rise)}}{${F(v.run)}} \\approx ${F(v.rise / v.run, 4)}$, i.e. about 1 : ${F(v.run / v.rise, 1)}.`,
          `Angle of the ramp: $\\theta = \\arctan(${F(v.rise / v.run, 4)}) \\approx ${F(th)}^\\circ$.`,
          `Length of the ramp surface (Pythagoras): $L = \\sqrt{${F(v.rise)}^2 + ${F(v.run)}^2} \\approx ${F(L)}$ m.`,
          `The 1:12 limit corresponds to $\\arctan\\tfrac{1}{12} \\approx ${F(lim)}^\\circ$. ${ok ? 'This ramp meets it.' : `This ramp is too steep; a run of at least $12 \\times ${F(v.rise)} = ${F(need)}$ m is needed.`}`],
          answer: `Angle ≈ <strong>${T(th)}°</strong>, surface length ≈ <strong>${T(L)} m</strong>. ${ok ? '✓ Within the 1:12 guideline.' : `✗ Too steep: use a run of at least ${T(need)} m.`}` };
      },
      diagram: (v) => {
        const m = fitter([[0, 0], [v.run, 0], [v.run, v.rise], [v.run, Math.max(v.rise, v.run * 0.25)]], 480, 220, 36);
        const A = m([0, 0]), B = m([v.run, 0]), C = m([v.run, v.rise]);
        const th = r2d(Math.atan(v.rise / v.run));
        return `<svg viewBox="0 0 480 220">
          <polygon points="${A} ${B} ${C}" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="2"/>
          <rect x="${C[0]}" y="${C[1] - 60}" width="40" height="${B[1] - C[1] + 60}" fill="var(--line)" stroke="var(--ink-2)"/>
          <rect x="${C[0] + 8}" y="${C[1] - 52}" width="22" height="52" fill="var(--paper)" stroke="var(--ink-2)"/>
          <path d="${arcPath(A, 50, 0, th)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(A[0] + 56, A[1] - 6, `θ ≈ ${T(th)}°`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt((A[0] + B[0]) / 2, A[1] + 18, `run = ${T(v.run)} m`, { anchor: 'middle' })}
          ${txt(B[0] - 6, (B[1] + C[1]) / 2 + 4, `rise ${T(v.rise)} m`, { anchor: 'end' })}
        </svg>`;
      } },
    { id: 'incline', cat: 'Engineering', title: 'Forces on an inclined surface',
      scenario: 'A crate rests on a loading ramp. To size the brake or friction needed, an engineer resolves the crate’s weight into components along and perpendicular to the ramp.',
      assumptions: ['g = 9.81 m/s².', 'The crate is treated as a particle; the ramp is a flat plane.', 'Only gravity is resolved here (no friction or applied force).'],
      inputs: [{ k: 'm', label: 'Mass of the crate', unit: 'kg', v: 80 }, { k: 'th', label: 'Incline angle θ', unit: '°', v: 20 }],
      validate: (v) => (!(v.m > 0) ? 'Mass must be positive.' : !(v.th >= 0 && v.th < 90) ? 'The incline angle must be at least 0° and less than 90°.' : null),
      model: 'W = mg,\\quad W_{\\parallel} = W\\sin\\theta,\\quad W_{\\perp} = W\\cos\\theta',
      solve: (v) => {
        const W = v.m * G, par = W * Math.sin(d2r(v.th)), per = W * Math.cos(d2r(v.th));
        return { steps: [
          `Weight: $W = mg = ${F(v.m)} \\times 9.81 \\approx ${F(W)}$ N, acting vertically downward.`,
          `The angle between the weight and the normal to the ramp equals the incline angle $\\theta = ${F(v.th, 1)}^\\circ$ (their sides are mutually perpendicular).`,
          `Component down the slope: $W_{\\parallel} = W\\sin\\theta \\approx ${F(W)} \\times ${F(Math.sin(d2r(v.th)), 4)} \\approx ${F(par)}$ N.`,
          `Component into the ramp: $W_{\\perp} = W\\cos\\theta \\approx ${F(W)} \\times ${F(Math.cos(d2r(v.th)), 4)} \\approx ${F(per)}$ N.`,
          `Check: $\\sqrt{W_{\\parallel}^2 + W_{\\perp}^2} \\approx ${F(Math.hypot(par, per))}$ N $= W$. ✓ To hold the crate, friction or a brake must supply ${F(par)} N up the slope.`],
          answer: `Along the slope ≈ <strong>${T(par)} N</strong>; perpendicular to it ≈ <strong>${T(per)} N</strong>.` };
      },
      diagram: (v) => {
        const th = d2r(v.th);
        const A = [40, 200], L = Math.min(380, 170 / Math.max(Math.tan(th), 1e-9)), B = [A[0] + L, 200], C = [A[0] + L, 200 - L * Math.tan(th)];
        const ang = Math.atan2(B[1] - C[1], B[0] - A[0]);
        const mid = [A[0] + (C[0] - A[0]) * 0.55, A[1] + (C[1] - A[1]) * 0.55];
        const ux = Math.cos(ang), uy = -Math.sin(ang); // up-slope (screen)
        const nx = -Math.sin(ang), ny = -Math.cos(ang); // outward normal
        const box = [mid[0] + nx * 20, mid[1] + ny * 20];
        const len = 80, par = len * Math.sin(ang), per = len * Math.cos(ang);
        const arrow = (x1, y1, x2, y2, col) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" marker-end="url(#ah-${col.replace(/\W/g, '')})"/>`;
        const mk = (col) => `<marker id="ah-${col.replace(/\W/g, '')}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${col}"/></marker>`;
        return `<svg viewBox="0 0 480 230"><defs>${mk('var(--ink)')}${mk('var(--c-sin)')}${mk('var(--c-cos)')}</defs>
          <polygon points="${A} ${B} ${C}" fill="var(--line)" stroke="var(--ink-2)" stroke-width="2"/>
          <g transform="rotate(${-r2d(ang)} ${box[0]} ${box[1]})"><rect x="${box[0] - 20}" y="${box[1] - 20}" width="40" height="40" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)"/></g>
          ${arrow(box[0], box[1], box[0], box[1] + len, 'var(--ink)')}
          ${arrow(box[0], box[1], box[0] - ux * par, box[1] - uy * par, 'var(--c-sin)')}
          ${arrow(box[0], box[1], box[0] - nx * per, box[1] - ny * per, 'var(--c-cos)')}
          <path d="${arcPath(A, 60, 0, r2d(ang))}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(A[0] + 66, A[1] - 6, `θ = ${T(v.th, 1)}°`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt(box[0] + 6, box[1] + len + 2, 'W', { cls: 'lbl-k' })}
          ${txt(box[0] - ux * par - 6, box[1] - uy * par + 16, 'W sin θ', { anchor: 'end', col: 'var(--c-sin)', cls: 'lbl-k' })}
          ${txt(box[0] - nx * per + 6, box[1] - ny * per + 16, 'W cos θ', { col: 'var(--c-cos)', cls: 'lbl-k' })}
        </svg>`;
      } },
    { id: 'components', cat: 'Engineering', title: 'Resolving a force into components',
      scenario: 'A cable pulls on an anchor bolt with a known tension at an angle above the horizontal. The bolt’s horizontal (shear) and vertical (pull-out) loads are the components of the tension.',
      assumptions: ['The force acts in a vertical plane.', 'The angle is measured from the positive horizontal direction (anticlockwise).'],
      inputs: [{ k: 'F', label: 'Force magnitude', unit: 'N', v: 1200 }, { k: 'th', label: 'Direction angle θ', unit: '°', v: 35 }],
      validate: (v) => (!(v.F > 0) ? 'The magnitude must be positive.' : !(v.th >= -360 && v.th <= 360) ? 'Use an angle between −360° and 360°.' : null),
      model: 'F_x = F\\cos\\theta,\\quad F_y = F\\sin\\theta',
      solve: (v) => {
        const fx = v.F * Math.cos(d2r(v.th)), fy = v.F * Math.sin(d2r(v.th));
        return { steps: [
          `Place the force with its tail at the origin. Its tip is at $F(\\cos\\theta, \\sin\\theta)$: the unit circle scaled by $F$.`,
          `$F_x = ${F(v.F)}\\cos ${F(v.th, 1)}^\\circ \\approx ${F(fx)}$ N.`,
          `$F_y = ${F(v.F)}\\sin ${F(v.th, 1)}^\\circ \\approx ${F(fy)}$ N.`,
          `Check: $\\sqrt{F_x^2 + F_y^2} \\approx ${F(Math.hypot(fx, fy))}$ N. ✓ Signs show direction: ${fx >= 0 ? 'right' : 'left'} and ${fy >= 0 ? 'up' : 'down'}.`],
          answer: `Horizontal component ≈ <strong>${T(fx)} N</strong>, vertical component ≈ <strong>${T(fy)} N</strong>.` };
      },
      diagram: (v) => {
        const O = [240, 125], R = 95, th = d2r(v.th);
        const P = [O[0] + R * Math.cos(th), O[1] - R * Math.sin(th)];
        return `<svg viewBox="0 0 480 250"><defs><marker id="ahF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)"/></marker></defs>
          <line x1="60" y1="${O[1]}" x2="420" y2="${O[1]}" stroke="var(--axis)"/><line x1="${O[0]}" y1="10" x2="${O[0]}" y2="240" stroke="var(--axis)"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${O[1]}" stroke="var(--c-cos)" stroke-width="4"/>
          <line x1="${P[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="var(--c-sin)" stroke-width="4"/>
          <line x1="${O[0]}" y1="${O[1]}" x2="${P[0]}" y2="${P[1]}" stroke="var(--ink)" stroke-width="3" marker-end="url(#ahF)"/>
          <path d="${arcPath(O, 30, 0, v.th)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(O[0] + 34 * Math.cos(th / 2) + 4, O[1] - 34 * Math.sin(th / 2), `θ`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt((O[0] + P[0]) / 2, O[1] + (Math.sin(th) >= 0 ? 18 : -8), 'Fx', { anchor: 'middle', col: 'var(--c-cos)', cls: 'lbl-k' })}
          ${txt(P[0] + (Math.cos(th) >= 0 ? 8 : -8), (O[1] + P[1]) / 2, 'Fy', { anchor: Math.cos(th) >= 0 ? 'start' : 'end', col: 'var(--c-sin)', cls: 'lbl-k' })}
          ${txt(P[0] + 8, P[1] - 6, `F = ${T(v.F, 0)} N`, { cls: 'lbl-k' })}
        </svg>`;
      } },
    { id: 'roof', cat: 'Engineering', title: 'Roof rafter length (structural geometry)',
      scenario: 'A symmetric gable roof spans a building of known width. The roof pitch (angle) is chosen for drainage. Each rafter runs from the wall plate to the ridge, plus a short overhang (eave).',
      assumptions: ['The roof is symmetric, so each rafter covers half the span.', 'Rafter thickness and ridge board width are ignored.'],
      inputs: [{ k: 'span', label: 'Building span (width)', unit: 'm', v: 9 }, { k: 'p', label: 'Roof pitch', unit: '°', v: 30 }, { k: 'o', label: 'Eave overhang (along rafter)', unit: 'm', v: 0.5 }],
      validate: (v) => (!(v.span > 0) ? 'Span must be positive.' : !(v.p > 0 && v.p < 80) ? 'Pitch must be between 0° and 80°.' : !(v.o >= 0) ? 'Overhang cannot be negative.' : null),
      model: 'L = \\dfrac{\\text{span}/2}{\\cos p} + o,\\quad \\text{rise} = \\dfrac{\\text{span}}{2}\\tan p',
      solve: (v) => {
        const run = v.span / 2, L0 = run / Math.cos(d2r(v.p)), rise = run * Math.tan(d2r(v.p));
        return { steps: [
          `Each rafter covers a horizontal run of half the span: $${F(v.span)} / 2 = ${F(run)}$ m.`,
          `The rafter is the hypotenuse; the run is adjacent to the pitch angle. CAH: $\\cos p = \\dfrac{\\text{run}}{L_0}$, so $L_0 = \\dfrac{${F(run)}}{\\cos ${F(v.p, 1)}^\\circ} \\approx ${F(L0)}$ m.`,
          `Add the overhang: $L = ${F(L0)} + ${F(v.o)} \\approx ${F(L0 + v.o)}$ m.`,
          `Ridge height above the wall plate: $\\text{rise} = ${F(run)}\\tan ${F(v.p, 1)}^\\circ \\approx ${F(rise)}$ m.`],
          answer: `Cut each rafter about <strong>${T(L0 + v.o)} m</strong> long; the ridge sits about <strong>${T(rise)} m</strong> above the walls.` };
      },
      diagram: (v) => {
        const run = v.span / 2, rise = run * Math.tan(d2r(v.p));
        const m = fitter([[0, 0], [v.span, 0], [run, rise], [0, -0.35 * v.span]], 480, 240, 40);
        const A = m([0, 0]), B = m([v.span, 0]), R = m([run, rise]), Wb = m([0, -0.35 * v.span]);
        return `<svg viewBox="0 0 480 240">
          <rect x="${A[0]}" y="${A[1]}" width="${B[0] - A[0]}" height="${Wb[1] - A[1]}" fill="var(--line)" stroke="var(--ink-2)"/>
          <polygon points="${A} ${R} ${B}" fill="var(--c-sin)" fill-opacity=".12" stroke="var(--c-sin)" stroke-width="3"/>
          <line x1="${R[0]}" y1="${R[1]}" x2="${R[0]}" y2="${A[1]}" stroke="var(--muted)" stroke-dasharray="4 4"/>
          <path d="${arcPath(A, 40, 0, v.p)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          ${txt(A[0] + 46, A[1] - 6, `p = ${T(v.p, 1)}°`, { col: 'var(--c-tan)', cls: 'lbl-k' })}
          ${txt((A[0] + R[0]) / 2 - 10, (A[1] + R[1]) / 2 - 8, 'rafter L₀', { anchor: 'end', col: 'var(--c-sin)', cls: 'lbl-k' })}
          ${txt(R[0] + 6, (R[1] + A[1]) / 2, `rise ≈ ${T(rise)} m`)}
          ${txt((A[0] + B[0]) / 2, Wb[1] - 8, `span = ${T(v.span)} m`, { anchor: 'middle' })}
        </svg>`;
      } },

    /* ---------------- Physics ---------------- */
    { id: 'shm', cat: 'Physics', title: 'Oscillation of a mass on a spring',
      scenario: 'A mass on a spring is pulled down and released. Its displacement from equilibrium is modelled as simple harmonic motion, a sinusoid in time.',
      assumptions: ['No friction or air resistance (no damping).', 'The spring obeys Hooke’s law, so the motion is exactly sinusoidal.', 'Displacement is measured from the equilibrium position.'],
      inputs: [{ k: 'A', label: 'Amplitude A', unit: 'cm', v: 5 }, { k: 'T', label: 'Period T', unit: 's', v: 2 }, { k: 'phi', label: 'Phase φ', unit: '°', v: 0 }, { k: 't', label: 'Time t', unit: 's', v: 0.4 }],
      validate: (v) => (!(v.A > 0) ? 'Amplitude must be positive.' : !(v.T > 0) ? 'Period must be positive.' : !(v.t >= 0) ? 'Time cannot be negative.' : !isFinite(v.phi) ? 'Enter a phase.' : null),
      model: 'x(t) = A\\cos\\left(\\omega t + \\varphi\\right),\\quad \\omega = \\dfrac{2\\pi}{T}',
      solve: (v) => {
        const w = (2 * PI) / v.T, ph = d2r(v.phi), arg = w * v.t + ph;
        const x = v.A * Math.cos(arg), vel = -v.A * w * Math.sin(arg);
        return { steps: [
          `Angular frequency: $\\omega = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{${F(v.T)}} \\approx ${F(w, 4)}$ rad/s; frequency $f = \\tfrac{1}{T} \\approx ${F(1 / v.T, 4)}$ Hz.`,
          `Phase angle at time $t$: $\\omega t + \\varphi \\approx ${F(w, 4)} \\times ${F(v.t)} + ${F(ph, 4)} \\approx ${F(arg, 4)}$ rad.`,
          `Displacement: $x = ${F(v.A)}\\cos(${F(arg, 4)}) \\approx ${F(x)}$ cm.`,
          `Velocity (derivative): $v = -A\\omega\\sin(\\omega t + \\varphi) \\approx ${F(vel)}$ cm/s.`,
          `Maximum speed $A\\omega \\approx ${F(v.A * w)}$ cm/s occurs at equilibrium; the speed is zero at $x = \\pm A$.`],
          answer: `At t = ${T(v.t)} s the mass is at <strong>x ≈ ${T(x)} cm</strong>, moving at <strong>${T(vel)} cm/s</strong> (${vel > 1e-9 ? 'upward/positive' : vel < -1e-9 ? 'downward/negative' : 'momentarily at rest'}).` };
      },
      plot: (p, v) => {
        const w = (2 * PI) / v.T, ph = d2r(v.phi);
        p.opts.xLabel = 't (s)'; p.opts.yLabel = 'x (cm)';
        p.setView({ xmin: -0.05 * 3 * v.T, xmax: 3 * v.T, ymin: -1.4 * v.A, ymax: 1.4 * v.A }, true);
        p.series = [{ fn: (t) => v.A * Math.cos(w * t + ph), color: TL.cssVar('--c-cos'), width: 2.6 }];
        p.hlines = [{ v: v.A, dash: [3, 4], label: '+A' }, { v: -v.A, dash: [3, 4], label: '−A' }];
        p.points = [{ x: v.t, y: v.A * Math.cos(w * v.t + ph), color: TL.cssVar('--c-sin'), r: 6, label: `t = ${T(v.t)} s` }];
        p.draw();
      } },
    { id: 'wave', cat: 'Physics', title: 'A travelling wave on a string',
      scenario: 'A wave generator shakes one end of a long string, sending a sinusoidal wave along it. The snapshot shows the string’s shape at a chosen instant.',
      assumptions: ['The string is long (no reflections) and the medium is uniform.', 'Small amplitude, so the wave keeps a sinusoidal shape.'],
      inputs: [{ k: 'A', label: 'Amplitude A', unit: 'cm', v: 2 }, { k: 'lam', label: 'Wavelength λ', unit: 'm', v: 1.5 }, { k: 'f', label: 'Frequency f', unit: 'Hz', v: 4 }, { k: 't', label: 'Time t', unit: 's', v: 0.05 }],
      validate: (v) => (!(v.A > 0) ? 'Amplitude must be positive.' : !(v.lam > 0) ? 'Wavelength must be positive.' : !(v.f > 0) ? 'Frequency must be positive.' : !(v.t >= 0) ? 'Time cannot be negative.' : null),
      model: 'y(x, t) = A\\sin(kx - \\omega t),\\quad k = \\dfrac{2\\pi}{\\lambda},\\ \\omega = 2\\pi f,\\ v = f\\lambda',
      solve: (v) => {
        const k = (2 * PI) / v.lam, w = 2 * PI * v.f, sp = v.f * v.lam;
        return { steps: [
          `Wave number: $k = \\dfrac{2\\pi}{\\lambda} = \\dfrac{2\\pi}{${F(v.lam)}} \\approx ${F(k, 4)}$ rad/m.`,
          `Angular frequency: $\\omega = 2\\pi f \\approx ${F(w, 4)}$ rad/s; period $T = \\tfrac{1}{f} = ${F(1 / v.f, 4)}$ s.`,
          `Wave speed: $v = f\\lambda = ${F(v.f)} \\times ${F(v.lam)} = ${F(sp)}$ m/s (equivalently $\\omega/k$).`,
          `At $t = ${F(v.t, 3)}$ s the pattern has moved $vt \\approx ${F(sp * v.t, 3)}$ m to the right. The point at $x = 0$ has $y = A\\sin(-\\omega t) \\approx ${F(v.A * Math.sin(-w * v.t))}$ cm.`],
          answer: `Speed <strong>${T(sp)} m/s</strong>; period <strong>${T(1 / v.f, 4)} s</strong>; snapshot drawn at t = ${T(v.t, 3)} s.` };
      },
      plot: (p, v) => {
        const k = (2 * PI) / v.lam, w = 2 * PI * v.f;
        p.opts.xLabel = 'x (m)'; p.opts.yLabel = 'y (cm)';
        p.setView({ xmin: -0.05 * 3 * v.lam, xmax: 3 * v.lam, ymin: -1.6 * v.A, ymax: 1.6 * v.A }, true);
        p.series = [{ fn: (x) => v.A * Math.sin(k * x), color: TL.cssVar('--muted'), width: 1.4, dash: [5, 5] }, { fn: (x) => v.A * Math.sin(k * x - w * v.t), color: TL.cssVar('--c-sin'), width: 2.6 }];
        p.hlines = []; p.points = [];
        p.draw();
      } },
    { id: 'tide', cat: 'Physics', title: 'Modelling tides with a sinusoid',
      scenario: 'A harbour has a high tide and a low tide each about 6.2 hours apart (semi-diurnal tide, period about 12.42 h). A sailor needs the water depth at a given time to know whether a boat can enter.',
      assumptions: ['The tide is modelled as a pure cosine with period 12.42 h.', 'High and low water are the maximum and minimum of the model.', 'Real tides vary with the Moon’s phase and weather; this is a first approximation.'],
      inputs: [{ k: 'hi', label: 'High-water depth', unit: 'm', v: 7.8 }, { k: 'lo', label: 'Low-water depth', unit: 'm', v: 2.4 }, { k: 'th', label: 'Time of high water (hours after midnight)', unit: 'h', v: 4.5 }, { k: 't', label: 'Time of interest (hours after midnight)', unit: 'h', v: 9 }],
      validate: (v) => (!(v.hi > v.lo) ? 'High-water depth must exceed low-water depth.' : !(v.lo >= 0) ? 'Depths cannot be negative.' : !(v.th >= 0 && v.th <= 24 && v.t >= 0 && v.t <= 48) ? 'Use times between 0 and 24 h (time of interest up to 48 h).' : null),
      model: 'h(t) = D + A\\cos\\left(\\dfrac{2\\pi}{12.42}(t - t_{\\text{high}})\\right)',
      solve: (v) => {
        const A = (v.hi - v.lo) / 2, D = (v.hi + v.lo) / 2, B = (2 * PI) / 12.42, h = D + A * Math.cos(B * (v.t - v.th));
        return { steps: [
          `Amplitude: $A = \\dfrac{${F(v.hi)} - ${F(v.lo)}}{2} = ${F(A)}$ m. Midline: $D = \\dfrac{${F(v.hi)} + ${F(v.lo)}}{2} = ${F(D)}$ m.`,
          `Period 12.42 h gives $B = \\dfrac{2\\pi}{12.42} \\approx ${F(B, 4)}$ rad/h. A cosine starts at its maximum, so shift it to the high-water time $t_{\\text{high}} = ${F(v.th)}$ h.`,
          `At $t = ${F(v.t)}$ h: $h = ${F(D)} + ${F(A)}\\cos(${F(B, 4)} \\times ${F(v.t - v.th)}) \\approx ${F(h)}$ m.`],
          answer: `The modelled depth at ${T(v.t)} h is about <strong>${T(h)} m</strong>.` };
      },
      plot: (p, v) => {
        const A = (v.hi - v.lo) / 2, D = (v.hi + v.lo) / 2, B = (2 * PI) / 12.42;
        p.opts.xLabel = 't (h)'; p.opts.yLabel = 'depth (m)';
        p.setView({ xmin: -1, xmax: 25, ymin: 0, ymax: v.hi * 1.25 }, true);
        p.series = [{ fn: (t) => D + A * Math.cos(B * (t - v.th)), color: TL.cssVar('--c-cos'), width: 2.6 }];
        p.hlines = [{ v: D, dash: [2, 5], label: 'mean level' }];
        p.points = [{ x: v.t, y: D + A * Math.cos(B * (v.t - v.th)), color: TL.cssVar('--c-sin'), r: 6, label: `${T(v.t)} h` }];
        p.draw();
      } },

    /* ---------------- Navigation and surveying ---------------- */
    { id: 'bearings', cat: 'Navigation and surveying', title: 'Two legs of a voyage (bearings)',
      scenario: 'A boat sails a distance on one bearing, then changes course. Navigators need the boat’s straight-line distance from port and the bearing to steer to return.',
      assumptions: ['Distances are short enough to treat the Earth as flat.', 'Bearings are measured clockwise from true north (000° to 360°).', 'No current or wind drift.'],
      inputs: [{ k: 'd1', label: 'First leg distance', unit: 'km', v: 12 }, { k: 'b1', label: 'First leg bearing', unit: '°', v: 50 }, { k: 'd2', label: 'Second leg distance', unit: 'km', v: 8 }, { k: 'b2', label: 'Second leg bearing', unit: '°', v: 160 }],
      validate: (v) => (!(v.d1 > 0 && v.d2 > 0) ? 'Distances must be positive.' : !(v.b1 >= 0 && v.b1 < 360 && v.b2 >= 0 && v.b2 < 360) ? 'Bearings must be between 0° and 360°.' : null),
      model: 'E = \\sum d_i\\sin b_i,\\quad N = \\sum d_i\\cos b_i,\\quad r = \\sqrt{E^2 + N^2}',
      solve: (v) => {
        const e1 = v.d1 * Math.sin(d2r(v.b1)), n1 = v.d1 * Math.cos(d2r(v.b1)), e2 = v.d2 * Math.sin(d2r(v.b2)), n2 = v.d2 * Math.cos(d2r(v.b2));
        const E = e1 + e2, N = n1 + n2, r = Math.hypot(E, N);
        const brg = TL.mod(r2d(Math.atan2(E, N)), 360), back = TL.mod(brg + 180, 360);
        const pad = (b) => { const [i, f] = (Math.round(b * 10) / 10 % 360).toFixed(1).split('.'); return i.padStart(3, '0') + (f !== '0' ? '.' + f : ''); };
        return { steps: [
          `A bearing $b$ measured clockwise from north has east component $d\\sin b$ and north component $d\\cos b$ (the roles of sine and cosine swap compared with angles from the x-axis).`,
          `Leg 1: $E_1 = ${F(v.d1)}\\sin ${F(v.b1, 1)}^\\circ \\approx ${F(e1)}$, $N_1 = ${F(v.d1)}\\cos ${F(v.b1, 1)}^\\circ \\approx ${F(n1)}$ km.`,
          `Leg 2: $E_2 \\approx ${F(e2)}$, $N_2 \\approx ${F(n2)}$ km.`,
          `Totals: $E \\approx ${F(E)}$ km, $N \\approx ${F(N)}$ km. Distance: $r = \\sqrt{E^2 + N^2} \\approx ${F(r)}$ km.`,
          `Bearing of the boat from port: the angle with $\\sin b \\propto E$, $\\cos b \\propto N$, i.e. $b = \\operatorname{atan2}(E, N) \\approx ${F(brg, 1)}^\\circ$ (the quadrant is chosen from the signs of $E$ and $N$).`,
          `To return, steer the opposite bearing: $${F(brg, 1)}^\\circ \\pm 180^\\circ = ${F(back, 1)}^\\circ$.`],
          answer: `The boat is <strong>${T(r)} km</strong> from port on a bearing of <strong>${pad(brg)}°</strong>; steer <strong>${pad(back)}°</strong> to return.` };
      },
      diagram: (v) => {
        const P1 = [v.d1 * Math.sin(d2r(v.b1)), v.d1 * Math.cos(d2r(v.b1))];
        const P2 = [P1[0] + v.d2 * Math.sin(d2r(v.b2)), P1[1] + v.d2 * Math.cos(d2r(v.b2))];
        const m = fitter([[0, 0], P1, P2], 480, 280, 46);
        const O = m([0, 0]), A = m(P1), B = m(P2);
        const north = (p) => `<line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1] - 36}" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#ahN)"/><text x="${p[0] - 4}" y="${p[1] - 40}" style="fill:var(--muted);font-size:11px">N</text>`;
        return `<svg viewBox="0 0 480 280"><defs><marker id="ahN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--muted)"/></marker>
          <marker id="ahB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--blue)"/></marker></defs>
          ${north(O)}${north(A)}
          <line x1="${O[0]}" y1="${O[1]}" x2="${A[0]}" y2="${A[1]}" stroke="var(--blue)" stroke-width="3" marker-end="url(#ahB)"/>
          <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="var(--blue)" stroke-width="3" marker-end="url(#ahB)"/>
          <line x1="${B[0]}" y1="${B[1]}" x2="${O[0]}" y2="${O[1]}" stroke="var(--c-sin)" stroke-width="2" stroke-dasharray="7 5"/>
          <circle cx="${O[0]}" cy="${O[1]}" r="6" fill="var(--ink)"/>${txt(O[0] - 10, O[1] + 18, 'Port', { anchor: 'end' })}
          ${txt((O[0] + A[0]) / 2 + 8, (O[1] + A[1]) / 2, `${T(v.d1)} km @ ${String(Math.round(v.b1)).padStart(3, '0')}°`)}
          ${txt((A[0] + B[0]) / 2 + 8, (A[1] + B[1]) / 2, `${T(v.d2)} km @ ${String(Math.round(v.b2)).padStart(3, '0')}°`)}
          ${txt((O[0] + B[0]) / 2 - 8, (O[1] + B[1]) / 2 + 16, 'return', { anchor: 'end', col: 'var(--c-sin)', cls: 'lbl-k' })}
        </svg>`;
      } },
    { id: 'triangulation', cat: 'Navigation and surveying', title: 'Locating a point by triangulation',
      scenario: 'Two survey stations A and B are a measured baseline apart. Each sights a distant landmark C and measures the angle between the baseline and the line of sight. Triangulation fixes C without travelling to it.',
      assumptions: ['A, B and C lie in a horizontal plane.', 'The baseline is measured accurately; angles are measured inside the triangle.'],
      inputs: [{ k: 'c', label: 'Baseline AB', unit: 'm', v: 250 }, { k: 'A', label: 'Angle at A (CAB)', unit: '°', v: 58 }, { k: 'B', label: 'Angle at B (CBA)', unit: '°', v: 71 }],
      validate: (v) => (!(v.c > 0) ? 'The baseline must be positive.' : !(v.A > 0 && v.B > 0) ? 'Angles must be positive.' : !(v.A + v.B < 180) ? 'The two angles must add to less than 180°, otherwise the sight lines never meet.' : null),
      model: '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C},\\quad C = 180^\\circ - A - B',
      solve: (v) => {
        const C = 180 - v.A - v.B, sA = Math.sin(d2r(v.A)), sB = Math.sin(d2r(v.B)), sC = Math.sin(d2r(C));
        const b = (v.c * sB) / sC, a = (v.c * sA) / sC, h = b * sA;
        return { steps: [
          `Angles of a triangle add to 180°: $C = 180^\\circ - ${F(v.A, 1)}^\\circ - ${F(v.B, 1)}^\\circ = ${F(C, 1)}^\\circ$.`,
          `Law of sines for AC (opposite B): $b = \\dfrac{c\\sin B}{\\sin C} = \\dfrac{${F(v.c)}\\sin ${F(v.B, 1)}^\\circ}{\\sin ${F(C, 1)}^\\circ} \\approx ${F(b)}$ m.`,
          `For BC (opposite A): $a = \\dfrac{c\\sin A}{\\sin C} \\approx ${F(a)}$ m.`,
          `Perpendicular distance of C from the baseline: $h = b\\sin A \\approx ${F(h)}$ m (right triangle with hypotenuse AC).`],
          answer: `AC ≈ <strong>${T(b)} m</strong>, BC ≈ <strong>${T(a)} m</strong>; the landmark is <strong>${T(h)} m</strong> from the baseline.` };
      },
      diagram: (v) => {
        const C = 180 - v.A - v.B, b = (v.c * Math.sin(d2r(v.B))) / Math.sin(d2r(C));
        const Cp = [b * Math.cos(d2r(v.A)), b * Math.sin(d2r(v.A))];
        const m = fitter([[0, 0], [v.c, 0], Cp], 480, 270, 42);
        const A = m([0, 0]), B = m([v.c, 0]), P = m(Cp), Fp = m([Cp[0], 0]);
        return `<svg viewBox="0 0 480 270">
          <polygon points="${A} ${B} ${P}" fill="var(--blue)" fill-opacity=".08" stroke="var(--ink-2)" stroke-width="1.5"/>
          <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="var(--ink)" stroke-width="3"/>
          <line x1="${A[0]}" y1="${A[1]}" x2="${P[0]}" y2="${P[1]}" stroke="var(--c-cos)" stroke-width="2" stroke-dasharray="7 5"/>
          <line x1="${B[0]}" y1="${B[1]}" x2="${P[0]}" y2="${P[1]}" stroke="var(--c-sin)" stroke-width="2" stroke-dasharray="7 5"/>
          <line x1="${P[0]}" y1="${P[1]}" x2="${Fp[0]}" y2="${Fp[1]}" stroke="var(--muted)" stroke-dasharray="3 4"/>
          <path d="${arcPath(A, 34, 0, v.A)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          <path d="${arcPath(B, 34, 180 - v.B, 180)}" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
          <circle cx="${P[0]}" cy="${P[1]}" r="6" fill="var(--c-5)"/>
          ${txt(A[0] - 8, A[1] + 18, 'A', { anchor: 'end', cls: 'lbl-k' })}${txt(B[0] + 8, B[1] + 18, 'B', { cls: 'lbl-k' })}${txt(P[0] + 10, P[1] - 6, 'C (landmark)', { cls: 'lbl-k' })}
          ${txt(A[0] + 40, A[1] - 6, `${T(v.A, 1)}°`, { col: 'var(--c-tan)' })}${txt(B[0] - 40, B[1] - 6, `${T(v.B, 1)}°`, { anchor: 'end', col: 'var(--c-tan)' })}
          ${txt((A[0] + B[0]) / 2, A[1] + 20, `baseline ${T(v.c)} m`, { anchor: 'middle' })}
        </svg>`;
      } }
  ];
  lab.scenarios = S;

  lab.theory = () => TL.md(`
    <h3>From a real situation to a triangle</h3>
    <p>Most applications of trigonometry follow the same modelling cycle:</p>
    <ol>
      <li><strong>Simplify.</strong> Decide what to ignore (the Earth’s curvature, friction, the thickness of a beam) and say so explicitly. These are the model’s <em>assumptions</em>.</li>
      <li><strong>Draw.</strong> Sketch a diagram and find a right triangle, or a general triangle, whose sides and angles correspond to measurable quantities.</li>
      <li><strong>Solve.</strong> Choose the ratio, law or sinusoid that links what you know to what you want.</li>
      <li><strong>Interpret.</strong> Give the answer with units and sensible precision, and check it is reasonable.</li>
    </ol>

    <h3>Angles of elevation and depression</h3>
    <p>An <strong>angle of elevation</strong> is measured upward from the horizontal to a line of sight; an <strong>angle of depression</strong> is measured downward. Because horizontal lines are parallel, the angle of depression from A to B equals the angle of elevation from B to A. With horizontal distance $d$ and angle $\\alpha$, the height difference is $d\\tan\\alpha$.</p>

    <h3>Vectors and components</h3>
    <p>A force or velocity of magnitude $F$ in direction $\\theta$ (from the positive $x$-axis) has components $F_x = F\\cos\\theta$ and $F_y = F\\sin\\theta$: the unit circle scaled by $F$. On an incline of angle $\\theta$, a weight $W$ splits into $W\\sin\\theta$ along the slope and $W\\cos\\theta$ into it.</p>

    <h3>Periodic phenomena</h3>
    <p>Quantities that repeat (a mass on a spring, alternating current, sound, tides, daylight hours) are modelled by sinusoids $y = A\\sin(Bt + C) + D$. The amplitude, period and phase from Laboratory 3 acquire physical meaning: $|A|$ is the maximum displacement, $\\tfrac{2\\pi}{B}$ the time for one cycle, $\\tfrac{B}{2\\pi}$ the frequency in hertz.</p>
    <p>A travelling wave $y = A\\sin(kx - \\omega t)$ depends on both position and time; it moves with speed $v = \\tfrac{\\omega}{k} = f\\lambda$.</p>

    <h3>Bearings and triangulation</h3>
    <p>Navigation uses <strong>bearings</strong>: angles measured clockwise from north, written with three digits (e.g. 045°). A displacement $d$ on bearing $b$ has east component $d\\sin b$ and north component $d\\cos b$. For triangles that are not right-angled, use the <strong>law of sines</strong> $\\tfrac{a}{\\sin A} = \\tfrac{b}{\\sin B} = \\tfrac{c}{\\sin C}$ and the <strong>law of cosines</strong> $c^2 = a^2 + b^2 - 2ab\\cos C$. Triangulation, used to map whole countries before satellites, locates a point from a measured baseline and two angles.</p>
  `);

  lab.explore = function (root, opts) {
    opts = opts || {};
    const cats = [...new Set(S.map((s) => s.cat))];
    let cur = S[0], vals = {};
    root.innerHTML = `
      <div class="btn-row" style="margin-bottom:14px">${TL.seg('cat', cats.map((c) => [c, c]), cats[0])}</div>
      <div class="chips" data-list style="margin-bottom:16px"></div>
      <div class="card" data-scn></div>`;
    const $ = (s) => root.querySelector(s);
    let plot = null;
    TL.bindSeg(root, 'cat', (c) => { const first = S.find((s) => s.cat === c); select(first.id); });
    function list() {
      $('[data-list]').innerHTML = S.filter((s) => s.cat === cur.cat).map((s) => `<button class="chip ${s === cur ? 'on' : ''}" data-s="${s.id}" style="font-family:var(--font)">${s.title}</button>`).join('');
    }
    $('[data-list]').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) select(b.dataset.s); });
    function select(id, preset) {
      cur = S.find((s) => s.id === id);
      vals = {};
      cur.inputs.forEach((i) => (vals[i.k] = preset && preset[i.k] !== undefined ? preset[i.k] : i.v));
      if (plot) { plot.destroy(); plot = null; }
      list();
      $('[data-scn]').innerHTML = `
        <div class="eyebrow">${cur.cat}</div><h2>${cur.title}</h2>
        <p>${cur.scenario}</p>
        <div class="split">
          <div class="stack">
            ${cur.plot ? '<div class="canvas-box short" data-c></div>' : '<div class="app-diagram" data-dia></div>'}
            <div class="assume"><strong>Assumptions</strong><ul>${cur.assumptions.map((a) => `<li>${a}</li>`).join('')}</ul></div>
          </div>
          <div class="stack">
            <form class="grid g2" style="gap:10px" data-form autocomplete="off">
              ${cur.inputs.map((i) => `<label class="field"><span>${i.label}</span><span class="unit-input"><input type="text" inputmode="decimal" data-k="${i.k}" value="${vals[i.k]}"><span class="u">${i.unit}</span></span></label>`).join('')}
            </form>
            <div><span class="lbl">Mathematical model</span><div style="font-size:16px;overflow-x:auto;overflow-y:hidden">${TL.tex(cur.model, true)}</div></div>
            <div data-err></div>
          </div>
        </div>
        <div class="section"><h3>${TL.icon('pencil')} Step-by-step solution</h3><ol class="steps" data-steps></ol><div data-ans></div></div>`;
      if (cur.plot) { plot = new TL.Plot($('[data-c]'), { label: cur.title }); TL.plotTools(plot); }
      root.querySelectorAll('[data-k]').forEach((inp) => inp.addEventListener('input', () => { vals[inp.dataset.k] = TL.parse(inp.value); run(); }));
      $('[data-form]').addEventListener('submit', (e) => e.preventDefault());
      run();
    }
    function run() {
      const err = cur.validate(vals) || (Object.values(vals).some((x) => !isFinite(x)) ? 'Every input must be a number.' : null);
      root.querySelectorAll('[data-k]').forEach((i) => i.classList.toggle('invalid', !isFinite(vals[i.dataset.k])));
      if (err) {
        $('[data-err]').innerHTML = `<div class="error-box">${TL.esc(err)}</div>`;
        $('[data-steps]').innerHTML = ''; $('[data-ans]').innerHTML = '';
        return;
      }
      $('[data-err]').innerHTML = '';
      const r = cur.solve(vals);
      $('[data-steps]').innerHTML = r.steps.map((s) => `<li><div>${TL.md(s)}</div></li>`).join('');
      $('[data-ans]').innerHTML = `<div class="answer"><strong>Answer.</strong> ${r.answer}</div>`;
      if (cur.plot) cur.plot(plot, vals);
      else $('[data-dia]').innerHTML = cur.diagram(vals);
    }
    const themeHook = () => run();
    TL.onThemeHooks = TL.onThemeHooks || new Set();
    TL.onThemeHooks.add(themeHook);
    select(S[0].id);
    return {
      open(id, preset) { const s = S.find((x) => x.id === id); root.querySelector(`[data-seg="cat"]`).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === s.cat)); select(id, preset); },
      destroy() { if (plot) plot.destroy(); TL.onThemeHooks.delete(themeHook); }
    };
  };

  lab.experiments = [
    { id: 'ap1', title: 'Measuring a building', steps: ['Open “Height of a building”.', 'Set distance 30 m, angle 45° and eye height 0.'],
      question: 'How tall is the building (m)?', type: 'num', answer: 30, setup: (a) => a.open('building', { d: 30, a: 45, e: 0 }),
      explain: 'At 45° the opposite and adjacent sides are equal: $h = 30\\tan 45^\\circ = 30$ m. A quick field rule: when the angle is 45°, the height equals your distance.' },
    { id: 'ap2', title: 'Is the ramp accessible?', steps: ['Open “Designing an access ramp”.', 'Set the rise to 0.75 m and increase the run until the ramp meets the 1:12 guideline.'],
      question: 'What is the minimum run for a 0.75 m rise (m)?', type: 'num', answer: 9, setup: (a) => a.open('ramp', { rise: 0.75, run: 6 }),
      explain: 'Slope 1:12 means run $= 12 \\times 0.75 = 9$ m, giving an angle of $\\arctan\\tfrac{1}{12} \\approx 4.76^\\circ$.' },
    { id: 'ap3', title: 'Frequency of an oscillation', steps: ['Open “Oscillation of a mass on a spring”.', 'Set the period T = 0.5 s and read the frequency in the solution.'],
      question: 'What is the frequency in hertz?', type: 'num', answer: 2, setup: (a) => a.open('shm', { A: 5, T: 0.5, phi: 0, t: 0.1 }),
      explain: '$f = \\tfrac{1}{T} = \\tfrac{1}{0.5} = 2$ Hz: two complete oscillations per second.' },
    { id: 'ap4', title: 'Returning to port', steps: ['Open “Two legs of a voyage”.', 'Sail 10 km on 090° (east), then 10 km on 180° (south).'],
      question: 'Which bearing should the boat steer to return to port (degrees)?', type: 'num', answer: 315, setup: (a) => a.open('bearings', { d1: 10, b1: 90, d2: 10, b2: 180 }),
      explain: 'The boat ends 10 km east and 10 km south of port (bearing 135°). The return bearing is $135^\\circ + 180^\\circ = 315^\\circ$ (north-west).' }
  ];
})();
