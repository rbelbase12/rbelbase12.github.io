/* Core utilities shared by every page: storage, maths helpers, notation, icons, UI helpers. */
(function () {
  'use strict';
  const TL = (window.TL = window.TL || {});
  TL.pages = {};
  TL.labs = {};

  /* ---------------- DOM helpers ---------------- */
  TL.$ = (sel, root) => (root || document).querySelector(sel);
  TL.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  TL.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  TL.h = function (html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };

  /* ---------------- Notation (KaTeX) ---------------- */
  // tex('x^2') -> inline HTML; tex('x^2', true) -> display HTML. Falls back to plain text if KaTeX is unavailable.
  TL.tex = function (src, display) {
    if (window.katex) {
      try {
        return katex.renderToString(src, { displayMode: !!display, throwOnError: false, strict: 'ignore' });
      } catch (e) { /* fall through */ }
    }
    return '<code>' + TL.esc(src) + '</code>';
  };
  // Replace $$...$$ and $...$ in an HTML string with rendered math.
  TL.md = function (html) {
    return String(html)
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => TL.tex(m, true))
      .replace(/\$([^$\n]+?)\$/g, (_, m) => TL.tex(m, false));
  };

  /* ---------------- Icons (Lucide-style line icons, inline SVG) ---------------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    circle: '<circle cx="12" cy="12" r="9"/><path d="M12 12l6.4-6.4M12 3v18M3 12h18" opacity=".55"/>',
    triangle: '<path d="M4 20h16L20 5z"/><path d="M17 20v-3h3"/>',
    wave: '<path d="M2 12c2.5-7 5.5-7 8 0s5.5 7 8 0 3-5 4-5"/>',
    inverse: '<path d="M4 20c6 0 10-4 16-16"/><path d="M4 4l16 16" stroke-dasharray="2 3"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    quiz: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    zoomin: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>',
    zoomout: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };
  TL.icon = (name, cls) => `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" aria-hidden="true"${cls ? ` class="${cls}"` : ''} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[name] || ''}</svg>`;

  /* ---------------- Number helpers ---------------- */
  const EPS = 1e-9;
  TL.EPS = EPS;
  TL.deg2rad = (d) => (d * Math.PI) / 180;
  TL.rad2deg = (r) => (r * 180) / Math.PI;
  TL.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  TL.round = (v, n = 4) => {
    if (!isFinite(v)) return v;
    const r = Math.round(v * 10 ** n) / 10 ** n;
    return Object.is(r, -0) ? 0 : r;
  };
  // Human friendly decimal: trims trailing zeros, uses a real minus sign.
  TL.fmt = function (v, n = 4) {
    if (v === null || v === undefined || Number.isNaN(v)) return 'undefined';
    if (!isFinite(v)) return v > 0 ? '∞' : '−∞';
    let s = TL.round(v, n).toFixed(n).replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('-', '−');
  };
  TL.fmtTex = (v, n = 4) => TL.fmt(v, n).replace('−', '-');
  TL.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  TL.mod = (a, m) => ((a % m) + m) % m;

  // A multiple of π as TeX, e.g. 5π/6. Returns null when x/π is not a simple fraction.
  TL.piTex = function (rad, maxDen = 12) {
    const k = rad / Math.PI;
    if (Math.abs(k) < EPS) return '0';
    for (let q = 1; q <= maxDen; q++) {
      const p = Math.round(k * q);
      if (Math.abs(k * q - p) < 1e-7) {
        const g = TL.gcd(p, q), P2 = p / g, Q = q / g;
        const sign = P2 < 0 ? '-' : '';
        const num = Math.abs(P2) === 1 ? '\\pi' : Math.abs(P2) + '\\pi';
        return Q === 1 ? sign + num : `${sign}\\frac{${num}}{${Q}}`;
      }
    }
    return null;
  };
  TL.piText = function (rad, maxDen = 12) {
    const k = rad / Math.PI;
    if (Math.abs(k) < EPS) return '0';
    for (let q = 1; q <= maxDen; q++) {
      const p = Math.round(k * q);
      if (Math.abs(k * q - p) < 1e-7) {
        const g = TL.gcd(p, q), P2 = p / g, Q = q / g;
        const sign = P2 < 0 ? '−' : '';
        const num = Math.abs(P2) === 1 ? 'π' : Math.abs(P2) + 'π';
        return Q === 1 ? sign + num : `${sign}${num}/${Q}`;
      }
    }
    return null;
  };

  /* ---------------- Exact values on the unit circle ---------------- */
  // Exact sine/cosine/tangent (TeX) for multiples of 30° and 45°. Returns null for other angles.
  const BASE = {
    0: { c: '1', s: '0', t: '0' },
    30: { c: '\\frac{\\sqrt{3}}{2}', s: '\\frac{1}{2}', t: '\\frac{\\sqrt{3}}{3}' },
    45: { c: '\\frac{\\sqrt{2}}{2}', s: '\\frac{\\sqrt{2}}{2}', t: '1' },
    60: { c: '\\frac{1}{2}', s: '\\frac{\\sqrt{3}}{2}', t: '\\sqrt{3}' },
    90: { c: '0', s: '1', t: null }
  };
  TL.exactTrig = function (deg) {
    const d = TL.mod(Math.round(deg * 1e6) / 1e6, 360);
    if (Math.abs(d - Math.round(d)) > 1e-6) return null;
    const di = Math.round(d) % 360;
    if (di % 30 !== 0 && di % 45 !== 0) return null;
    let ref;
    if (di <= 90) ref = di; else if (di <= 180) ref = 180 - di; else if (di <= 270) ref = di - 180; else ref = 360 - di;
    const b = BASE[ref];
    const c = Math.cos(TL.deg2rad(di)), s = Math.sin(TL.deg2rad(di));
    const sg = (v, str) => (str === '0' ? '0' : (v < -EPS ? '-' : '') + str);
    const out = { cos: sg(c, b.c), sin: sg(s, b.s) };
    if (b.t === null) out.tan = null; // undefined
    else out.tan = b.t === '0' ? '0' : (s * c < -EPS ? '-' : '') + b.t;
    return out;
  };

  /* ---------------- Safe expression parser ---------------- */
  // Accepts numbers, + - * / ^, parentheses, π/pi, e, √/sqrt, sin cos tan asin acos atan (radians), abs, and implicit multiplication.
  TL.parse = function (input, opts) {
    opts = opts || {};
    const src = String(input).trim().toLowerCase()
      .replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/·/g, '*')
      .replace(/°/g, 'deg').replace(/\s+/g, '');
    if (!src) return NaN;
    let i = 0;
    const FN = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, abs: Math.abs, ln: Math.log, log: Math.log10 };
    const peek = () => src[i];
    function num() {
      const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(src.slice(i));
      if (!m) return null;
      i += m[0].length;
      return parseFloat(m[0]);
    }
    function primary() {
      const c = peek();
      if (c === '(') { i++; const v = expr(); if (peek() !== ')') throw 0; i++; return v; }
      if (c === '√') { i++; return Math.sqrt(unaryPow()); }
      if (c === 'π') { i++; return Math.PI; }
      const n = num();
      if (n !== null) return n;
      const m = /^[a-z]+/.exec(src.slice(i));
      if (m) {
        let name = m[0];
        // Longest known prefix (so "pix" fails, "sqrt3" works).
        const names = ['arcsin', 'arccos', 'arctan', 'asin', 'acos', 'atan', 'sqrt', 'sin', 'cos', 'tan', 'abs', 'ln', 'log', 'pi', 'deg', 'e'];
        const hit = names.find((k) => name.startsWith(k));
        if (!hit) throw 0;
        i += hit.length;
        if (hit === 'pi') return Math.PI;
        if (hit === 'e') return Math.E;
        if (hit === 'deg') return Math.PI / 180;
        return FN[hit](unaryPow());
      }
      throw 0;
    }
    function unaryPow() {
      if (peek() === '-') { i++; return -unaryPow(); }
      if (peek() === '+') { i++; return unaryPow(); }
      const b = primary();
      if (peek() === '^') { i++; return Math.pow(b, unaryPow()); }
      return b;
    }
    function term() {
      let v = unaryPow();
      for (;;) {
        const c = peek();
        if (c === '*') { i++; v *= unaryPow(); }
        else if (c === '/') { i++; v /= unaryPow(); }
        else if (c && /[\d(a-zπ√.]/.test(c)) { v *= unaryPow(); } // implicit multiplication
        else return v;
      }
    }
    function expr() {
      let v = term();
      for (;;) {
        const c = peek();
        if (c === '+') { i++; v += term(); }
        else if (c === '-') { i++; v -= term(); }
        else return v;
      }
    }
    try {
      const v = expr();
      if (i !== src.length) return NaN;
      return v;
    } catch (e) { return NaN; }
  };

  /* ---------------- Storage and progress ---------------- */
  const KEY = 'trigLab.v1';
  const DEFAULT = () => ({
    version: 1, theme: null,
    labs: {}, // id -> { visited, theory, experiments: {expId:true}, quizBest, quizAttempts }
    exercises: 0, answered: 0, correct: 0,
    quizzes: [], // {title, topic, score, total, pct, at}
    activity: [], // {text, icon, at}
    achievements: {}
  });
  let state;
  try { state = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch (e) { state = DEFAULT(); }
  TL.state = state;
  TL.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  };
  TL.labState = function (id) {
    if (!state.labs[id]) state.labs[id] = { visited: false, theory: false, experiments: {}, quizBest: null, quizAttempts: 0 };
    return state.labs[id];
  };
  TL.log = function (text, icon) {
    state.activity.unshift({ text, icon: icon || 'flask', at: Date.now() });
    state.activity = state.activity.slice(0, 40);
    TL.save();
  };
  TL.markVisited = function (labId) {
    const s = TL.labState(labId);
    if (!s.visited) { s.visited = true; TL.log(`Opened the ${TL.labs[labId].title}`, 'play'); }
    TL.save();
  };
  TL.markTheory = function (labId) {
    const s = TL.labState(labId);
    if (!s.theory) { s.theory = true; TL.save(); }
  };
  TL.completeExperiment = function (labId, expId, title) {
    const s = TL.labState(labId);
    if (s.experiments[expId]) return false;
    s.experiments[expId] = true;
    state.exercises++;
    TL.log(`Completed experiment “${title}”`, 'flask');
    TL.checkAchievements();
    TL.save();
    TL.refreshNav && TL.refreshNav();
    return true;
  };
  TL.recordAnswer = function (correct) {
    state.answered++;
    if (correct) state.correct++;
    TL.save();
  };
  TL.recordQuiz = function (q) {
    state.quizzes.unshift(Object.assign({ at: Date.now() }, q));
    state.quizzes = state.quizzes.slice(0, 100);
    if (q.labId) {
      const s = TL.labState(q.labId);
      s.quizAttempts++;
      if (s.quizBest === null || q.pct > s.quizBest) s.quizBest = q.pct;
    }
    TL.log(`Scored ${q.score}/${q.total} (${q.pct}%) on ${q.title}`, 'quiz');
    TL.checkAchievements();
    TL.save();
    TL.refreshNav && TL.refreshNav();
  };
  TL.PASS = 70;
  // Lab status: theory read, every guided experiment done, lab quiz passed (≥ 70%).
  TL.labProgress = function (labId) {
    const lab = TL.labs[labId], s = TL.labState(labId);
    const nExp = (lab.experiments || []).length;
    const doneExp = (lab.experiments || []).filter((e) => s.experiments[e.id]).length;
    const quizOk = s.quizBest !== null && s.quizBest >= TL.PASS;
    const parts = (s.theory ? 1 : 0) + (nExp ? doneExp / nExp : 0) + (quizOk ? 1 : 0);
    return { theory: s.theory, nExp, doneExp, quizBest: s.quizBest, quizOk, pct: Math.round((parts / 3) * 100), complete: s.theory && doneExp === nExp && quizOk, visited: s.visited };
  };
  TL.stats = function () {
    const ids = Object.keys(TL.labs);
    const prog = ids.map(TL.labProgress);
    const quizzes = state.quizzes;
    const avg = quizzes.length ? Math.round(quizzes.reduce((a, q) => a + q.pct, 0) / quizzes.length) : null;
    return {
      total: ids.length,
      completed: prog.filter((p) => p.complete).length,
      exercises: state.exercises,
      avgQuiz: avg,
      progress: ids.length ? Math.round(prog.reduce((a, p) => a + p.pct, 0) / ids.length) : 0,
      answered: state.answered,
      correct: state.correct,
      accuracy: state.answered ? Math.round((100 * state.correct) / state.answered) : null,
      quizzes: quizzes.length
    };
  };
  TL.ACHIEVEMENTS = [
    { id: 'first-lab', title: 'First steps', text: 'Open your first laboratory.', icon: 'play', test: () => Object.values(state.labs).some((l) => l.visited) },
    { id: 'explorer', title: 'Explorer', text: 'Open all six laboratories.', icon: 'compass', test: () => Object.keys(TL.labs).every((id) => TL.labState(id).visited) },
    { id: 'experimenter', title: 'Experimenter', text: 'Complete 5 guided experiments.', icon: 'flask', test: () => state.exercises >= 5 },
    { id: 'scientist', title: 'Lab scientist', text: 'Complete 15 guided experiments.', icon: 'zap', test: () => state.exercises >= 15 },
    { id: 'first-quiz', title: 'Test taker', text: 'Finish your first quiz.', icon: 'quiz', test: () => state.quizzes.length >= 1 },
    { id: 'perfect', title: 'Perfect score', text: 'Score 100% on a quiz of 5 or more questions.', icon: 'star', test: () => state.quizzes.some((q) => q.pct === 100 && q.total >= 5) },
    { id: 'fifty', title: 'Practice makes perfect', text: 'Answer 50 practice questions.', icon: 'target', test: () => state.answered >= 50 },
    { id: 'graduate', title: 'Lab graduate', text: 'Complete one laboratory.', icon: 'award', test: () => Object.keys(TL.labs).some((id) => TL.labProgress(id).complete) },
    { id: 'master', title: 'Trigonometry master', text: 'Complete all six laboratories.', icon: 'trophy', test: () => Object.keys(TL.labs).every((id) => TL.labProgress(id).complete) }
  ];
  TL.checkAchievements = function () {
    TL.ACHIEVEMENTS.forEach((a) => {
      if (!state.achievements[a.id] && a.test()) {
        state.achievements[a.id] = Date.now();
        state.activity.unshift({ text: `Achievement unlocked: ${a.title}`, icon: 'trophy', at: Date.now() });
        setTimeout(() => TL.toast(`Achievement unlocked: ${a.title}`), 300);
      }
    });
  };
  TL.resetProgress = function () {
    const theme = state.theme;
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, DEFAULT(), { theme });
    TL.save();
  };
  TL.ago = function (t) {
    const s = Math.round((Date.now() - t) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    const d = Math.round(s / 86400);
    return d === 1 ? 'yesterday' : d + ' days ago';
  };

  /* ---------------- UI helpers ---------------- */
  let toastTimer;
  TL.toast = function (msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  };
  TL.confirm = function (title, bodyHtml, okLabel) {
    return new Promise((resolve) => {
      const m = document.getElementById('modal');
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = bodyHtml;
      const ok = document.getElementById('modalOk'), cancel = document.getElementById('modalCancel');
      ok.textContent = okLabel || 'Confirm';
      m.hidden = false;
      cancel.focus();
      const done = (v) => { m.hidden = true; ok.onclick = cancel.onclick = m.onclick = null; document.removeEventListener('keydown', onKey); resolve(v); };
      const onKey = (e) => { if (e.key === 'Escape') done(false); };
      ok.onclick = () => done(true);
      cancel.onclick = () => done(false);
      m.onclick = (e) => { if (e.target === m) done(false); };
      document.addEventListener('keydown', onKey);
    });
  };
  TL.copy = function (text) {
    const ok = () => TL.toast('Copied to clipboard');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, () => fallback());
    else fallback();
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { TL.toast('Copy failed: select the text manually'); }
      ta.remove();
    }
  };
  // Simple segmented control: returns HTML; wire with TL.bindSeg.
  TL.seg = (name, options, value) => `<div class="seg" role="group" data-seg="${name}">${options.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === value}">${l}</button>`).join('')}</div>`;
  TL.bindSeg = function (root, name, onChange) {
    const g = root.querySelector(`[data-seg="${name}"]`);
    g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      onChange(b.dataset.v);
    });
    return {
      set(v) { g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === String(v))); }
    };
  };
  TL.cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  TL.shuffle = function (a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  TL.pick = (a) => a[Math.floor(Math.random() * a.length)];
  TL.rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
})();
