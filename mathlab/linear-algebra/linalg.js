/* Exact linear algebra over the rationals (BigInt fractions), plus a few
   numeric routines (polynomial roots, Jacobi eigen-solver) for eigenvalues
   and the SVD. No dependencies; works in any modern browser or Node. */
(function (root) {
  'use strict';
  const babs = x => (x < 0n ? -x : x);
  const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };

  class Q {
    constructor(n, d = 1n) {
      n = BigInt(n); d = BigInt(d);
      if (d === 0n) throw new Error('Division by zero');
      if (d < 0n) { n = -n; d = -d; }
      const g = bgcd(n, d) || 1n;
      this.n = n / g; this.d = d / g;
    }
    static of(v) {
      if (v instanceof Q) return v;
      if (typeof v === 'bigint') return new Q(v);
      if (typeof v === 'number') {
        if (Number.isInteger(v)) return new Q(BigInt(v));
        return Q.parse(String(v));
      }
      return Q.parse(String(v));
    }
    static parse(s) {
      s = String(s).trim().replace(/−/g, '-');
      if (!s) throw new Error('Empty entry');
      let m = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
      if (m) return new Q(BigInt(m[1]), BigInt(m[2]));
      m = s.match(/^([+-]?)(\d*)\.?(\d*)(?:e([+-]?\d+))?$/i);
      if (m && (m[2] || m[3])) {
        const sign = m[1] === '-' ? -1n : 1n;
        const digits = BigInt((m[2] || '0') + (m[3] || ''));
        let exp = -(m[3] || '').length + (m[4] ? parseInt(m[4], 10) : 0);
        let n = sign * digits, d = 1n;
        if (exp >= 0) n *= 10n ** BigInt(exp); else d = 10n ** BigInt(-exp);
        return new Q(n, d);
      }
      throw new Error('Cannot read "' + s + '" as a number. Use integers, decimals or fractions like 3/4.');
    }
    add(b) { b = Q.of(b); return new Q(this.n * b.d + b.n * this.d, this.d * b.d); }
    sub(b) { b = Q.of(b); return new Q(this.n * b.d - b.n * this.d, this.d * b.d); }
    mul(b) { b = Q.of(b); return new Q(this.n * b.n, this.d * b.d); }
    div(b) { b = Q.of(b); return new Q(this.n * b.d, this.d * b.n); }
    neg() { return new Q(-this.n, this.d); }
    isZero() { return this.n === 0n; }
    isOne() { return this.n === 1n && this.d === 1n; }
    eq(b) { b = Q.of(b); return this.n === b.n && this.d === b.d; }
    sign() { return this.n > 0n ? 1 : this.n < 0n ? -1 : 0; }
    toNumber() { return Number(this.n) / Number(this.d); }
    toString() { return this.d === 1n ? String(this.n) : this.n + '/' + this.d; }
    tex() {
      if (this.d === 1n) return String(this.n);
      const s = this.n < 0n ? '-' : '';
      return s + '\\tfrac{' + babs(this.n) + '}{' + this.d + '}';
    }
  }
  const Z = () => new Q(0n), ONE = () => new Q(1n);

  /* ---------- parsing & formatting ---------- */
  function parseMatrix(text) {
    const rows = String(text).trim().split(/\n|;/).map(r => r.trim()).filter(Boolean)
      .map(r => r.replace(/[\[\]]/g, '').split(/[\s,]+/).filter(Boolean).map(Q.parse));
    if (!rows.length) throw new Error('Enter at least one row.');
    const c = rows[0].length;
    rows.forEach((r, i) => { if (r.length !== c) throw new Error('Row ' + (i + 1) + ' has ' + r.length + ' entries but row 1 has ' + c + '.'); });
    return rows;
  }
  const clone = A => A.map(r => r.slice());
  const dims = A => [A.length, A[0] ? A[0].length : 0];
  const identity = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? ONE() : Z())));
  const transpose = A => A[0].map((_, j) => A.map(r => r[j]));
  function mul(A, B) {
    const [m, k] = dims(A), [k2, n] = dims(B);
    if (k !== k2) throw new Error('Cannot multiply a ' + m + '×' + k + ' matrix by a ' + k2 + '×' + n + ' matrix: inner sizes differ.');
    return A.map(r => Array.from({ length: n }, (_, j) => r.reduce((s, a, t) => s.add(a.mul(B[t][j])), Z())));
  }
  function add(A, B, sgn = 1) {
    const [m, n] = dims(A), [p, q] = dims(B);
    if (m !== p || n !== q) throw new Error('Sizes differ: ' + m + '×' + n + ' and ' + p + '×' + q + '.');
    return A.map((r, i) => r.map((a, j) => (sgn > 0 ? a.add(B[i][j]) : a.sub(B[i][j]))));
  }
  const scale = (A, c) => A.map(r => r.map(a => a.mul(c)));
  const texMatrix = (A, aug) => {
    const n = A[0].length;
    const spec = aug ? 'c'.repeat(aug) + '|' + 'c'.repeat(n - aug) : 'c'.repeat(n);
    return '\\left[\\begin{array}{' + spec + '}' + A.map(r => r.map(x => x.tex()).join(' & ')).join(' \\\\ ') + '\\end{array}\\right]';
  };
  const texVec = v => texMatrix(v.map(x => [x]));

  /* ---------- row reduction with recorded steps ---------- */
  function rref(A0, opts = {}) {
    const A = clone(A0), [m, n] = dims(A), steps = [], pivots = [];
    const limit = opts.cols == null ? n : opts.cols;
    let r = 0, swaps = 0, detScale = ONE();
    for (let c = 0; c < limit && r < m; c++) {
      let p = -1;
      for (let i = r; i < m; i++) if (!A[i][c].isZero()) { p = i; break; }
      if (p < 0) continue;
      if (p !== r) { [A[p], A[r]] = [A[r], A[p]]; swaps++; steps.push({ op: 'R_{' + (r + 1) + '} \\leftrightarrow R_{' + (p + 1) + '}', M: clone(A) }); }
      const piv = A[r][c];
      if (!piv.isOne()) {
        detScale = detScale.mul(piv);
        A[r] = A[r].map(x => x.div(piv));
        steps.push({ op: 'R_{' + (r + 1) + '} \\to ' + ONE().div(piv).tex() + '\\,R_{' + (r + 1) + '}', M: clone(A) });
      }
      const ops = [];
      for (let i = 0; i < m; i++) {
        if (i === r || A[i][c].isZero()) continue;
        const f = A[i][c];
        A[i] = A[i].map((x, j) => x.sub(f.mul(A[r][j])));
        ops.push('R_{' + (i + 1) + '} \\to R_{' + (i + 1) + '} ' + (f.sign() > 0 ? '- ' + f.tex() : '+ ' + f.neg().tex()) + 'R_{' + (r + 1) + '}');
      }
      if (ops.length) steps.push({ op: ops.join(',\\; '), M: clone(A) });
      pivots.push(c); r++;
    }
    return { R: A, pivots, steps, rank: pivots.length, swaps, detScale };
  }

  function det(A) {
    const [m, n] = dims(A);
    if (m !== n) throw new Error('Determinant needs a square matrix (this one is ' + m + '×' + n + ').');
    const { rank, swaps, detScale } = rref(A);
    if (rank < n) return Z();
    return swaps % 2 ? detScale.neg() : detScale;
  }

  function inverse(A) {
    const [m, n] = dims(A);
    if (m !== n) throw new Error('Only square matrices can be invertible (this one is ' + m + '×' + n + ').');
    const I = identity(n), aug = A.map((r, i) => r.concat(I[i]));
    const res = rref(aug, { cols: n });
    const left = res.R.map(r => r.slice(0, n));
    const ok = res.rank === n && left.every((r, i) => r.every((x, j) => (i === j ? x.isOne() : x.isZero())));
    return { inv: ok ? res.R.map(r => r.slice(n)) : null, steps: res.steps, aug: res.R };
  }

  function nullSpace(A) {
    const [, n] = dims(A), { R, pivots } = rref(A);
    const free = [...Array(n).keys()].filter(j => !pivots.includes(j));
    return free.map(f => {
      const v = Array.from({ length: n }, () => Z());
      v[f] = ONE();
      pivots.forEach((pc, i) => { v[pc] = R[i][f].neg(); });
      return v;
    });
  }
  function colSpace(A) { const { pivots } = rref(A); return pivots.map(j => A.map(r => r[j])); }
  function rowSpace(A) { const { R, rank } = rref(A); return R.slice(0, rank); }

  /* Solve Ax = b; returns {consistent, particular, homogeneous} */
  function solve(A, b) {
    const [m, n] = dims(A);
    if (b.length !== m) throw new Error('b must have ' + m + ' entries to match A.');
    const aug = A.map((r, i) => r.concat([b[i]]));
    const res = rref(aug, { cols: n });
    const inconsistent = res.R.some(r => r.slice(0, n).every(x => x.isZero()) && !r[n].isZero());
    if (inconsistent) return { consistent: false, steps: res.steps, R: res.R };
    const xp = Array.from({ length: n }, () => Z());
    res.pivots.forEach((pc, i) => { xp[pc] = res.R[i][n]; });
    return { consistent: true, particular: xp, homogeneous: nullSpace(A), steps: res.steps, R: res.R, pivots: res.pivots };
  }

  const dot = (u, v) => u.reduce((s, x, i) => s.add(x.mul(v[i])), Z());

  /* Gram–Schmidt on a list of vectors (exact, unnormalised) */
  function gramSchmidt(vs) {
    const out = [], skipped = [];
    vs.forEach((v, k) => {
      let w = v.slice();
      out.forEach(u => {
        const c = dot(v, u).div(dot(u, u));
        w = w.map((x, i) => x.sub(c.mul(u[i])));
      });
      if (w.every(x => x.isZero())) skipped.push(k); else out.push(w);
    });
    return { ortho: out, skipped };
  }

  /* characteristic polynomial coefficients via Faddeev–LeVerrier:
     returns [c_n=1, c_{n-1}, ..., c_0] for det(tI - A) */
  function charPoly(A) {
    const [m, n] = dims(A);
    if (m !== n) throw new Error('Eigenvalues need a square matrix.');
    let M = identity(n).map(r => r.map(() => Z()));
    const c = [ONE()];
    const I = identity(n);
    for (let k = 1; k <= n; k++) {
      M = add(mul(A, M), scale(I, c[k - 1]));
      const AM = mul(A, M);
      const tr = AM.reduce((s, r, i) => s.add(r[i]), Z());
      c.push(tr.div(new Q(BigInt(-k))));
    }
    return c;
  }
  function texPoly(c, v = '\\lambda') {
    const n = c.length - 1; let s = '';
    c.forEach((a, i) => {
      if (a.isZero()) return;
      const p = n - i;
      const neg = a.sign() < 0, abs = neg ? a.neg() : a;
      const coef = (abs.isOne() && p > 0) ? '' : abs.tex();
      s += (s ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + coef + (p > 1 ? v + '^{' + p + '}' : p === 1 ? v : '');
    });
    return s || '0';
  }
  /* rational roots of an integer-normalised polynomial, with multiplicity */
  function rationalRoots(c) {
    let L = c.reduce((l, a) => { const g = bgcd(l, a.d); return l / g * a.d; }, 1n);
    let p = c.map(a => a.mul(new Q(L)).n); // integer coeffs, highest first
    const roots = [];
    const evalP = (poly, r) => poly.reduce((s, a) => s.mul(r).add(Q.of(a)), Z());
    const divide = (poly, r) => { // synthetic division by (x - r); returns rational poly
      const out = []; let acc = Z();
      poly.forEach(a => { acc = acc.mul(r).add(a); out.push(acc); });
      out.pop(); return out;
    };
    let poly = p.map(x => new Q(x));
    const divisors = x => { x = babs(x); const d = []; if (x === 0n) return [0n]; for (let i = 1n; i * i <= x && i < 100000n; i++) if (x % i === 0n) { d.push(i); d.push(x / i); } return [...new Set(d)]; };
    let guard = 0;
    while (poly.length > 1 && guard++ < 50) {
      if (poly[poly.length - 1].isZero()) { roots.push(Z()); poly = poly.slice(0, -1); continue; }
      // re-integerise
      L = poly.reduce((l, a) => { const g = bgcd(l, a.d); return l / g * a.d; }, 1n);
      const ip = poly.map(a => a.mul(new Q(L)).n);
      const cands = [];
      for (const pn of divisors(ip[ip.length - 1])) for (const qd of divisors(ip[0])) { cands.push(new Q(pn, qd)); cands.push(new Q(-pn, qd)); }
      const r = cands.find(x => evalP(poly, x).isZero());
      if (!r) break;
      roots.push(r); poly = divide(poly, r);
    }
    return { roots, rest: poly };
  }
  /* all complex roots numerically (Durand–Kerner) */
  function polyRoots(cf) {
    const a = cf.map(x => x.toNumber()), n = a.length - 1;
    if (n < 1) return [];
    const lead = a[0], b = a.map(x => x / lead);
    let z = Array.from({ length: n }, (_, k) => ({ re: Math.cos(2 * Math.PI * k / n + 0.4) * 1.3, im: Math.sin(2 * Math.PI * k / n + 0.4) * 1.3 }));
    const cm = (p, q) => ({ re: p.re * q.re - p.im * q.im, im: p.re * q.im + p.im * q.re });
    const cd = (p, q) => { const d = q.re * q.re + q.im * q.im || 1e-300; return { re: (p.re * q.re + p.im * q.im) / d, im: (p.im * q.re - p.re * q.im) / d }; };
    const ev = x => b.reduce((s, c) => { const t = cm(s, x); return { re: t.re + c, im: t.im }; }, { re: 0, im: 0 });
    for (let it = 0; it < 800; it++) {
      let delta = 0;
      z = z.map((zi, i) => {
        let den = { re: 1, im: 0 };
        z.forEach((zj, j) => { if (i !== j) den = cm(den, { re: zi.re - zj.re, im: zi.im - zj.im }); });
        const step = cd(ev(zi), den);
        delta = Math.max(delta, Math.hypot(step.re, step.im));
        return { re: zi.re - step.re, im: zi.im - step.im };
      });
      if (delta < 1e-14) break;
    }
    return z.map(c => ({ re: Math.abs(c.re) < 1e-10 ? 0 : c.re, im: Math.abs(c.im) < 1e-9 ? 0 : c.im }));
  }

  function eigen(A) {
    const n = A.length, cp = charPoly(A);
    const { roots, rest } = rationalRoots(cp);
    const mult = new Map();
    roots.forEach(r => { const k = r.toString(); mult.set(k, { r, m: (mult.get(k)?.m || 0) + 1 }); });
    const exact = [...mult.values()].map(({ r, m }) => {
      const B = A.map((row, i) => row.map((x, j) => (i === j ? x.sub(r) : x)));
      const basis = nullSpace(B);
      return { value: r, alg: m, geo: basis.length, basis };
    });
    const other = rest.length > 1 ? polyRoots(rest) : [];
    const diagonalizable = other.length === 0 ? exact.every(e => e.alg === e.geo) : null;
    return { cp, exact, other, diagonalizable, n };
  }

  /* ---------- numeric (floating point) helpers ---------- */
  const toNum = A => A.map(r => r.map(x => (x instanceof Q ? x.toNumber() : x)));
  function jacobiEigen(S) { // symmetric numeric matrix
    const n = S.length; const A = S.map(r => r.slice());
    const V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    for (let sweep = 0; sweep < 100; sweep++) {
      let off = 0;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] ** 2;
      if (off < 1e-22) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
        for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
        for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
      }
    }
    const order = [...Array(n).keys()].sort((i, j) => A[j][j] - A[i][i]);
    return { values: order.map(i => A[i][i]), vectors: order.map(i => V.map(r => r[i])) };
  }
  function svd(Aq) {
    const A = toNum(Aq), m = A.length, n = A[0].length;
    const AtA = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0)));
    const { values, vectors } = jacobiEigen(AtA);
    const sig = values.map(v => Math.sqrt(Math.max(v, 0)));
    const tol = 1e-10 * Math.max(1, sig[0] || 0);
    const U = [];
    sig.forEach((s, k) => { if (s > tol) U.push(A.map(r => r.reduce((t, a, j) => t + a * vectors[k][j], 0) / s)); });
    return { sigma: sig, V: vectors, U, rank: U.length, m, n };
  }
  const fmt = x => { if (Math.abs(x) < 1e-10) return '0'; const r = Math.round(x * 1e4) / 1e4; return String(r); };

  const api = { Q, parseMatrix, clone, dims, identity, transpose, mul, add, scale, texMatrix, texVec, rref, det, inverse,
    nullSpace, colSpace, rowSpace, solve, dot, gramSchmidt, charPoly, texPoly, rationalRoots, polyRoots, eigen, jacobiEigen, svd, toNum, fmt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LA = api;
})(typeof window !== 'undefined' ? window : globalThis);
