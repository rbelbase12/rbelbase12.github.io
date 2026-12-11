/* Linear Algebra Lab: lessons, transformation explorer, matrix workbench. */
{
const $ = id => document.getElementById(id);
const M = window.MODULES, Q = LA.Q;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const probe = document.createElement('span'); probe.hidden = true; document.body.appendChild(probe);
const col = (v, a) => { probe.style.color = 'var(' + v + ')'; const c = getComputedStyle(probe).color; if (a == null) return c; const m = c.match(/[\d.]+/g) || [0, 0, 0]; return 'rgba(' + m[0] + ',' + m[1] + ',' + m[2] + ',' + a + ')'; };

/* ---------- MathJax ---------- */
function typeset(el) {
  const MJ = window.MathJax;
  if (MJ && MJ.typesetPromise) {
    (MJ.startup && MJ.startup.promise ? MJ.startup.promise : Promise.resolve())
      .then(() => { MJ.typesetClear && MJ.typesetClear([el]); return MJ.typesetPromise([el]); })
      .catch(() => {});
  } // otherwise MathJax will typeset the whole page when it loads
}

/* ---------- saved progress ---------- */
const KEY = 'linear-algebra-lab-v1';
let store = { done: {}, last: 'm1' };
try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

/* ---------- lessons ---------- */
let cur = 0;
function renderToc() {
  let html = '', part = '';
  M.forEach((m, i) => {
    if (m.part !== part) { part = m.part; html += '<h4>' + esc(part) + '</h4>'; }
    html += '<a href="#' + m.id + '" data-i="' + i + '" class="' + (i === cur ? 'on' : '') + '"><span>' + (i + 1) + '</span><span>' + esc(m.title) + '</span><span class="ck">' + (store.done[m.id] ? '✓' : '') + '</span></a>';
  });
  $('toc').innerHTML = html;
  $('tocsel').innerHTML = M.map((m, i) => '<option value="' + i + '"' + (i === cur ? ' selected' : '') + '>' + (i + 1) + '. ' + esc(m.title) + (store.done[m.id] ? '  ✓' : '') + '</option>').join('');
  const n = M.filter(m => store.done[m.id]).length;
  $('pcount').textContent = n + ' of ' + M.length;
  $('pbar').style.width = (100 * n / M.length) + '%';
}
function renderLesson(i, scroll) {
  cur = i; const m = M[i]; store.last = m.id; save();
  const quiz = m.quiz.map((q, k) => '<div class="qz" data-k="' + k + '"><p>' + (k + 1) + '. ' + q.q + '</p><div class="opts">' +
    q.o.map((o, j) => '<button type="button" data-j="' + j + '">' + o + '</button>').join('') + '</div><p class="fb" hidden></p></div>').join('');
  $('lesson').innerHTML =
    '<p class="kick">Lesson ' + (i + 1) + ' of ' + M.length + ' · ' + esc(m.part) + ' · Friedberg ' + esc(m.ref) + '</p>' +
    '<h2>' + esc(m.title) + '</h2>' +
    '<div class="goals"><b>In this lesson you will</b><ul>' + m.goals.map(g => '<li>' + g + '</li>').join('') + '</ul></div>' +
    '<h3>Key ideas</h3>' + m.concept +
    '<h3>Worked example</h3><div class="ex">' + m.example + '</div>' +
    (m.try && m.try.length ? '<div class="row" style="margin-top:10px">' + m.try.map((t, k) => '<button type="button" class="go" data-try="' + k + '">Try it: ' + esc(t.t) + '</button>').join('') +
      (m.try.some(t => /^-?[\d./]+ -?[\d./]+\n-?[\d./]+ -?[\d./]+$/.test(t.A)) ? '<button type="button" data-ex="1">Show in the explorer</button>' : '') + '</div>' : '') +
    '<h3>Practice problems</h3><ol class="prac">' + m.practice.map(p => '<li>' + p.q + '<details><summary>Show solution</summary><div>' + p.s + '</div></details></li>').join('') + '</ol>' +
    '<h3>Quick check</h3><p class="note" style="margin-top:0">Answer all ' + m.quiz.length + ' correctly to complete the lesson.</p>' + quiz +
    '<p class="done-msg" id="donemsg"' + (store.done[m.id] ? '' : ' hidden') + '>✓ Lesson complete.</p>' +
    '<div class="pager">' + (i > 0 ? '<button type="button" data-go="' + (i - 1) + '">← ' + esc(M[i - 1].title) + '</button>' : '<span></span>') +
    (i < M.length - 1 ? '<button type="button" class="go" data-go="' + (i + 1) + '">' + esc(M[i + 1].title) + ' →</button>' : '') + '</div>';
  renderToc();
  typeset($('lesson'));
  if (scroll) $('learn').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}
const quizState = {};
$('lesson').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const m = M[cur];
  if (b.dataset.go) { location.hash = M[+b.dataset.go].id; return; }
  if (b.dataset.try) { const t = m.try[+b.dataset.try]; loadBench(t); return; }
  if (b.dataset.ex) { const t = m.try.find(t => /^-?[\d./]+ -?[\d./]+\n-?[\d./]+ -?[\d./]+$/.test(t.A)); const v = LA.parseMatrix(t.A).flat().map(x => x.toNumber()); setMat(v); $('explore').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
  const qz = b.closest('.qz');
  if (qz && b.dataset.j != null) {
    const k = +qz.dataset.k, q = m.quiz[k], j = +b.dataset.j, fb = qz.querySelector('.fb');
    qz.querySelectorAll('.opts button').forEach(x => x.classList.remove('right', 'wrong'));
    const ok = j === q.a;
    b.classList.add(ok ? 'right' : 'wrong');
    fb.hidden = false; fb.className = 'fb ' + (ok ? 'yes' : 'no');
    fb.innerHTML = (ok ? 'Correct. ' : 'Not quite. ') + (ok ? q.w : 'Try another answer.');
    typeset(fb);
    const st = quizState[m.id] = quizState[m.id] || {};
    st[k] = ok;
    if (m.quiz.every((_, n) => st[n]) && !store.done[m.id]) { store.done[m.id] = true; save(); renderToc(); $('donemsg').hidden = false; }
  }
});
$('toc').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; });
$('tocsel').addEventListener('change', e => { location.hash = M[+e.target.value].id; });
function route() {
  const h = location.hash.slice(1), i = M.findIndex(m => m.id === h);
  if (i >= 0) renderLesson(i, true);
}
addEventListener('hashchange', route);

