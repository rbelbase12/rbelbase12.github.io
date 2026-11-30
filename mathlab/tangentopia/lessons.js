/* Tangentopia lessons: one short lesson per stop, shown before the game.
   Section numbers refer to James Stewart, Calculus, 9th edition (Stewart, Clegg and Watson; not the Early Transcendentals version).
   Text uses $...$ for inline math; rule formulas are TeX. */
(function () {
  const R = String.raw;
  window.LESSONS = {
    limits: {
      ref: ['1.5 The Limit of a Function', '1.6 Calculating Limits Using the Limit Laws', '3.4 Limits at Infinity; Horizontal Asymptotes', '2.4 Derivatives of Trigonometric Functions (the limit of sin x / x)'],
      intro: R`A limit describes the value a function is heading toward as $x$ gets close to a number. It does not care what happens exactly at that number, only near it. Limits are the foundation of everything else in calculus: derivatives and integrals are both defined with limits.`,
      blocks: [
        { h: 'Definition', html: R`<p>We write $\displaystyle\lim_{x\to a} f(x) = L$ if the values of $f(x)$ can be made as close to $L$ as we like by taking $x$ close enough to $a$, but not equal to $a$.</p><p>The limit exists only when the left-hand limit $\displaystyle\lim_{x\to a^-} f(x)$ and the right-hand limit $\displaystyle\lim_{x\to a^+} f(x)$ are the same number. A graph can have a hole or a separate dot at $x = a$ and still have a limit there.</p>` }
      ],
      rules: [
        ['Direct substitution: polynomials, and rational functions whose denominator is not 0', R`\lim_{x\to a} p(x) = p(a)`],
        ['Got 0/0? Factor and cancel, then substitute', R`\lim_{x\to a}\frac{(x-a)\,g(x)}{x-a} = g(a)`],
        ['At infinity, compare the highest powers', R`\lim_{x\to\infty}\frac{ax^n+\cdots}{bx^n+\cdots} = \frac{a}{b}`],
        ['Bottom degree bigger: the limit is 0. Top bigger: it grows to ±∞', R`\lim_{x\to\infty}\frac{5x+1}{x^2} = 0`],
        ['The special trig limit', R`\lim_{u\to 0}\frac{\sin u}{u} = 1`]
      ],
      examples: [
        { q: R`Find $\displaystyle\lim_{x\to 2}(x^2 + 3x - 1)$.`, steps: [R`This is a polynomial, so substitute $x = 2$.`, R`$2^2 + 3(2) - 1 = 4 + 6 - 1 = 9$.`] },
        { q: R`Find $\displaystyle\lim_{x\to 3}\frac{x^2 - 9}{x - 3}$.`, steps: [R`Substituting gives $\frac{0}{0}$, which tells you to do more work, not that the answer is 0.`, R`Factor: $\frac{(x-3)(x+3)}{x-3} = x + 3$ for $x \ne 3$.`, R`Now substitute: $3 + 3 = 6$.`] },
        { q: R`Find $\displaystyle\lim_{x\to\infty}\frac{3x^2 + x}{5x^2 - 2}$.`, steps: [R`Divide top and bottom by $x^2$: $\frac{3 + 1/x}{5 - 2/x^2}$.`, R`As $x\to\infty$, $1/x$ and $2/x^2$ go to 0, leaving $\frac{3}{5}$.`] },
        { q: R`Find $\displaystyle\lim_{x\to 0}\frac{\sin 4x}{x}$.`, steps: [R`Make the bottom match the inside of sine: $\frac{\sin 4x}{x} = 4\cdot\frac{\sin 4x}{4x}$.`, R`With $u = 4x\to0$, the fraction goes to 1, so the limit is $4$.`] }
      ],
      mistakes: [R`Thinking $\frac{0}{0}$ means the limit is 0 or does not exist. It only means "simplify first".`, R`Using the filled dot $f(a)$ instead of where the curve is heading.`, R`At infinity, comparing the constant terms instead of the highest powers.`]
    },

    power: {
      ref: ['2.1 Derivatives and Rates of Change', '2.2 The Derivative as a Function', '2.3 Differentiation Formulas'],
      intro: R`The derivative $f'(x)$ measures how fast $f$ is changing at each $x$. On a graph, it is the slope of the tangent line. The power rule lets you find derivatives of polynomials in seconds, without going back to the limit definition each time.`,
      blocks: [
        { h: 'Definition', html: R`<p>The derivative of $f$ is $\displaystyle f'(x) = \lim_{h\to 0}\frac{f(x+h) - f(x)}{h}$, when this limit exists.</p><p>The fraction is the slope of a secant line through two nearby points. As $h \to 0$ the two points merge and the secant becomes the tangent line.</p>` }
      ],
      rules: [
        ['Constant', R`\frac{d}{dx}\,c = 0`],
        ['Power rule (any real n)', R`\frac{d}{dx}\,x^n = n\,x^{n-1}`],
        ['Constant multiple', R`\frac{d}{dx}\,[c\,f(x)] = c\,f'(x)`],
        ['Sum and difference', R`\frac{d}{dx}\,[f \pm g] = f' \pm g'`],
        ['Rewrite roots and fractions first', R`\sqrt{x} = x^{1/2},\quad \frac{1}{x^n} = x^{-n}`]
      ],
      examples: [
        { q: R`Use the definition to find $f'(x)$ for $f(x) = x^2$.`, steps: [R`$\frac{(x+h)^2 - x^2}{h} = \frac{x^2 + 2xh + h^2 - x^2}{h} = 2x + h$.`, R`As $h \to 0$, this becomes $2x$. The power rule gives the same answer: $2x^{1}$.`] },
        { q: R`Differentiate $f(x) = 4x^3 - 5x + 7$.`, steps: [R`Term by term: $4x^3 \to 12x^2$, $-5x \to -5$, $7 \to 0$.`, R`$f'(x) = 12x^2 - 5$.`] },
        { q: R`Differentiate $y = \dfrac{6}{x^2}$.`, steps: [R`Rewrite: $y = 6x^{-2}$.`, R`Power rule: $6\cdot(-2)x^{-3} = -12x^{-3} = -\frac{12}{x^3}$.`] },
        { q: R`Differentiate $y = \sqrt{x}$.`, steps: [R`$y = x^{1/2}$, so $y' = \tfrac12 x^{-1/2} = \frac{1}{2\sqrt{x}}$.`] }
      ],
      mistakes: [R`Bringing the exponent down but forgetting to lower it by 1.`, R`With negative exponents, $-2 - 1 = -3$, not $-1$.`, R`The derivative of a constant is 0, not the constant itself.`]
    },

    prodquo: {
      ref: ['2.3 Differentiation Formulas (the Product and Quotient Rules)', '2.4 Derivatives of Trigonometric Functions', '6.2 Exponential Functions and Their Derivatives (or 6.3* if your course uses the starred sections)', '6.4 Derivatives of Logarithmic Functions (or 6.2*)'],
      intro: R`When two functions are multiplied or divided, you cannot just differentiate each piece and multiply or divide the results. The product and quotient rules tell you how the two pieces interact.`,
      blocks: [
        { h: 'Basic derivatives you will need', html: R`<p>$\frac{d}{dx}\sin x = \cos x$, $\quad\frac{d}{dx}\cos x = -\sin x$, $\quad\frac{d}{dx}e^x = e^x$, $\quad\frac{d}{dx}\ln x = \frac{1}{x}$.</p>` }
      ],
      rules: [
        ['Product rule', R`(uv)' = u'v + uv'`],
        ['Quotient rule ("low d-high minus high d-low, over low squared")', R`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`]
      ],
      examples: [
        { q: R`Differentiate $y = x^2e^x$.`, steps: [R`$u = x^2$, $u' = 2x$, $v = e^x$, $v' = e^x$.`, R`$y' = 2xe^x + x^2e^x = xe^x(2 + x)$.`] },
        { q: R`Differentiate $y = x^3\sin x$.`, steps: [R`$u = x^3$, $u' = 3x^2$, $v = \sin x$, $v' = \cos x$.`, R`$y' = 3x^2\sin x + x^3\cos x$.`] },
        { q: R`Differentiate $y = \dfrac{x}{x+1}$.`, steps: [R`$u = x$, $u' = 1$, $v = x + 1$, $v' = 1$.`, R`$y' = \frac{(1)(x+1) - (x)(1)}{(x+1)^2} = \frac{1}{(x+1)^2}$.`] }
      ],
      mistakes: [R`Writing $(uv)' = u'v'$. Test it on $x\cdot x = x^2$: $u'v' = 1$, but the derivative is $2x$.`, R`Swapping the order in the quotient rule numerator, which flips the sign.`, R`Forgetting to square the denominator.`]
    },

    chain: {
      ref: ['2.5 The Chain Rule', '6.2 Exponential Functions and Their Derivatives (or 6.3*)', '6.4 Derivatives of Logarithmic Functions (or 6.2*)'],
      intro: R`Many functions are built by putting one function inside another, like $\sin(x^2)$ or $(3x+1)^5$. The chain rule says: differentiate the outside function, keep the inside the same, then multiply by the derivative of the inside.`,
      blocks: [
        { h: 'Definition', html: R`<p>If $F(x) = f(g(x))$, then $F'(x) = f'(g(x))\cdot g'(x)$.</p><p>In Leibniz notation, with $y = f(u)$ and $u = g(x)$: $\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}$. Think of rates multiplying: if $u$ changes 3 times as fast as $x$, and $y$ changes 2 times as fast as $u$, then $y$ changes 6 times as fast as $x$.</p>` }
      ],
      rules: [
        ['Power of a function', R`\frac{d}{dx}\,u^n = n\,u^{n-1}\,u'`],
        ['Exponential', R`\frac{d}{dx}\,e^{u} = e^{u}\,u'`],
        ['Sine and cosine', R`\frac{d}{dx}\sin u = \cos u\cdot u',\quad \frac{d}{dx}\cos u = -\sin u\cdot u'`],
        ['Natural log', R`\frac{d}{dx}\ln u = \frac{u'}{u}`],
        ['Square root', R`\frac{d}{dx}\sqrt{u} = \frac{u'}{2\sqrt{u}}`]
      ],
      examples: [
        { q: R`Differentiate $y = (3x + 1)^5$.`, steps: [R`Outside: $u^5 \to 5u^4$. Inside: $u = 3x + 1$, $u' = 3$.`, R`$y' = 5(3x+1)^4\cdot 3 = 15(3x+1)^4$.`] },
        { q: R`Differentiate $y = \sin(x^2)$.`, steps: [R`Outside: $\sin u \to \cos u$. Inside: $x^2 \to 2x$.`, R`$y' = 2x\cos(x^2)$.`] },
        { q: R`Differentiate $y = \ln(x^2 + 1)$.`, steps: [R`$u = x^2 + 1$, $u' = 2x$.`, R`$y' = \frac{2x}{x^2+1}$.`] }
      ],
      mistakes: [R`Forgetting to multiply by the inside's derivative (the most common chain rule error).`, R`Changing the inside: the derivative of $\sin(x^2)$ is $\cos(x^2)\cdot 2x$, not $\cos(2x)$.`, R`Lowering the exponent of $e^u$. Only $x^n$ uses the power rule.`]
    },

    tangent: {
      ref: ['2.1 Derivatives and Rates of Change', '2.7 Rates of Change in the Natural and Social Sciences', '3.1 Maximum and Minimum Values', '3.3 What Derivatives Tell Us about the Shape of a Graph'],
      intro: R`A derivative is more than a formula. The number $f'(a)$ is the slope of the tangent line at $x = a$, and it tells you how fast $f$ is changing there. If $f$ is position, $f'$ is velocity.`,
      blocks: [
        { h: 'What the derivative tells you', html: R`<p>The tangent line at $(a, f(a))$ is the line through that point whose slope is $f'(a)$. Zoom in close to a smooth curve and it looks almost exactly like its tangent line.</p><p>If $f'(a) > 0$ the graph is rising at $a$. If $f'(a) < 0$ it is falling. If $f'(a) = 0$ the tangent line is horizontal, which is where peaks and valleys can occur (Stewart calls such points critical numbers).</p>` }
      ],
      rules: [
        ['Slope of the tangent at x = a', R`m = f'(a)`],
        ['Equation of the tangent line', R`y - f(a) = f'(a)\,(x - a)`],
        ['Velocity is the derivative of position', R`v(t) = s'(t)`],
        ['Horizontal tangent', R`f'(x) = 0`]
      ],
      examples: [
        { q: R`Find the tangent line to $y = x^2$ at $x = 3$.`, steps: [R`Slope: $y' = 2x$, so $m = 6$.`, R`Point: $(3, 9)$.`, R`$y - 9 = 6(x - 3)$, so $y = 6x - 9$.`] },
        { q: R`Where does $f(x) = x^2 - 6x + 2$ have a horizontal tangent?`, steps: [R`$f'(x) = 2x - 6$.`, R`Set it to zero: $2x - 6 = 0$, so $x = 3$.`] },
        { q: R`A ball's position is $s(t) = 4t^2 + 2t$ meters. Find its velocity at $t = 3$ seconds.`, steps: [R`$v(t) = s'(t) = 8t + 2$.`, R`$v(3) = 26$ m/s.`] }
      ],
      mistakes: [R`Using the formula $f'(x)$ as the slope without plugging in $x = a$.`, R`Using $f(a)$ as the y-intercept of the tangent line.`, R`Confusing position $s(t)$ with velocity $s'(t)$.`]
    },

    integral: {
      ref: ['3.9 Antiderivatives', '4.1 The Area and Distance Problems', '4.2 The Definite Integral', '4.3 The Fundamental Theorem of Calculus', '4.4 Indefinite Integrals and the Net Change Theorem'],
      intro: R`Integration runs differentiation backwards. An antiderivative of $f$ is a function $F$ with $F' = f$. The definite integral $\int_a^b f(x)\,dx$ measures the (signed) area between the curve and the $x$-axis, and the Fundamental Theorem connects the two ideas.`,
      blocks: [
        { h: 'Definitions', html: R`<p><b>Antiderivative:</b> $F$ is an antiderivative of $f$ if $F'(x) = f(x)$. Since constants have derivative 0, every antiderivative looks like $F(x) + C$. We write $\int f(x)\,dx = F(x) + C$.</p><p><b>Definite integral:</b> $\int_a^b f(x)\,dx$ is the limit of Riemann sums: add up thin rectangles under the curve from $a$ to $b$ and let their width shrink to 0. Area above the axis counts as positive, below as negative.</p><p><b>Fundamental Theorem of Calculus:</b> if $F' = f$, then $\int_a^b f(x)\,dx = F(b) - F(a)$.</p>` }
      ],
      rules: [
        ['Power rule for integrals (n ≠ −1)', R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`],
        ['Reciprocal', R`\int \frac{1}{x}\,dx = \ln|x| + C`],
        ['Exponential', R`\int e^{kx}\,dx = \frac{1}{k}e^{kx} + C`],
        ['Trig', R`\int \cos kx\,dx = \frac{1}{k}\sin kx + C,\quad \int \sin kx\,dx = -\frac{1}{k}\cos kx + C`],
        ['Fundamental Theorem', R`\int_a^b f(x)\,dx = F(b) - F(a)`]
      ],
      examples: [
        { q: R`Find $\displaystyle\int (6x^2 - 4x + 3)\,dx$.`, steps: [R`Raise each power by 1 and divide by the new power: $\frac{6x^3}{3} - \frac{4x^2}{2} + 3x$.`, R`$= 2x^3 - 2x^2 + 3x + C$. Check: differentiating gives back $6x^2 - 4x + 3$.`] },
        { q: R`Find $\displaystyle\int \cos 3x\,dx$.`, steps: [R`Guess $\sin 3x$. Its derivative is $3\cos 3x$, which is 3 times too big.`, R`So divide by 3: $\frac{1}{3}\sin 3x + C$.`] },
        { q: R`Evaluate $\displaystyle\int_0^2 x^2\,dx$.`, steps: [R`Antiderivative: $F(x) = \frac{x^3}{3}$.`, R`$F(2) - F(0) = \frac{8}{3} - 0 = \frac{8}{3}$. This is the area under $y = x^2$ from 0 to 2.`] }
      ],
      mistakes: [R`Forgetting $+\,C$ on an indefinite integral.`, R`Multiplying by the new exponent instead of dividing.`, R`Using the power rule on $\frac{1}{x}$: it would divide by zero. Use $\ln|x|$.`, R`Computing $F(a) - F(b)$ instead of $F(b) - F(a)$.`]
    },

    final: {
      ref: ['Chapters 1 to 4, plus Sections 6.2 to 6.4 for exponentials and logarithms (the sections listed on each earlier stop)'],
      intro: R`The Summit Exam mixes every topic. Before you start, review this summary. The skill being tested is recognizing which rule a question needs.`,
      blocks: [
        { h: 'How to pick the right tool', html: R`<ul><li><b>Limit question?</b> Try substitution first. If you get $\frac00$, factor. If $x\to\infty$, compare the highest powers.</li><li><b>Derivative question?</b> Is it a sum of powers (power rule), a product (product rule), a fraction (quotient rule), or a function inside a function (chain rule)? Some need two rules.</li><li><b>Slope or rate question?</b> Find $f'(x)$, then plug in the point.</li><li><b>Integral question?</b> Reverse the derivative rules, check by differentiating, and remember $+\,C$. For a definite integral, use $F(b) - F(a)$.</li></ul>` }
      ],
      rules: [
        ['Limit of sin u / u', R`\lim_{u\to0}\frac{\sin u}{u} = 1`],
        ['Power rule', R`\frac{d}{dx}x^n = nx^{n-1}`],
        ['Product rule', R`(uv)' = u'v + uv'`],
        ['Quotient rule', R`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`],
        ['Chain rule', R`\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)`],
        ['Tangent line', R`y - f(a) = f'(a)(x - a)`],
        ['Integral power rule', R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`],
        ['Fundamental Theorem', R`\int_a^b f\,dx = F(b) - F(a)`]
      ],
      examples: [
        { q: R`Differentiate $y = x^2\sin(3x)$. (Two rules at once.)`, steps: [R`Product rule with $u = x^2$ and $v = \sin 3x$.`, R`$v' = 3\cos 3x$ by the chain rule.`, R`$y' = 2x\sin 3x + 3x^2\cos 3x$.`] }
      ],
      mistakes: [R`Rushing: read whether the question asks for $f$, $f'$, $f'(a)$, or an integral.`, R`Hearts are precious here. Use a hint on a question you are unsure about.`]
    }
  };
})();
