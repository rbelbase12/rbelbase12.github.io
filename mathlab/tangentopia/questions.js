/* Tangentopia question bank.
   Every question is generated fresh, so replays never repeat exactly.
   A generator returns {kind, prompt, choices, answer, explain, graph?}.
   Text uses $...$ for inline math (rendered with KaTeX). */
(function () {
  const R = String.raw;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (v === 0) v = rnd(a, b); return v; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const par = (n) => (n < 0 ? `(${n})` : String(n));

  // Reduced fraction as TeX
  function fr(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + R`\frac{${Math.abs(n)}}{${d}}`;
  }
  // One term (n/d) x^p
  function mono(n, d, p, v = 'x') {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    const a = Math.abs(n);
    const vs = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
    let c;
    if (d === 1) c = a === 1 && vs ? '' : String(a);
    else c = R`\frac{${a}}{${d}}`;
    return { neg: n < 0, s: c + vs };
  }
  // Polynomial from terms [n, p] or [n, d, p]
  function poly(terms, v = 'x') {
    let out = '';
    for (const t of terms) {
      const [n, d, p] = t.length === 2 ? [t[0], 1, t[1]] : t;
      if (n === 0) continue;
      const m = mono(n, d, p, v);
      out += out ? (m.neg ? ' - ' : ' + ') + m.s : (m.neg ? '-' : '') + m.s;
    }
    return out || '0';
  }
  // c / x^p as TeX
  function over(c, p) {
    if (p === 0) return String(c);
    const den = p === 1 ? 'x' : `x^{${p}}`;
    return (c < 0 ? '-' : '') + R`\frac{${Math.abs(c)}}{${den}}`;
  }
  const cf = (t) => (t === '1' ? '' : t === '-1' ? '-' : t);
  const fx = (k, den) => (k < 0 ? '-' : '') + R`\frac{${Math.abs(k)}}{${den}}`;

  // Build a 4-choice multiple-choice question; duplicates are dropped
  function mc(o) {
    const ch = [o.ans]; const seen = new Set(ch);
    for (const w of o.wrong) { if (ch.length >= 4) break; if (!seen.has(w)) { seen.add(w); ch.push(w); } }
    let k = 0;
    while (ch.length < 4 && o.extra && k++ < 40) { const w = o.extra(); if (!seen.has(w)) { seen.add(w); ch.push(w); } }
    if (ch.length < 4) console.warn('Tangentopia: fewer than 4 choices', o.prompt);
    shuffle(ch);
    return { kind: 'mc', prompt: o.prompt, choices: ch, answer: ch.indexOf(o.ans), explain: o.explain, graph: o.graph || null, review: o.ans };
  }

  /* ---------- Level 1: Limits ---------- */
  const limits = {
    substitute() {
      const a = nz(-3, 3), b = rnd(-5, 5), c = rnd(-6, 6), k = nz(-3, 3);
      const v = a * k * k + b * k + c;
      return mc({
        prompt: R`Evaluate $\displaystyle\lim_{x\to ${k}} \left(${poly([[a, 2], [b, 1], [c, 0]])}\right)$`,
        ans: String(v),
        wrong: [String(a * k * k - b * k + c), String(-v), String(a * k + b + c)],
        extra: () => String(v + nz(-6, 6)),
        explain: R`Polynomials are continuous, so you can substitute directly: $${[[a, 2], [b, 1], [c, 0]].filter((t) => t[0]).map(([q, p]) => q + (p ? R`\cdot${par(k)}` + (p > 1 ? '^2' : '') : '')).join(' + ').replace(/\+ -/g, '- ')} = ${v}$.`
      });
    },
    factor() {
      const r = nz(-4, 4); let s = rnd(-5, 5); while (s === r) s = rnd(-5, 5);
      const num = poly([[1, 2], [-(r + s), 1], [r * s, 0]]);
      const den = poly([[1, 1], [-r, 0]]);
      const other = poly([[1, 1], [-s, 0]]);
      return mc({
        prompt: R`Evaluate $\displaystyle\lim_{x\to ${r}} \frac{${num}}{${den}}$`,
        ans: String(r - s),
        wrong: ['0', R`\text{does not exist}`, String(r + s), String(s - r)],
        extra: () => String(r - s + nz(-3, 3)),
        explain: R`Substituting gives $\tfrac{0}{0}$, so factor first: $${num} = (${den})(${other})$. Cancel $(${den})$, then substitute: $${r} - ${par(s)} = ${r - s}$.`
      });
    },
    infinity() {
      const p = nz(-6, 6), q = rnd(1, 5), b = rnd(-5, 5), c = nz(-7, 7);
      const kind = pick(['same', 'same', 'lower', 'higher']);
      let num, ans, why;
      const den = poly([[q, 2], [c, 0]]);
      if (kind === 'same') { num = poly([[p, 2], [b, 1]]); ans = fr(p, q); why = R`The top and bottom both have degree 2, so the limit is the ratio of leading coefficients: $\tfrac{${p}}{${q}}$, which simplifies to $${ans}$.`; }
      else if (kind === 'lower') { num = poly([[p, 1], [b, 0]]); ans = '0'; why = R`The bottom has the higher degree (2 versus 1), so the fraction shrinks toward $0$ as $x$ grows.`; }
      else { num = poly([[p, 3], [b, 0]]); ans = p > 0 ? R`\infty` : R`-\infty`; why = R`The top has the higher degree (3 versus 2), so the fraction grows without bound. The leading coefficient is ${p > 0 ? 'positive' : 'negative'}, so it heads to $${ans}$.`; }
      return mc({
        prompt: R`Evaluate $\displaystyle\lim_{x\to\infty} \frac{${num}}{${den}}$`,
        ans, wrong: [fr(p, q), '0', R`\infty`, R`-\infty`, fr(q, p), fr(b, q)],
        explain: why
      });
    },
    trig() {
      const k = rnd(2, 9), m = pick([1, 1, 2, 3, 4, 5]);
      const ans = fr(k, m);
      return mc({
        prompt: R`Evaluate $\displaystyle\lim_{x\to 0} \frac{\sin(${k}x)}{${m === 1 ? '' : m}x}$`,
        ans, wrong: ['1', '0', fr(m, k), R`\text{does not exist}`, String(k)],
        explain: R`Use $\displaystyle\lim_{u\to0}\frac{\sin u}{u} = 1$. Rewrite as $\frac{${k}}{${m}}\cdot\frac{\sin(${k}x)}{${k}x}$, which approaches $\frac{${k}}{${m}}\cdot 1 = ${ans}$.`
      });
    },
    graphHole() {
      const a = rnd(-2, 2), m = pick([-2, -1, 1, 2]), b = rnd(-2, 2);
      const L = m * a + b, y2 = L + pick([-3, -2, 2, 3]);
      return mc({
        prompt: R`The graph shows $y = f(x)$. What is $\displaystyle\lim_{x\to ${a}} f(x)$?`,
        ans: String(L), wrong: [String(y2), R`\text{does not exist}`, String(L + (L > 0 ? -1 : 1))],
        graph: { f: (x) => m * x + b, xmin: -4, xmax: 4, holes: [[a, L]], dots: [[a, y2]] },
        explain: R`A limit asks where the graph is heading as $x$ gets close to $${a}$, not the value at $x=${a}$. From both sides the curve approaches the open circle at height $${L}$. The filled dot, $f(${a}) = ${y2}$, does not change the limit.`
      });
    }
  };

  /* ---------- Level 2: Power rule ---------- */
  const power = {
    polynomial() {
      const pw = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3).sort((x, y) => y - x);
      const t = pw.map((p) => [nz(-7, 7), p]);
      const d = t.filter(([, p]) => p > 0).map(([a, p]) => [a * p, p - 1]);
      const w1 = t.filter(([, p]) => p > 0).map(([a, p]) => [a * p, p]);
      const w2 = t.filter(([, p]) => p > 0).map(([a, p]) => [a, p - 1]);
      const w3 = t.map(([a, p]) => (p > 0 ? [a * p, p - 1] : [a, 0]));
      const steps = t.map(([a, p]) => R`$\frac{d}{dx}\big(${poly([[a, p]])}\big) = ${poly([[a * p, Math.max(p - 1, 0)]])}$`).join(', ');
      return mc({
        prompt: R`Find $f'(x)$ for $f(x) = ${poly(t)}$`,
        ans: poly(d), wrong: [poly(w1), poly(w2), poly(w3), poly(d.map(([a, p], i) => [i === 0 ? -a : a, p]))],
        explain: R`Power rule, term by term: $\frac{d}{dx}x^n = nx^{n-1}$, and constants have derivative $0$. ${steps}.`
      });
    },
    negative() {
      const a = nz(-5, 5), n = rnd(1, 3);
      return mc({
        prompt: R`Find $\dfrac{dy}{dx}$ for $y = ${over(a, n)}$`,
        ans: over(-a * n, n + 1), wrong: [over(a * n, n + 1), over(-a * n, n - 1), over(-a, n + 1), over(-a * n, n)],
        explain: R`Rewrite as $y = ${a}x^{-${n}}$. The power rule gives $${a}\cdot(-${n})x^{-${n + 1}} = ${over(-a * n, n + 1)}$. Note the exponent goes down to $-${n + 1}$, not up.`
      });
    },
    root() {
      const a = rnd(1, 9), A = a === 1 ? '' : a;
      if (Math.random() < 0.5) {
        const g = gcd(a, 2), num = a / g, den = 2 / g;
        const ans = den === 1 ? R`\frac{${num}}{\sqrt{x}}` : R`\frac{${num}}{2\sqrt{x}}`;
        return mc({
          prompt: R`Find $f'(x)$ for $f(x) = ${A}\sqrt{x}$`,
          ans, wrong: [R`\frac{${a}}{\sqrt{x}}`, cf(fr(a, 2)) + R`\sqrt{x}`, fr(2 * a, 3) + R`x^{3/2}`, '-' + ans, R`\frac{${2 * a}}{\sqrt{x}}`],
          explain: R`Write $\sqrt{x} = x^{1/2}$. Then $\frac{d}{dx}\,${A}x^{1/2} = ${a}\cdot\tfrac12 x^{-1/2} = ${ans}$.`
        });
      }
      const g = gcd(a, 3), num = a / g, den = 3 / g;
      const ans = den === 1 ? R`\frac{${num}}{\sqrt[3]{x^2}}` : R`\frac{${num}}{3\sqrt[3]{x^2}}`;
      return mc({
        prompt: R`Find $f'(x)$ for $f(x) = ${A}\sqrt[3]{x}$`,
        ans, wrong: [R`\frac{${a}}{\sqrt[3]{x^2}}`, cf(fr(a, 3)) + R`\sqrt[3]{x^2}`, fr(3 * a, 4) + R`x^{4/3}`, '-' + ans, R`\frac{${a}}{3\sqrt[3]{x}}`],
        explain: R`Write $\sqrt[3]{x} = x^{1/3}$. Then $\frac{d}{dx}\,${A}x^{1/3} = ${a}\cdot\tfrac13 x^{-2/3} = ${ans}$, since $\tfrac13 - 1 = -\tfrac23$.`
      });
    },
    evaluate() {
      const a = nz(-3, 3), b = nz(-4, 4), k = nz(-2, 3);
      const v = 3 * a * k * k + 2 * b * k;
      return mc({
        prompt: R`If $f(x) = ${poly([[a, 3], [b, 2]])}$, find $f'(${k})$.`,
        ans: String(v), wrong: [String(a * k ** 3 + b * k * k), String(3 * a * k + 2 * b), String(3 * a * k * k + b * k)],
        extra: () => String(v + nz(-5, 5)),
        explain: R`First differentiate: $f'(x) = ${poly([[3 * a, 2], [2 * b, 1]])}$. Then substitute $x = ${k}$: $${3 * a}\cdot${par(k)}^2 + ${2 * b}\cdot${par(k)} = ${v}$.`
      });
    }
  };

  /* ---------- Level 3: Product and quotient rules ---------- */
  const prodquo = {
    product() {
      const n = rnd(2, 5), c = pick([1, 1, 2, 3, 4]);
      const X = mono(c, 1, n).s, D = mono(n * c, 1, n - 1).s, X1 = mono(c, 1, n - 1).s;
      const v = pick(['exp', 'sin', 'cos', 'ln']);
      let f, ans, wrong, vt, vd;
      if (v === 'exp') { vt = 'e^x'; vd = 'e^x'; f = X + 'e^x'; ans = R`${D}e^x + ${X}e^x`; wrong = [D + 'e^x', R`${D}e^x - ${X}e^x`, R`${X}e^x`]; }
      if (v === 'sin') { vt = R`\sin x`; vd = R`\cos x`; f = X + R`\sin x`; ans = R`${D}\sin x + ${X}\cos x`; wrong = [D + R`\cos x`, R`${D}\sin x - ${X}\cos x`, R`${D}\cos x + ${X}\sin x`]; }
      if (v === 'cos') { vt = R`\cos x`; vd = R`-\sin x`; f = X + R`\cos x`; ans = R`${D}\cos x - ${X}\sin x`; wrong = ['-' + D + R`\sin x`, R`${D}\cos x + ${X}\sin x`, R`${D}\sin x - ${X}\cos x`]; }
      if (v === 'ln') { vt = R`\ln x`; vd = R`\tfrac{1}{x}`; f = X + R`\ln x`; ans = R`${D}\ln x + ${X1}`; wrong = [mono(n * c, 1, n - 2).s, D + R`\ln x`, R`${D}\ln x - ${X1}`]; }
      return mc({
        prompt: R`Differentiate $f(x) = ${f}$`, ans, wrong,
        explain: R`Product rule: $(uv)' = u'v + uv'$. Here $u = ${X}$, $u' = ${D}$, $v = ${vt}$, $v' = ${vd}$. A common slip is writing $u'v'$, which is not the derivative of a product.`
      });
    },
    linearQuotient() {
      let a, b, c, d;
      do { a = nz(-4, 4); b = rnd(-5, 5); c = nz(1, 3); d = nz(-5, 5); } while (a * d - b * c === 0);
      const N = poly([[a, 1], [b, 0]]), Dn = poly([[c, 1], [d, 0]]), sq = `(${Dn})^2`;
      const k = a * d - b * c;
      return mc({
        prompt: R`Differentiate $f(x) = \dfrac{${N}}{${Dn}}$`,
        ans: fx(k, sq), wrong: [fx(-k, sq), fr(a, c), fx(a * d + b * c, sq), fx(k, Dn)],
        explain: R`Quotient rule: $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$. Here $u' = ${a}$ and $v' = ${c}$, so the top is $${a}(${Dn}) - ${c}(${N})$. The $x$ terms cancel, leaving $${k}$. So $f'(x) = ${fx(k, sq)}$.`
      });
    },
    trigQuotient() {
      const u = pick(['sin', 'cos', 'exp', 'ln']), p = pick([1, 1, 2]);
      const U = { sin: R`\sin x`, cos: R`\cos x`, exp: 'e^x', ln: R`\ln x` }[u];
      const Ud = { sin: R`\cos x`, cos: R`-\sin x`, exp: 'e^x', ln: R`\tfrac{1}{x}` }[u];
      const V = p === 1 ? 'x' : 'x^2', Vd = p === 1 ? '1' : '2x';
      const P = p === 1 ? '' : '2';
      // simplified top: x*u' - p*u, over x^(p+1)
      const top = { sin: R`x\cos x - ${P}\sin x`, cos: R`-x\sin x - ${P}\cos x`, exp: R`xe^x - ${P}e^x`, ln: R`1 - ${P}\ln x` }[u];
      const swap = { sin: R`${P}\sin x - x\cos x`, cos: R`x\sin x + ${P}\cos x`, exp: R`${P}e^x - xe^x`, ln: R`${P}\ln x - 1` }[u];
      const plus = { sin: R`x\cos x + ${P}\sin x`, cos: R`-x\sin x + ${P}\cos x`, exp: R`xe^x + ${P}e^x`, ln: R`1 + ${P}\ln x` }[u];
      const D = p === 1 ? 'x^2' : 'x^3';
      const naive = p === 1 ? Ud : u === 'ln' ? R`\frac{1}{2x^2}` : R`\frac{${Ud}}{2x}`;
      return mc({
        prompt: R`Differentiate $f(x) = \dfrac{${U}}{${V}}$`,
        ans: R`\frac{${top}}{${D}}`, wrong: [R`\frac{${swap}}{${D}}`, R`\frac{${plus}}{${D}}`, naive, R`\frac{${top}}{${p === 1 ? 'x' : 'x^4'}}`],
        explain: R`Quotient rule with $u = ${U}$, $v = ${V}$: $\frac{u'v - uv'}{v^2} = \frac{(${Ud})(${V}) - (${U})(${Vd})}{${p === 1 ? 'x^2' : 'x^4'}}$.${p === 2 ? ' Cancel one factor of $x$ from top and bottom.' : ''} So $f'(x) = \frac{${top}}{${D}}$. Order matters: the $u'v$ term comes first.`
      });
    }
  };

  /* ---------- Level 4: Chain rule ---------- */
  const chain = {
    linearPower() {
      const a = rnd(2, 5), b = nz(-6, 6), n = rnd(3, 6);
      const I = poly([[a, 1], [b, 0]]);
      return mc({
        prompt: R`Differentiate $y = (${I})^{${n}}$`,
        ans: R`${n * a}(${I})^{${n - 1}}`, wrong: [R`${n}(${I})^{${n - 1}}`, R`${n * a}(${I})^{${n}}`, R`${a}(${I})^{${n - 1}}`, R`${(n - 1) * a}(${I})^{${n - 1}}`, R`${n * a}(${I})^{${n + 1}}`],
        explain: R`Chain rule: derivative of the outside times derivative of the inside. Outside: $u^{${n}} \to ${n}u^{${n - 1}}$. Inside: $${I} \to ${a}$. Multiply: $${n}\cdot${a}(${I})^{${n - 1}}$.`
      });
    },
    trigInner() {
      const k = rnd(2, 5), n = pick([2, 3]), kn = k * n;
      const I = `${k}x^{${n}}`, Id = `${kn}x${n - 1 === 1 ? '' : '^{' + (n - 1) + '}'}`;
      const o = pick(['sin', 'cos', 'exp']);
      if (o === 'sin') {
        return mc({
          prompt: R`Differentiate $y = \sin(${I})$`,
          ans: R`${Id}\cos(${I})`, wrong: [R`\cos(${I})`, R`${Id}\sin(${I})`, R`-${Id}\cos(${I})`, R`\cos(${Id})`],
          explain: R`Outside: $\sin u \to \cos u$. Inside: $${I} \to ${Id}$. Keep the inside unchanged in the outer derivative, then multiply: $\cos(${I})\cdot ${Id}$.`
        });
      }
      if (o === 'cos') {
        return mc({
          prompt: R`Differentiate $y = \cos(${I})$`,
          ans: R`-${Id}\sin(${I})`, wrong: [R`-\sin(${I})`, R`${Id}\sin(${I})`, R`-${Id}\cos(${I})`, R`-\sin(${Id})`],
          explain: R`Outside: $\cos u \to -\sin u$. Inside: $${I} \to ${Id}$. Multiply: $-\sin(${I})\cdot ${Id}$.`
        });
      }
      return mc({
        prompt: R`Differentiate $y = e^{${I}}$`,
        ans: R`${Id}e^{${I}}`, wrong: [R`e^{${I}}`, R`${I}e^{${I} - 1}`, R`e^{${Id}}`, R`${kn}e^{${I}}`],
        explain: R`The derivative of $e^u$ is $e^u\cdot u'$. With $u = ${I}$, $u' = ${Id}$, so $y' = ${Id}e^{${I}}$. The exponent does not drop by one: that rule is for $x^n$, not $e^u$.`
      });
    },
    sqrtInner() {
      const a = rnd(1, 4), c = rnd(1, 9), A = a === 1 ? '' : a;
      const I = `${A}x^2 + ${c}`;
      return mc({
        prompt: R`Differentiate $y = \sqrt{${I}}$`,
        ans: R`\frac{${A}x}{\sqrt{${I}}}`, wrong: [R`\frac{1}{2\sqrt{${I}}}`, R`\frac{${2 * a}x}{\sqrt{${I}}}`, R`\frac{${A}x}{2\sqrt{${I}}}`, R`\frac{${a === 1 ? 2 : A}x}{\sqrt{${I}}}`, R`\frac{x}{\sqrt{${I}}}`],
        explain: R`Write $y = (${I})^{1/2}$. Outside: $\tfrac12 u^{-1/2}$. Inside: $${2 * a}x$. Product: $\frac{${2 * a}x}{2\sqrt{${I}}} = \frac{${A}x}{\sqrt{${I}}}$.`
      });
    },
    lnInner() {
      const a = rnd(2, 6), b = nz(-7, 7), I = poly([[a, 1], [b, 0]]);
      return mc({
        prompt: R`Differentiate $y = \ln(${I})$`,
        ans: R`\frac{${a}}{${I}}`, wrong: [R`\frac{1}{${I}}`, R`\frac{${a}}{x}`, R`${a}\ln(${I})`],
        explain: R`The derivative of $\ln u$ is $\frac{u'}{u}$. Here $u = ${I}$ and $u' = ${a}$.`
      });
    },
    powerOfTrig() {
      const n = rnd(2, 5), k = pick([1, 1, 2, 3]), K = k === 1 ? '' : k;
      const ax = `${K}x`, nk = n * k;
      const pw = (f, m) => ('\\' + f + (m === 1 ? '' : `^{${m}}`) + `(${ax})`).replace('(x)', ' x');
      const C = pw('cos', n - 1), S = pw('sin', n - 1), c1 = pw('cos', 1), s1 = pw('sin', 1);
      if (Math.random() < 0.5) {
        return mc({
          prompt: R`Differentiate $y = ${pw('cos', n)}$`,
          ans: R`-${nk}${C}${s1}`, wrong: [R`${nk}${C}`, R`-${nk}${S}`, R`${nk}${C}${s1}`, R`-${n}${C}${s1}`, R`-${nk}${C}`],
          explain: R`$${pw('cos', n)}$ means $(${c1})^{${n}}$. Outside: $${n}u^{${n - 1}}$. Inside: $${c1} \to -${K}${s1}$. Multiply to get $-${nk}${C}${s1}$.`
        });
      }
      return mc({
        prompt: R`Differentiate $y = ${pw('sin', n)}$`,
        ans: R`${nk}${S}${c1}`, wrong: [R`${nk}${S}`, R`${nk}${C}`, R`-${nk}${S}${c1}`, R`${n}${S}${c1}`, R`${nk}${S}${s1}`],
        explain: R`$${pw('sin', n)}$ means $(${s1})^{${n}}$. Outside: $${n}u^{${n - 1}}$. Inside: $${s1} \to ${K}${c1}$. Multiply to get $${nk}${S}${c1}$.`
      });
    }
  };

  /* ---------- Level 5: Tangent lines and meaning ---------- */
  const curves = [
    { t: R`\frac{x^2}{2}`, f: (x) => x * x / 2, d: (x) => x, dt: 'x' },
    { t: 'x^2 - 2x', f: (x) => x * x - 2 * x, d: (x) => 2 * x - 2, dt: '2x - 2' },
    { t: R`\frac{x^3}{3} - x`, f: (x) => x ** 3 / 3 - x, d: (x) => x * x - 1, dt: 'x^2 - 1' },
    { t: R`4 - \frac{x^2}{2}`, f: (x) => 4 - x * x / 2, d: (x) => -x, dt: '-x' }
  ];
  const tangent = {
    slopeDial() {
      const c = pick(curves), x0 = rnd(-2, 2), m = c.d(x0);
      return {
        kind: 'slope', answer: m,
        prompt: R`Turn the red line until it is the tangent to $f(x) = ${c.t}$ at $x = ${x0}$.`,
        graph: { f: c.f, xmin: -4, xmax: 4, point: x0, tangent: true },
        review: R`m = ${m}`,
        explain: R`The tangent line's slope is the derivative at that point. $f'(x) = ${c.dt}$, so $f'(${x0}) = ${m}$. A slope within $0.3$ of that counts.`
      };
    },
    tangentLine() {
      const a = nz(-3, 3), c = rnd(-4, 4), m = 2 * a, y0 = a * a + c, b = y0 - m * a;
      return mc({
        prompt: R`Which line is tangent to $f(x) = ${poly([[1, 2], [c, 0]])}$ at $x = ${a}$?`,
        ans: R`y = ${poly([[m, 1], [b, 0]])}`,
        wrong: [R`y = ${poly([[m, 1], [y0, 0]])}`, R`y = ${poly([[2, 1], [y0 - 2 * a, 0]])}`, R`y = ${poly([[m, 1], [y0 + m * a, 0]])}`, R`y = ${poly([[a, 1], [y0 - a * a, 0]])}`],
        graph: { f: (x) => x * x + c, xmin: -5, xmax: 5, point: a },
        explain: R`Slope: $f'(x) = 2x$, so $m = f'(${a}) = ${m}$. Point: $f(${a}) = ${y0}$. Point-slope form: $y - ${par(y0)} = ${m}(x - ${par(a)})$, which simplifies to $y = ${poly([[m, 1], [b, 0]])}$.`
      });
    },
    signFromGraph() {
      const c = pick([curves[2], curves[3], curves[0]]);
      const x0 = pick([-2, -1, 0, 1, 2].filter((x) => Math.abs(c.f(x)) < 6));
      const m = c.d(x0);
      const word = m > 0 ? 'positive' : m < 0 ? 'negative' : 'zero';
      const why = m > 0 ? 'the curve is rising there, so the tangent line slopes up' : m < 0 ? 'the curve is falling there, so the tangent line slopes down' : 'the curve is flat there (a peak, valley, or level spot), so the tangent line is horizontal';
      return mc({
        prompt: R`The graph shows $y = f(x)$. At the marked point, what is the sign of $f'(x)$?`,
        ans: R`\text{${word}}`, wrong: [R`\text{positive}`, R`\text{negative}`, R`\text{zero}`, R`\text{undefined}`],
        graph: { f: c.f, xmin: -3.5, xmax: 3.5, point: x0 },
        explain: R`Read the derivative as steepness: ${why}. Here $f'(x) = ${c.dt}$, so $f'(${x0}) = ${m}$.`
      });
    },
    horizontal() {
      const k = nz(-4, 4), c = rnd(-5, 5);
      return mc({
        prompt: R`Where does $f(x) = ${poly([[1, 2], [-2 * k, 1], [c, 0]])}$ have a horizontal tangent line?`,
        ans: `x = ${k}`, wrong: [`x = ${-k}`, `x = ${2 * k}`, `x = ${c}`, 'x = 0'],
        extra: () => `x = ${nz(-8, 8)}`,
        explain: R`A horizontal tangent means slope $0$. Solve $f'(x) = 2x ${-2 * k < 0 ? '-' : '+'} ${Math.abs(2 * k)} = 0$ to get $x = ${k}$.`
      });
    },
    velocity() {
      const a = rnd(1, 4), b = rnd(-6, 6), c = rnd(0, 10), k = rnd(1, 5);
      const v = 2 * a * k + b, s = a * k * k + b * k + c;
      const u = R`\text{ m/s}`;
      return mc({
        prompt: R`A cart's position is $s(t) = ${poly([[a, 2], [b, 1], [c, 0]], 't')}$ meters after $t$ seconds. What is its velocity at $t = ${k}$?`,
        ans: v + u, wrong: [s + u, 2 * a * k + u, a * k + b + u],
        extra: () => v + nz(-5, 5) + u,
        explain: R`Velocity is the derivative of position: $v(t) = s'(t) = ${poly([[2 * a, 1], [b, 0]], 't')}$. At $t = ${k}$: $v = ${v}$ m/s. The value $s(${k}) = ${s}$ is where the cart is, not how fast it moves.`
      });
    }
  };

  /* ---------- Level 6: Antiderivatives and integrals ---------- */
  const integral = {
    polynomial() {
      const pw = shuffle([0, 1, 2, 3]).slice(0, 2).sort((x, y) => y - x);
      const t = pw.map((p) => [nz(-3, 3) * (Math.random() < 0.6 ? p + 1 : 1), p]);
      const F = poly(t.map(([a, p]) => [a, p + 1, p + 1]));
      return mc({
        prompt: R`Find $\displaystyle\int \left(${poly(t)}\right)\,dx$`,
        ans: F + ' + C',
        wrong: [F, poly(t.map(([a, p]) => [a * (p + 1), p + 1])) + ' + C', poly(t.filter(([, p]) => p > 0).map(([a, p]) => [a * p, p - 1])) + ' + C', poly(t.map(([a, p]) => [a, p + 1])) + ' + C'],
        explain: R`Reverse power rule: $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$. Raise each power by one and divide by the new power. The $+\,C$ matters: every function with this derivative differs by a constant. Check by differentiating your answer.`
      });
    },
    trig() {
      const k = rnd(2, 6), a = pick([1, 1, 2, 3, 4]), A = a === 1 ? '' : a;
      const q = fr(a, k), Q = q === '1' ? '' : q;
      if (Math.random() < 0.5) {
        return mc({
          prompt: R`Find $\displaystyle\int ${A}\cos(${k}x)\,dx$`,
          ans: R`${Q}\sin(${k}x) + C`, wrong: [R`${a * k}\sin(${k}x) + C`, R`-${Q}\sin(${k}x) + C`, R`${A}\sin(${k}x) + C`, R`${Q}\cos(${k}x) + C`],
          explain: R`Since $\frac{d}{dx}\sin(${k}x) = ${k}\cos(${k}x)$, divide by ${k} to cancel the factor the chain rule creates: $${A}\cdot\frac{1}{${k}}\sin(${k}x) + C = ${Q}\sin(${k}x) + C$.`
        });
      }
      return mc({
        prompt: R`Find $\displaystyle\int ${A}\sin(${k}x)\,dx$`,
        ans: R`-${Q}\cos(${k}x) + C`, wrong: [R`${Q}\cos(${k}x) + C`, R`-${a * k}\cos(${k}x) + C`, R`${a * k}\cos(${k}x) + C`, R`-${A}\cos(${k}x) + C`],
        explain: R`$\frac{d}{dx}\cos(${k}x) = -${k}\sin(${k}x)$, so undo both the minus sign and the factor ${k}: $-${Q}\cos(${k}x) + C$.`
      });
    },
    exp() {
      const k = rnd(2, 6), a = pick([1, 1, 2, 3, 4, 6]), A = a === 1 ? '' : a, s = pick(['', '', '-']);
      const q = fr(a, k), Q = q === '1' ? '' : q;
      return mc({
        prompt: R`Find $\displaystyle\int ${A}e^{${s}${k}x}\,dx$`,
        ans: R`${s}${Q}e^{${s}${k}x} + C`, wrong: [R`${s}${a * k}e^{${s}${k}x} + C`, R`${A}e^{${s}${k}x} + C`, R`${s === '-' ? '' : '-'}${Q}e^{${s}${k}x} + C`, R`\frac{${A}e^{${s}${k + 1}x}}{${k + 1}} + C`],
        explain: R`$\frac{d}{dx}e^{${s}${k}x} = ${s}${k}e^{${s}${k}x}$, so divide by $${s}${k}$ to undo it: $${s}${Q}e^{${s}${k}x} + C$. The power rule does not apply to $e^{x}$: the exponent is the variable, not a fixed number.`
      });
    },
    reciprocal() {
      const a = rnd(1, 9), b = pick([0, 0, 1, 2, 3, 4, 5]), A = a === 1 ? '1' : a, AL = a === 1 ? '' : a;
      const tail = b ? ` + ${b === 1 ? '' : b}x` : '', itail = b ? ` + ${b}` : '';
      return mc({
        prompt: R`Find $\displaystyle\int \left(\frac{${A}}{x}${itail}\right)dx$`.replace(R`\left(\frac{${A}}{x}\right)`, R`\frac{${A}}{x}\,`),
        ans: R`${AL}\ln|x|${tail} + C`, wrong: [R`-\frac{${A}}{x^2}${tail} + C`, R`${AL}\ln|x|${tail}`, R`\frac{${A}x^0}{0}${tail} + C`, R`${AL}\ln|x| + C`.replace(' + C', b ? ` + ${b} + C` : ' + x + C')],
        explain: R`The power rule fails for $x^{-1}$ (it would divide by zero). Instead, $\int \frac{1}{x}\,dx = \ln|x| + C$${b ? R`, and $\int ${b}\,dx = ${b === 1 ? '' : b}x$` : ''}. So the answer is $${AL}\ln|x|${tail} + C$.`
      });
    },
    areaLine() {
      let m, b; do { m = rnd(1, 4); b = rnd(1, 4); } while (m * b > 9 || m * b < 2); const A = fr(m * b * b, 2);
      return mc({
        prompt: R`Find the shaded area: $\displaystyle\int_0^{${b}} ${m === 1 ? '' : m}x\,dx$`,
        ans: A, wrong: [String(m * b), String(m * b * b), fr(m * b, 2), String(m)],
        extra: () => fr(m * b * b + 2 * nz(-3, 3), 2),
        graph: { f: (x) => m * x, xmin: -1, xmax: 5, shade: [0, b] },
        explain: R`The region is a triangle with base $${b}$ and height $${m * b}$, so the area is $\tfrac12\cdot${b}\cdot${m * b} = ${A}$. With the Fundamental Theorem: $\left[\tfrac{${m}x^2}{2}\right]_0^{${b}} = ${A}$.`
      });
    },
    areaParabola() {
      const c = pick([1, 1, 2]), top = c === 1 ? 3 : 2, a = rnd(0, top - 1), b = rnd(a + 1, top), C = c === 1 ? '' : c;
      const A = fr(c * (b ** 3 - a ** 3), 3);
      return mc({
        prompt: R`Find the shaded area: $\displaystyle\int_{${a}}^{${b}} ${C}x^2\,dx$`,
        ans: A, wrong: [String(c * (b ** 3 - a ** 3)), String(c * (b * b - a * a)), fr(c * (b ** 3 + a ** 3), 3), String(2 * c * (b - a)), fr(c * b ** 3, 3)],
        extra: () => fr(c * (b ** 3 - a ** 3) + 3 * nz(-3, 3), 3),
        graph: { f: (x) => c * x * x, xmin: -1, xmax: 4, shade: [a, b] },
        explain: R`Antiderivative: $F(x) = \frac{${C}x^3}{3}$. Fundamental Theorem: $F(${b}) - F(${a}) = \frac{${c * b ** 3}}{3} - \frac{${c * a ** 3}}{3} = ${A}$.`
      });
    },
    ftc() {
      const p = rnd(-5, 8), q = rnd(-5, 12);
      return mc({
        prompt: R`$F$ is an antiderivative of $f$, with $F(1) = ${p}$ and $F(4) = ${q}$. Find $\displaystyle\int_1^4 f(x)\,dx$.`,
        ans: String(q - p), wrong: [String(p - q), String(q + p), String(q)],
        extra: () => String(q - p + nz(-4, 4)),
        explain: R`Fundamental Theorem of Calculus: $\int_a^b f(x)\,dx = F(b) - F(a) = ${q} - ${par(p)} = ${q - p}$. Upper limit minus lower limit.`
      });
    }
  };

  // Hints, keyed by topic group and generator name
  const HINTS = {
    'limits.substitute': R`Is it a polynomial? Then nothing goes wrong at that point: just plug the number in for $x$.`,
    'limits.factor': R`Plugging in gives $\tfrac00$. Factor the top so that the bottom's factor appears, then cancel it.`,
    'limits.infinity': R`Look only at the highest power of $x$ on the top and on the bottom. Which is bigger?`,
    'limits.trig': R`Rewrite so the bottom matches what is inside the sine, then use $\lim_{u\to0}\frac{\sin u}{u} = 1$.`,
    'limits.graphHole': R`Trace the curve toward that $x$-value from the left and from the right. Where is it heading? The filled dot does not matter.`,
    'power.polynomial': R`One term at a time: bring the exponent down in front, then subtract 1 from it. Constants disappear.`,
    'power.negative': R`Rewrite $\frac{a}{x^n}$ as $ax^{-n}$ first. Subtracting 1 from a negative exponent makes it more negative.`,
    'power.root': R`$\sqrt{x} = x^{1/2}$, and $\tfrac12 - 1 = -\tfrac12$. A negative exponent puts the root in the denominator.`,
    'power.evaluate': R`Find the formula for $f'(x)$ first. Only then substitute the number.`,
    'prodquo.product': R`Name the two factors $u$ and $v$. Find $u'$ and $v'$, then build $u'v + uv'$.`,
    'prodquo.linearQuotient': R`Use $\frac{u'v - uv'}{v^2}$. When you expand the top, the $x$ terms cancel and only a number is left.`,
    'prodquo.trigQuotient': R`Quotient rule with $v = x$, so $v' = 1$. The top is $u'v - uv'$, in that order.`,
    'chain.linearPower': R`Outside: $u^n \to nu^{n-1}$. Then multiply by the derivative of the inside, which is just its $x$ coefficient.`,
    'chain.trigInner': R`Differentiate the outer function and leave its inside alone. Then multiply by the derivative of the inside.`,
    'chain.sqrtInner': R`$\frac{d}{dx}\sqrt{u} = \frac{u'}{2\sqrt{u}}$. What is $u'$ here?`,
    'chain.lnInner': R`$\frac{d}{dx}\ln u = \frac{u'}{u}$.`,
    'chain.powerOfTrig': R`$\cos^n x$ means $(\cos x)^n$. Power rule on the outside, then multiply by the derivative of $\cos x$.`,
    'tangent.slopeDial': R`Find $f'(x)$, plug in the $x$-value of the yellow point, and set the slider to that number.`,
    'tangent.tangentLine': R`You need a slope $m = f'(a)$ and a point $(a, f(a))$. Then use $y - f(a) = m(x - a)$.`,
    'tangent.signFromGraph': R`Walk along the curve from left to right through the yellow point. Uphill, downhill, or flat?`,
    'tangent.horizontal': R`Horizontal means the slope is 0. Set $f'(x) = 0$ and solve for $x$.`,
    'tangent.velocity': R`Velocity is the derivative of position. Find $s'(t)$, then plug in the time.`,
    'integral.polynomial': R`Raise each exponent by 1 and divide by the new exponent. Does your choice end with $+\,C$?`,
    'integral.trig': R`Guess an answer and differentiate it. Adjust the number in front until you get back exactly the integrand.`,
    'integral.exp': R`Differentiating $e^{kx}$ multiplies by $k$, so integrating has to divide by $k$.`,
    'integral.reciprocal': R`The power rule fails for $x^{-1}$. Which function has derivative $\frac{1}{x}$?`,
    'integral.areaLine': R`The shaded region is a triangle. Area $= \tfrac12 \times$ base $\times$ height, and the height is the line's value at the right end.`,
    'integral.areaParabola': R`An antiderivative of $x^2$ is $\frac{x^3}{3}$. Compute top value minus bottom value.`,
    'integral.ftc': R`$\int_a^b f(x)\,dx = F(b) - F(a)$: upper limit first.`
  };
  const L = (o, group) => Object.entries(o).map(([k, f]) => () => { const q = f(); q.hint = HINTS[group + '.' + k] || ''; return q; });
  window.LEVELS = [
    { id: 'limits', name: 'Approach Ridge', tag: 'Limits', n: 8, gens: L(limits, 'limits'),
      blurb: 'Where is the function heading? Substitute, factor, compare degrees, and read limits off a graph.',
      notes: [R`$\lim_{x\to a} p(x) = p(a)$ for polynomials`, R`$\frac00$ means: factor and cancel`, R`$\lim_{u\to0}\frac{\sin u}{u} = 1$`] },
    { id: 'power', name: 'Power Plant', tag: 'Power rule', n: 8, gens: L(power, 'power'),
      blurb: 'The workhorse of derivatives. Multiply by the exponent, then lower it by one.',
      notes: [R`$\frac{d}{dx}x^n = nx^{n-1}$`, R`$\frac{d}{dx}c = 0$`, R`$\sqrt{x} = x^{1/2}$, $\frac1{x^n} = x^{-n}$`] },
    { id: 'prodquo', name: 'Twin Bridges', tag: 'Product & quotient', n: 8, gens: L(prodquo, 'prodquo'),
      blurb: 'Two functions joined by multiplying or dividing. Neither derivative is just the product of the parts.',
      notes: [R`$(uv)' = u'v + uv'$`, R`$\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$`] },
    { id: 'chain', name: 'Chain Falls', tag: 'Chain rule', n: 8, gens: L(chain, 'chain'),
      blurb: 'A function inside a function. Differentiate the outside, keep the inside, multiply by the inside’s derivative.',
      notes: [R`$\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)$`, R`$\frac{d}{dx}e^{u} = e^{u}u'$`, R`$\frac{d}{dx}\ln u = \frac{u'}{u}$`] },
    { id: 'tangent', name: 'Tangent Trail', tag: 'Slopes & tangents', n: 8, gens: L(tangent, 'tangent'),
      blurb: 'What a derivative means: the slope of the tangent line, the rate of change, velocity.',
      notes: [R`slope at $x=a$ is $f'(a)$`, R`tangent: $y - f(a) = f'(a)(x - a)$`, R`$v(t) = s'(t)$`] },
    { id: 'integral', name: 'Area Basin', tag: 'Integrals', n: 8, gens: L(integral, 'integral'),
      blurb: 'Run derivatives backwards, then use antiderivatives to measure area under a curve.',
      notes: [R`$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$`, R`$\int \frac1x\,dx = \ln|x| + C$`, R`$\int_a^b f\,dx = F(b) - F(a)$`] },
    { id: 'final', name: 'Summit Exam', tag: 'Everything', n: 12, gens: [].concat(L(limits, 'limits'), L(power, 'power'), L(prodquo, 'prodquo'), L(chain, 'chain'), L(tangent, 'tangent'), L(integral, 'integral')),
      blurb: 'A mixed run across every topic. Twelve questions, three hearts. Earn the summit.',
      notes: [R`limits, all derivative rules, tangents, integrals`] }
  ];

  // Build a level's question list, spreading generators evenly.
  // No question appears twice in one round, and questions from the last few
  // rounds of the same stop are avoided (remembered in this browser only).
  const RECENT = 'tangentopia.recent';
  const keyOf = (q) => q.prompt + '|' + q.review + '|' + JSON.stringify(q.graph || '');
  window.buildRound = function (level) {
    let hist = {};
    try { hist = JSON.parse(localStorage.getItem(RECENT)) || {}; } catch (e) { /* no storage */ }
    const recent = new Set(hist[level.id] || []), seen = new Set();
    const tryGen = (g, avoidRecent) => {
      for (let t = 0; t < 30; t++) {
        const q = g(), k = keyOf(q);
        if (!seen.has(k) && !(avoidRecent && recent.has(k))) { seen.add(k); return q; }
      }
      return null;
    };
    const out = []; let pool = [];
    while (out.length < level.n) {
      if (!pool.length) pool = shuffle(level.gens.slice());
      const g = pool.pop();
      let q = tryGen(g, true);
      if (!q) for (const g2 of shuffle(level.gens.slice())) { q = tryGen(g2, true); if (q) break; }
      if (!q) q = tryGen(g, false);
      if (!q) for (const g2 of level.gens) { q = tryGen(g2, false); if (q) break; }
      out.push(q || g());
    }
    hist[level.id] = (hist[level.id] || []).concat(out.map(keyOf)).slice(-4 * level.n);
    try { localStorage.setItem(RECENT, JSON.stringify(hist)); } catch (e) { /* ignore */ }
    return out;
  };
})();