/* ---------- section highlight ---------- */
const navLinks = [...document.querySelectorAll('.stepnav a')];
const secObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.dataset.s === en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => secObs.observe($(a.dataset.s)));

/* ---------- canvas helpers ---------- */
function fit(cv) {
  const r = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
  const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); return { g, w, h };
}
function arrow(g, x0, y0, x1, y1, col, wd) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), hd = Math.min(12, L * 0.4);
  g.strokeStyle = g.fillStyle = col; g.lineWidth = wd;
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(a) * hd * 0.6, y1 - Math.sin(a) * hd * 0.6); g.stroke();
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - hd * Math.cos(a - 0.4), y1 - hd * Math.sin(a - 0.4)); g.lineTo(x1 - hd * Math.cos(a + 0.4), y1 - hd * Math.sin(a + 0.4)); g.closePath(); g.fill();
}
function eig2(a, b, c, d) {
  const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
  if (disc < -1e-12) return { complex: true, re: tr / 2, im: Math.sqrt(-disc) / 2 };
  const s = Math.sqrt(Math.max(disc, 0)), ls = [(tr + s) / 2, (tr - s) / 2];
  const vecs = ls.map(l => {
    let v = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : null;
    return v;
  });
  if (!vecs[0]) { // diagonal matrix
    if (Math.abs(a - d) < 1e-9) return { complex: false, ls, vecs: [], all: true };
    return { complex: false, ls: [a, d], vecs: [[1, 0], [0, 1]] };
  }
  return { complex: false, ls, vecs: Math.abs(disc) < 1e-12 ? [vecs[0]] : vecs };
}
/* draw a transformed plane: shared by the hero and the explorer */
function drawPlane(cv, A, o) {
  const { g, w, h } = fit(cv);
  const span = o.span, sc = Math.min(w, h) / (2 * span), cx = w / 2, cy = h / 2;
  const P = (x, y) => [cx + (A[0] * x + A[1] * y) * sc, cy - (A[2] * x + A[3] * y) * sc];
  const P0 = (x, y) => [cx + x * sc, cy - y * sc];
  g.clearRect(0, 0, w, h);
  if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h); }
  const N = Math.ceil(span * Math.max(w, h) / Math.min(w, h)) + 1;
  // original grid
  g.lineWidth = 1; g.strokeStyle = o.grid0;
  for (let k = -N; k <= N; k++) { g.beginPath(); let p = P0(k, -N), q = P0(k, N); g.moveTo(...p); g.lineTo(...q); p = P0(-N, k); q = P0(N, k); g.moveTo(...p); g.lineTo(...q); g.stroke(); }
  g.strokeStyle = o.axis0; g.lineWidth = 1.2; g.beginPath(); g.moveTo(...P0(-N, 0)); g.lineTo(...P0(N, 0)); g.moveTo(...P0(0, -N)); g.lineTo(...P0(0, N)); g.stroke();
  if (o.showGrid) {
    const M2 = 3 * N; g.strokeStyle = o.grid1; g.lineWidth = 1.1;
    for (let k = -M2; k <= M2; k++) { g.beginPath(); g.moveTo(...P(k, -M2)); g.lineTo(...P(k, M2)); g.moveTo(...P(-M2, k)); g.lineTo(...P(M2, k)); g.stroke(); }
    g.strokeStyle = o.axis1; g.lineWidth = 2; g.beginPath(); g.moveTo(...P(-M2, 0)); g.lineTo(...P(M2, 0)); g.moveTo(...P(0, -M2)); g.lineTo(...P(0, M2)); g.stroke();
  }
  if (o.eig) {
    const e = eig2(...A);
    if (!e.complex) {
      g.setLineDash([7, 6]); g.strokeStyle = o.eig; g.lineWidth = 2;
      e.vecs.forEach(v => { const L = Math.hypot(...v), u = [v[0] / L, v[1] / L], R = span * 3; g.beginPath(); g.moveTo(...P0(-u[0] * R, -u[1] * R)); g.lineTo(...P0(u[0] * R, u[1] * R)); g.stroke(); });
      g.setLineDash([]);
    }
  }
  if (o.square) {
    g.fillStyle = o.square; g.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...P(...p))); g.closePath(); g.fill();
  }
  if (o.circle) {
    g.strokeStyle = o.circle; g.lineWidth = 2; g.setLineDash([2, 4]); g.beginPath(); for (let t = 0; t <= 100; t++) { const a = t / 100 * 2 * Math.PI; g[t ? 'lineTo' : 'moveTo'](...P0(Math.cos(a), Math.sin(a))); } g.stroke(); g.setLineDash([]);
    g.lineWidth = 2.5; g.beginPath(); for (let t = 0; t <= 100; t++) { const a = t / 100 * 2 * Math.PI; g[t ? 'lineTo' : 'moveTo'](...P(Math.cos(a), Math.sin(a))); } g.stroke();
  }
  if (o.e1) { arrow(g, cx, cy, ...P(1, 0), o.e1, 3); arrow(g, cx, cy, ...P(0, 1), o.e2, 3); }
  return { sc, cx, cy, P, P0 };
}

/* ---------- hero animation ---------- */
{
  const cv = $('hero'), mats = [[1, 0, 0, 1], [1, 1, 0, 1], [2, 1, 1, 2], [0, -1, 1, 0], [1.5, 0, 0, 0.6], [1, 0.5, 0.5, 1], [-1, 0, 0, 1], [1, 0, 0, 1]];
  let t0 = performance.now(), paused = reduceMotion, tp = 0, raf;
  const ease = x => x * x * (3 - 2 * x);
  function frame(now) {
    const t = paused ? tp : Math.max(0, (now - t0) / 2600), k = Math.floor(t) % (mats.length - 1), f = ease(Math.min(1, (t % 1) * 1.6));
    const A = mats[k].map((v, i) => v + (mats[k + 1][i] - v) * f);
    drawPlane(cv, A, { span: 3.2, grid0: 'rgba(255,255,255,.10)', axis0: 'rgba(255,255,255,.22)', showGrid: true, grid1: 'rgba(255,255,255,.38)', axis1: 'rgba(255,255,255,.75)', square: 'rgba(255,255,255,.22)', e1: '#ffb59a', e2: '#9ff0e3' });
    if (!paused) raf = requestAnimationFrame(frame);
  }
  if (reduceMotion) { tp = 2.9; $('hpause').textContent = 'Play animation'; $('hpause').setAttribute('aria-pressed', 'true'); }
  $('hpause').addEventListener('click', () => {
    paused = !paused;
    if (paused) { tp = (performance.now() - t0) / 2600; cancelAnimationFrame(raf); frame(); } else { t0 = performance.now() - tp * 2600; raf = requestAnimationFrame(frame); }
    $('hpause').textContent = paused ? 'Play animation' : 'Pause animation'; $('hpause').setAttribute('aria-pressed', String(paused));
  });
  const heroObs = new ResizeObserver(() => frame(performance.now())); heroObs.observe(cv);
  frame(performance.now());
}

/* ---------- transformation explorer ---------- */
const EX = { A: [1, 1, 0.5, 1.5], x: [1.5, 1], view: [1, 1, 0.5, 1.5], drag: false, animT: null };
const ids = ['a', 'b', 'c', 'd'];
const presets = [
  ['Identity', [1, 0, 0, 1]], ['Rotate 90°', [0, -1, 1, 0]], ['Rotate 30°', [0.866, -0.5, 0.5, 0.866]], ['Shear', [1, 1, 0, 1]],
  ['Reflect in y = x', [0, 1, 1, 0]], ['Project onto x-axis', [1, 0, 0, 0]], ['Stretch', [2, 0, 0, 0.5]], ['Singular', [1, 2, 0.5, 1]],
  ['Eigen example', [4, 1, 2, 3]], ['Symmetric', [2, 1, 1, 2]]
];
$('presets').innerHTML = presets.map((p, i) => '<button type="button" data-p="' + i + '">' + p[0] + '</button>').join('');
$('presets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) animateTo(presets[+b.dataset.p][1]); });
const fmtN = x => { const r = Math.round(x * 1000) / 1000; return Object.is(r, -0) ? '0' : String(r); };
function setMat(v, fromSlider) {
  EX.A = v.slice(); EX.view = v.slice();
  ids.forEach((k, i) => { if (document.activeElement !== $('e' + k)) $('e' + k).value = fmtN(v[i]); if (!fromSlider) $('s' + k).value = v[i]; });
  drawEx(); stats();
}
function animateTo(v) {
  if (reduceMotion) { setMat(v); return; }
  const from = EX.view.slice(), t0 = performance.now();
  cancelAnimationFrame(EX.animT);
  ids.forEach((k, i) => { $('e' + k).value = fmtN(v[i]); $('s' + k).value = v[i]; });
  EX.A = v.slice(); stats();
  const step = now => { const f = Math.min(1, (now - t0) / 700), e = f * f * (3 - 2 * f); EX.view = from.map((a, i) => a + (v[i] - a) * e); drawEx(); if (f < 1) EX.animT = requestAnimationFrame(step); };
  EX.animT = requestAnimationFrame(step);
}
ids.forEach((k, i) => {
  $('s' + k).addEventListener('input', e => { const v = EX.A.slice(); v[i] = +e.target.value; setMat(v, true); });
  $('e' + k).addEventListener('input', e => { const n = parseFloat(e.target.value); if (isFinite(n)) { const v = EX.A.slice(); v[i] = n; setMat(v); } });
});
$('anim').addEventListener('click', () => { const tgt = EX.A.slice(); EX.view = [1, 0, 0, 1]; animateTo(tgt); });
['oGrid', 'oSq', 'oCirc', 'oEig'].forEach(id => $(id).addEventListener('change', drawEx));
let exGeom = null;
function drawEx() {
  const cv = $('ex'), A = EX.view;
  const ext = Math.max(2.2, ...[[1, 0], [0, 1], [1, 1], EX.x].map(([x, y]) => Math.max(Math.abs(A[0] * x + A[1] * y), Math.abs(A[2] * x + A[3] * y)) + 0.6));
  const span = Math.min(8, Math.max(3, ext));
  exGeom = drawPlane(cv, A, {
    span, grid0: col('--grid'), axis0: col('--axis'), showGrid: $('oGrid').checked,
    grid1: col('--c1', 0.35), axis1: col('--c1'),
    square: $('oSq').checked ? col('--c1', 0.2) : null,
    circle: $('oCirc').checked ? col('--c4') : null, eig: $('oEig').checked ? col('--c6') : null,
    e1: col('--c2'), e2: col('--c3')
  });
  const g = cv.getContext('2d'), { P, P0, cx, cy } = exGeom, x = EX.x;
  arrow(g, cx, cy, ...P0(...x), col('--c4'), 2.5);
  arrow(g, cx, cy, ...P(...x), col('--c5'), 2.5);
  const [px, py] = P0(...x); g.fillStyle = col('--c4'); g.beginPath(); g.arc(px, py, 7, 0, 7); g.fill();
  g.font = '600 14px "IBM Plex Sans",sans-serif'; g.fillStyle = col('--c4'); g.fillText('x', px + 9, py - 8);
  const [qx, qy] = P(...x); g.fillStyle = col('--c5'); g.fillText('Ax', qx + 8, qy - 8);
}
function stats() {
  const [a, b, c, d] = EX.A, det = a * d - b * c, tr = a + d, e = eig2(a, b, c, d);
  const rank = Math.abs(det) > 1e-9 ? 2 : (Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d) > 1e-9 ? 1 : 0);
  const ev = e.complex ? fmtN(e.re) + ' ± ' + fmtN(e.im) + 'i' : (e.ls[0] === e.ls[1] || Math.abs(e.ls[0] - e.ls[1]) < 1e-9 ? fmtN(e.ls[0]) + ' (double)' : fmtN(e.ls[0]) + ', ' + fmtN(e.ls[1]));
  const x = EX.x, Ax = [a * x[0] + b * x[1], c * x[0] + d * x[1]];
  const items = [
    ['det A', fmtN(det), Math.abs(det) < 1e-9 ? 'area squashed to 0: not invertible' : 'areas scale by ' + fmtN(Math.abs(det)) + (det < 0 ? ', orientation flips' : '')],
    ['trace A', fmtN(tr), 'sum of the eigenvalues'],
    ['eigenvalues', ev, e.complex ? 'no real eigenvector: it rotates every line' : e.all ? 'every vector is an eigenvector' : 'dashed lines are mapped onto themselves'],
    ['rank', String(rank), rank === 2 ? 'onto the whole plane' : rank === 1 ? 'the plane collapses onto a line' : 'everything goes to 0'],
    ['x', '(' + fmtN(x[0]) + ', ' + fmtN(x[1]) + ')', 'drag the purple point'],
    ['Ax', '(' + fmtN(Ax[0]) + ', ' + fmtN(Ax[1]) + ')', '= ' + fmtN(x[0]) + '·col 1 + ' + fmtN(x[1]) + '·col 2']
  ];
  $('exstats').innerHTML = items.map(([k, v, s]) => '<div><span>' + k + '</span><strong>' + esc(v) + '</strong><span>' + esc(s) + '</span></div>').join('');
}
{
  const cv = $('ex');
  const toWorld = ev => { const r = cv.getBoundingClientRect(), { sc, cx, cy } = exGeom; return [Math.round(((ev.clientX - r.left) - cx) / sc * 10) / 10, Math.round((cy - (ev.clientY - r.top)) / sc * 10) / 10]; };
  cv.addEventListener('pointerdown', ev => { EX.drag = true; cv.setPointerCapture(ev.pointerId); EX.x = toWorld(ev); drawEx(); stats(); });
  cv.addEventListener('pointermove', ev => { if (EX.drag) { EX.x = toWorld(ev); drawEx(); stats(); } });
  cv.addEventListener('pointerup', () => { EX.drag = false; });
  const exObs = new ResizeObserver(drawEx); exObs.observe(cv);
}
$('toBench').addEventListener('click', () => { const A = EX.A.map(fmtN); loadBench({ op: 'eigen', A: A[0] + ' ' + A[1] + '\n' + A[2] + ' ' + A[3] }); });

/* ---------- matrix workbench ---------- */
const OPS = [
  ['rref', 'Row reduce (RREF)'], ['spaces', 'Rank and bases'], ['det', 'Determinant'], ['inv', 'Inverse'],
  ['solve', 'Solve Ax = b'], ['lsq', 'Least squares'], ['eigen', 'Eigenvalues'], ['gs', 'Gram–Schmidt'],
  ['svd', 'SVD (decimal)'], ['mul', 'A · B'], ['add', 'A + B'], ['tr', 'Transpose']
];
let curOp = 'solve';
$('ops').innerHTML = OPS.map(([k, l]) => '<button type="button" data-op="' + k + '">' + l + '</button>').join('');
$('ops').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { curOp = b.dataset.op; runBench(); } });
function loadBench(t) {
  $('wA').value = t.A; $('wB').value = t.B != null ? t.B : ''; curOp = t.op; runBench();
  $('bench').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}
const tm = A => '\\(' + LA.texMatrix(A) + '\\)', tmD = (A, aug) => '\\[' + LA.texMatrix(A, aug) + '\\]';
const tv = v => LA.texVec(v);
const num = x => '\\(' + x.tex() + '\\)';
function primitive(v) { // scale a rational vector to integers with no common factor
  const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const L = v.reduce((l, x) => l / g(l, x.d) * x.d, 1n);
  let w = v.map(x => x.n * (L / x.d)); const G = w.reduce((a, b) => g(a, b), 0n) || 1n;
  w = w.map(x => x / G); const first = w.find(x => x !== 0n);
  if (first < 0n) w = w.map(x => -x);
  return w.map(x => new Q(x));
}
function stepsHtml(steps, aug) {
  if (!steps.length) return '<p>No row operations needed.</p>';
  return '<details' + (steps.length <= 8 ? ' open' : '') + '><summary>Show ' + steps.length + ' row-operation step' + (steps.length > 1 ? 's' : '') + '</summary><ol class="steps">' +
    steps.map(s => '<li>\\(' + s.op + '\\)<div class="scroll">' + tmD(s.M, aug) + '</div></li>').join('') + '</ol></details>';
}
function combo(vs) { return vs.map(v => tv(v)).join(',\\ '); }
function needB(m) {
  const t = $('wB').value.trim(); if (!t) throw new Error('Enter b in the second box.');
  const B = LA.parseMatrix(t);
  if (B.length === 1 && B[0].length === m) return B[0];
  if (B[0].length !== 1) throw new Error('b must be a single column (one number per line).');
  if (B.length !== m) throw new Error('b has ' + B.length + ' entries, but A has ' + m + ' rows.');
  return B.map(r => r[0]);
}
function runBench() {
  document.querySelectorAll('#ops button').forEach(b => b.classList.toggle('on', b.dataset.op === curOp));
  const out = $('out'); let h = '';
  try {
    const A = LA.parseMatrix($('wA').value), [m, n] = LA.dims(A);
    h += '<h4>' + esc(OPS.find(o => o[0] === curOp)[1]) + '</h4><div class="scroll">\\[A=' + LA.texMatrix(A) + '\\]</div>';
    if (curOp === 'rref') {
      const r = LA.rref(A);
      h += stepsHtml(r.steps) + '<h4>Reduced row echelon form</h4><div class="scroll">' + tmD(r.R) + '</div>' +
        '<p>Pivot columns: ' + (r.pivots.map(p => p + 1).join(', ') || 'none') + '. Rank ' + r.rank + '.</p>';
    } else if (curOp === 'spaces') {
      const r = LA.rref(A), N = LA.nullSpace(A), C = LA.colSpace(A), Rw = LA.rowSpace(A);
      h += '<div class="scroll">\\[\\mathrm{RREF}(A)=' + LA.texMatrix(r.R) + '\\]</div>' +
        '<p><b>Rank</b> ' + r.rank + ' &nbsp; <b>Nullity</b> ' + N.length + ' &nbsp; Check: ' + r.rank + ' + ' + N.length + ' = ' + n + ' columns ✓</p>' +
        '<h4>Column space (range) basis</h4><p>Pivot columns of the original A:</p><div class="scroll">\\[' + (C.length ? '\\left\\{' + combo(C) + '\\right\\}' : '\\varnothing\\ (\\text{the zero space})') + '\\]</div>' +
        '<h4>Row space basis</h4><p>Nonzero rows of the RREF:</p><div class="scroll">\\[' + (Rw.length ? '\\left\\{' + Rw.map(v => '(' + v.map(x => x.tex()).join(',') + ')').join(',\\ ') + '\\right\\}' : '\\varnothing') + '\\]</div>' +
        '<h4>Null space basis</h4><p>' + (N.length ? 'One vector per free variable (set it to 1, the others to 0):' : 'Only the zero vector, so the columns are linearly independent.') + '</p>' +
        (N.length ? '<div class="scroll">\\[\\left\\{' + combo(N) + '\\right\\}\\]</div>' : '') +
        (N.length ? '<p class="note">These vectors also span the orthogonal complement of the row space.</p>' : '');
    } else if (curOp === 'det') {
      if (m !== n) throw new Error('Determinant needs a square matrix (this one is ' + m + '×' + n + ').');
      const d = LA.det(A), r = LA.rref(A);
      h += '<p style="font-size:20px">\\(\\det A=' + d.tex() + '\\)</p>';
      if (n <= 4 && n >= 2) {
        const minor = j => A.slice(1).map(row => row.filter((_, k) => k !== j));
        const terms = A[0].map((a, j) => ({ a, s: j % 2 ? -1 : 1, d: LA.det(minor(j)) }));
        h += '<h4>Cofactor expansion along row 1</h4><div class="scroll">\\[' + terms.map((t, j) => (j ? (t.s > 0 ? ' + ' : ' - ') : (t.s > 0 ? '' : '-')) + '(' + t.a.tex() + ')\\det' + LA.texMatrix(minor(j))).join('') + '\\]</div>' +
          '<div class="scroll">\\[=' + terms.map((t, j) => (j ? (t.s > 0 ? ' + ' : ' - ') : '') + '(' + t.a.tex() + ')(' + t.d.tex() + ')').join('') + '=' + d.tex() + '\\]</div>';
      }
      h += '<h4>By row reduction</h4><p>' + (r.rank < n ? 'The matrix has rank ' + r.rank + ' &lt; ' + n + ', so the determinant is 0.' :
        r.swaps + ' row swap' + (r.swaps === 1 ? '' : 's') + '; the pivots divided out multiply to \\(' + r.detScale.tex() + '\\), so \\(\\det A=(-1)^{' + r.swaps + '}\\cdot' + r.detScale.tex() + '=' + d.tex() + '\\).') + '</p>' + stepsHtml(r.steps);
      h += '<p>' + (d.isZero() ? '<span class="pill no">Singular</span> not invertible.' : '<span class="pill">Invertible</span> \\(|\\det A|=' + (d.sign() < 0 ? d.neg() : d).tex() + '\\) is the ' + (n === 2 ? 'area' : n === 3 ? 'volume' : 'volume') + ' scale factor.') + '</p>';
    } else if (curOp === 'inv') {
      const r = LA.inverse(A);
      h += '<p>Row reduce \\([A\\mid I]\\):</p>' + stepsHtml(r.steps, n);
      h += r.inv ? '<h4>Inverse</h4><div class="scroll">\\[A^{-1}=' + LA.texMatrix(r.inv) + '\\]</div><p class="note">Check: \\(AA^{-1}=I\\). Try A · B with B set to this inverse.</p>'
        : '<p><span class="pill no">Not invertible</span> The left half cannot become \\(I\\): rank ' + LA.rref(A).rank + ' &lt; ' + n + '.</p>';
    } else if (curOp === 'solve') {
      const b = needB(m), s = LA.solve(A, b);
      h += '<div class="scroll">\\[b=' + tv(b) + '\\]</div><p>Row reduce \\([A\\mid b]\\):</p>' + stepsHtml(s.steps, n) + '<div class="scroll">\\[\\mathrm{RREF}=' + LA.texMatrix(s.R, n) + '\\]</div>';
      if (!s.consistent) h += '<p><span class="pill no">No solution</span> A row reads \\(0=c\\) with \\(c\\neq0\\), so \\(b\\) is not in the column space of \\(A\\). Try least squares for the best approximate solution.</p>';
      else {
        const H = s.homogeneous, free = [...Array(n).keys()].filter(j => !s.pivots.includes(j)), names = ['s', 't', 'u', 'v', 'w', 'r', 'p', 'q'];
        h += H.length === 0 ? '<p><span class="pill">Unique solution</span></p><div class="scroll">\\[x=' + tv(s.particular) + '\\]</div>'
          : '<p><span class="pill">Infinitely many solutions</span> Free variable' + (free.length > 1 ? 's' : '') + ': ' + free.map((j, k) => '\\(x_{' + (j + 1) + '}=' + (names[k] || 'c_{' + k + '}') + '\\)').join(', ') + '</p><div class="scroll">\\[x=' + tv(s.particular) + H.map((v, k) => '+' + (names[k] || 'c_{' + k + '}') + tv(v)).join('') + '\\]</div><p class="note">A particular solution plus the null space of A.</p>';
      }
    } else if (curOp === 'lsq') {
      const b = needB(m), At = LA.transpose(A), AtA = LA.mul(At, A), Atb = LA.mul(At, b.map(x => [x])).map(r => r[0]);
      const s = LA.solve(AtA, Atb);
      h += '<p>Normal equations \\(A^tA\\,\\hat x=A^tb\\):</p><div class="scroll">\\[' + LA.texMatrix(AtA) + '\\hat x=' + tv(Atb) + '\\]</div>';
      const x = s.particular, Ax = LA.mul(A, x.map(v => [v])).map(r => r[0]), res = b.map((v, i) => v.sub(Ax[i])), e2 = LA.dot(res, res);
      h += (s.homogeneous.length ? '<p>The columns of A are dependent, so there are many least-squares solutions; one is shown (add any vector of \\(N(A)\\)).</p>' : '<p><span class="pill">Unique least-squares solution</span></p>') +
        '<div class="scroll">\\[\\hat x=' + tv(x) + '\\approx(' + x.map(v => LA.fmt(v.toNumber())).join(',\\ ') + ')\\]</div>' +
        '<p>Projection of b onto the column space and the error:</p><div class="scroll">\\[A\\hat x=' + tv(Ax) + ',\\quad b-A\\hat x=' + tv(res) + ',\\quad \\|b-A\\hat x\\|^2=' + e2.tex() + '\\]</div>' +
        (n === 2 && A.every(r => r[0].isOne()) ? '<p>Best-fit line: \\(y=' + x[0].tex() + (x[1].sign() < 0 ? '' : '+') + x[1].tex() + 't\\)</p>' : '') +
        (e2.isZero() ? '<p class="note">The error is 0: the system was consistent.</p>' : '');
    } else if (curOp === 'eigen') {
      if (m !== n) throw new Error('Eigenvalues need a square matrix.');
      const E = LA.eigen(A); E.exact.sort((p, q) => q.value.sub(p.value).sign());
      h += '<p>Characteristic polynomial:</p><div class="scroll">\\[\\det(\\lambda I-A)=' + LA.texPoly(E.cp) + '\\]</div>';
      let tr = Q.of(0); A.forEach((r, i) => { tr = tr.add(r[i]); });
      if (E.exact.length) {
        h += '<table class="tv"><thead><tr><th>Eigenvalue</th><th>Alg. mult.</th><th>Geo. mult.</th><th>Eigenvector basis</th></tr></thead><tbody>' +
          E.exact.map(e => '<tr><td>' + num(e.value) + '</td><td>' + e.alg + '</td><td>' + e.geo + '</td><td>\\(' + e.basis.map(v => tv(primitive(v))).join(',\\ ') + '\\)</td></tr>').join('') + '</tbody></table>';
      }
      if (E.other.length) {
        const real = E.other.filter(z => z.im === 0), cplx = E.other.filter(z => z.im !== 0);
        h += '<p>' + (E.exact.length ? 'Other eigenvalues' : 'Eigenvalues') + ' (not rational, shown to 4 decimals): ' + E.other.map(z => z.im === 0 ? LA.fmt(z.re) : LA.fmt(z.re) + (z.im < 0 ? ' − ' : ' + ') + LA.fmt(Math.abs(z.im)) + 'i').join(', ') + '.</p>';
        if (cplx.length) h += '<p class="note">Complex eigenvalues come in conjugate pairs: no real eigenvector for them, so A is not diagonalizable over \\(\\mathbb{R}\\).</p>';
        const symm = A.every((r, i) => r.every((x, j) => x.eq(A[j][i])));
        if (symm) {
          const J = LA.jacobiEigen(LA.toNum(A));
          h += '<p>A is symmetric, so here are orthonormal eigenvectors (decimal):</p><table class="tv"><thead><tr><th>λ</th><th>unit eigenvector</th></tr></thead><tbody>' + J.values.map((l, k) => '<tr><td>' + LA.fmt(l) + '</td><td>(' + J.vectors[k].map(LA.fmt).join(', ') + ')</td></tr>').join('') + '</tbody></table>';
        } else if (real.length) h += '<p class="note">For an irrational eigenvalue, find eigenvectors from \\(N(A-\\lambda I)\\) by hand.</p>';
      }
      h += '<p class="note">Check: eigenvalues sum to \\(\\mathrm{tr}A=' + tr.tex() + '\\) and multiply to \\(\\det A=' + LA.det(A).tex() + '\\).</p>';
      const distinctOther = E.other.length && E.other.every((z, i) => E.other.every((w, j) => i === j || Math.hypot(z.re - w.re, z.im - w.im) > 1e-7));
      if (E.diagonalizable === true) {
        const cols = [], dg = [];
        E.exact.forEach(e => e.basis.forEach(v => { cols.push(primitive(v)); dg.push(e.value); }));
        const Qm = LA.transpose(cols), D = dg.map((x, i) => dg.map((_, j) => (i === j ? x : Q.of(0))));
        h += '<p><span class="pill">Diagonalizable</span> \\(A=QDQ^{-1}\\) with</p><div class="scroll">\\[Q=' + LA.texMatrix(Qm) + ',\\quad D=' + LA.texMatrix(D) + '\\]</div>';
      } else if (E.diagonalizable === false) {
        h += '<p><span class="pill no">Not diagonalizable</span> Some eigenvalue has geometric multiplicity smaller than its algebraic multiplicity, so there are too few independent eigenvectors.</p>';
      } else if (distinctOther && E.exact.every(e => e.alg === e.geo)) {
        h += E.other.some(z => z.im !== 0) ? '<p><span class="pill no">Not diagonalizable over ℝ</span> It is diagonalizable over ℂ, since the eigenvalues are distinct.</p>' : '<p><span class="pill">Diagonalizable</span> All eigenvalues are real and each eigenspace is full size.</p>';
      }
    } else if (curOp === 'gs') {
      const W = LA.transpose(A), r = LA.gramSchmidt(W);
      h += '<p>Applied to the columns \\(w_1,\\dots,w_{' + n + '}\\) of A:</p><ol class="steps">' + r.ortho.map((v, k) => '<li>\\(v_{' + (k + 1) + '}=' + tv(v) + ',\\ \\ \\|v_{' + (k + 1) + '}\\|^2=' + LA.dot(v, v).tex() + '\\)</li>').join('') + '</ol>';
      if (r.skipped.length) h += '<p class="note">Column' + (r.skipped.length > 1 ? 's ' : ' ') + r.skipped.map(k => k + 1).join(', ') + ' gave the zero vector (already in the span of the earlier columns), so ' + (r.skipped.length > 1 ? 'they were' : 'it was') + ' skipped.</p>';
      h += '<h4>Orthonormal basis (decimal)</h4><table class="tv"><thead><tr><th>vector</th><th>exact</th><th>decimal</th></tr></thead><tbody>' + r.ortho.map((v, k) => {
        const n2 = LA.dot(v, v), L = Math.sqrt(n2.toNumber());
        return '<tr><td>\\(u_{' + (k + 1) + '}\\)</td><td>\\(\\dfrac{1}{\\sqrt{' + n2.tex() + '}}' + tv(v) + '\\)</td><td>(' + v.map(x => LA.fmt(x.toNumber() / L)).join(', ') + ')</td></tr>';
      }).join('') + '</tbody></table>';
      const orth = r.ortho.every((u, i) => r.ortho.every((w, j) => i === j || LA.dot(u, w).isZero()));
      h += '<p class="note">Check: every pair has inner product 0 ' + (orth ? '✓' : '✗') + '</p>';
    } else if (curOp === 'svd') {
      const s = LA.svd(A), f = LA.fmt, mt = R => '\\begin{bmatrix}' + R.map(r => r.map(f).join(' & ')).join('\\\\') + '\\end{bmatrix}';
      h += '<p>Singular values (square roots of the eigenvalues of \\(A^tA\\)):</p><p style="font-size:19px">\\(' + s.sigma.map((x, i) => '\\sigma_{' + (i + 1) + '}=' + f(x)).join(',\\ ') + '\\)</p>' +
        '<p><b>Rank</b> ' + s.rank + ' (number of nonzero singular values)</p>' +
        '<div class="scroll">\\[V=' + mt(LA.transpose(s.V)) + '\\quad U_r=' + (s.U.length ? mt(LA.transpose(s.U)) : '\\varnothing') + '\\]</div>' +
        '<p class="note">Columns of V are orthonormal eigenvectors of \\(A^tA\\); \\(u_i=Av_i/\\sigma_i\\) for each nonzero \\(\\sigma_i\\). So \\(A=\\sum\\sigma_iu_iv_i^t\\). Values are rounded to 4 decimals.</p>' +
        (m === 2 && n === 2 ? '<p class="note">In the explorer, turn on "Unit circle → ellipse": its semi-axes have lengths ' + s.sigma.map(f).join(' and ') + '.</p>' : '');
    } else if (curOp === 'mul' || curOp === 'add') {
      const t = $('wB').value.trim(); if (!t) throw new Error('Enter B in the second box.');
      const B = LA.parseMatrix(t), C = curOp === 'mul' ? LA.mul(A, B) : LA.add(A, B);
      h += '<div class="scroll">\\[' + LA.texMatrix(A) + (curOp === 'mul' ? '' : '+') + LA.texMatrix(B) + '=' + LA.texMatrix(C) + '\\]</div>' +
        (curOp === 'mul' ? '<p class="note">Entry (i, j) is row i of A dotted with column j of B; column j of AB is A times column j of B.</p>' : '');
    } else if (curOp === 'tr') {
      h += '<div class="scroll">\\[A^t=' + LA.texMatrix(LA.transpose(A)) + '\\]</div>';
    }
  } catch (err) { h += '<p class="err">' + esc(err.message) + '</p>'; }
  out.innerHTML = h; typeset(out);
}

/* redraw canvases when the theme changes */
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', drawEx);
const themeObs = new MutationObserver(drawEx); themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- start ---------- */
const startI = Math.max(0, M.findIndex(m => m.id === location.hash.slice(1)));
renderLesson(location.hash && M.some(m => m.id === location.hash.slice(1)) ? startI : Math.max(0, M.findIndex(m => m.id === store.last)), false);
if (M.some(m => m.id === location.hash.slice(1))) setTimeout(() => $('learn').scrollIntoView(), 50);
setMat(EX.A);
runBench();
}
