/* Laboratory 5: Trigonometric Identities */
(function () {
  'use strict';
  const TL = window.TL;
  const lab = TL.labs.identities;
  const PI = Math.PI;
  const { sin, cos, tan, sqrt } = Math;
  const Z = 1e-10;
  const nz = (v) => Math.abs(v) > Z;
  const COS0 = { offset: PI / 2, period: PI }, SIN0 = { offset: 0, period: PI };

  // sign of sin/cos of an angle from its quadrant (used for half-angle ± choice)
  const halfQuad = (t) => { const n = TL.mod(t / 2, 2 * PI); return n; };

  const IDS = [
    /* Pythagorean */
    { id: 'p1', cat: 'Pythagorean identities', tex: '\\sin^2\\theta + \\cos^2\\theta = 1', lhsTex: '\\sin^2\\theta + \\cos^2\\theta', rhsTex: '1',
      L: (t) => sin(t) ** 2 + cos(t) ** 2, R: () => 1, undef: () => null, poles: [],
      meaning: 'The terminal point $(\\cos\\theta, \\sin\\theta)$ always lies on the unit circle $x^2 + y^2 = 1$. In a right triangle it is Pythagoras divided by the square of the hypotenuse.',
      example: 'If $\\sin\\theta = \\tfrac{5}{13}$ in Quadrant I, then $\\cos\\theta = \\sqrt{1 - \\tfrac{25}{169}} = \\tfrac{12}{13}$.',
      derive: ['Let $P = (x, y)$ be the terminal point of $\\theta$ on the unit circle, so $x = \\cos\\theta$ and $y = \\sin\\theta$.', 'P lies on the circle of radius 1, so by the distance formula $x^2 + y^2 = 1$.', 'Substituting gives $\\cos^2\\theta + \\sin^2\\theta = 1$ for every real $\\theta$. ∎'],
      practice: { q: 'If $\\cos\\theta = 0.6$ and $\\theta$ is in Quadrant IV, find $\\sin\\theta$.', a: -0.8, ex: '$\\sin\\theta = -\\sqrt{1 - 0.36} = -0.8$ (negative in Quadrant IV).' } },
    { id: 'p2', cat: 'Pythagorean identities', tex: '1 + \\tan^2\\theta = \\sec^2\\theta', lhsTex: '1 + \\tan^2\\theta', rhsTex: '\\sec^2\\theta',
      L: (t) => 1 + tan(t) ** 2, R: (t) => 1 / cos(t) ** 2, undef: (t) => (nz(cos(t)) ? null : 'cos θ = 0, so tan θ and sec θ are undefined'), poles: [COS0],
      meaning: 'The same circle fact, scaled so the adjacent side is 1: then the opposite side is $\\tan\\theta$ and the hypotenuse is $\\sec\\theta$.',
      example: 'At $\\theta = 60^\\circ$: $1 + (\\sqrt3)^2 = 4$ and $\\sec^2 60^\\circ = 2^2 = 4$.',
      derive: ['Start from $\\sin^2\\theta + \\cos^2\\theta = 1$ and assume $\\cos\\theta \\ne 0$.', 'Divide every term by $\\cos^2\\theta$: $\\dfrac{\\sin^2\\theta}{\\cos^2\\theta} + 1 = \\dfrac{1}{\\cos^2\\theta}$.', 'Use $\\tan\\theta = \\tfrac{\\sin\\theta}{\\cos\\theta}$ and $\\sec\\theta = \\tfrac{1}{\\cos\\theta}$: $\\tan^2\\theta + 1 = \\sec^2\\theta$. ∎'],
      practice: { q: 'If $\\tan\\theta = 2$, find $\\sec^2\\theta$.', a: 5, ex: '$\\sec^2\\theta = 1 + 2^2 = 5$.' } },
    { id: 'p3', cat: 'Pythagorean identities', tex: '1 + \\cot^2\\theta = \\csc^2\\theta', lhsTex: '1 + \\cot^2\\theta', rhsTex: '\\csc^2\\theta',
      L: (t) => 1 + (cos(t) / sin(t)) ** 2, R: (t) => 1 / sin(t) ** 2, undef: (t) => (nz(sin(t)) ? null : 'sin θ = 0, so cot θ and csc θ are undefined'), poles: [SIN0],
      meaning: 'The companion of the previous identity, obtained by scaling so the opposite side is 1.',
      example: 'At $\\theta = 45^\\circ$: $1 + 1^2 = 2$ and $\\csc^2 45^\\circ = (\\sqrt2)^2 = 2$.',
      derive: ['Start from $\\sin^2\\theta + \\cos^2\\theta = 1$ and assume $\\sin\\theta \\ne 0$.', 'Divide by $\\sin^2\\theta$: $1 + \\dfrac{\\cos^2\\theta}{\\sin^2\\theta} = \\dfrac{1}{\\sin^2\\theta}$.', 'So $1 + \\cot^2\\theta = \\csc^2\\theta$. ∎'],
      practice: { q: 'If $\\cot\\theta = 3$, find $\\csc^2\\theta$.', a: 10, ex: '$\\csc^2\\theta = 1 + 9 = 10$.' } },
    /* Reciprocal */
    { id: 'r1', cat: 'Reciprocal identities', tex: '\\csc\\theta = \\dfrac{1}{\\sin\\theta}', lhsTex: '\\sin\\theta\\cdot\\csc\\theta', rhsTex: '1', note: 'Reciprocal identities are definitions; the tool checks the equivalent product form.',
      L: (t) => sin(t) * (1 / sin(t)), R: () => 1, undef: (t) => (nz(sin(t)) ? null : 'sin θ = 0, so csc θ is undefined'), poles: [SIN0],
      meaning: 'Cosecant is defined as the reciprocal of sine: hypotenuse over opposite.',
      example: '$\\csc 30^\\circ = \\dfrac{1}{1/2} = 2$.',
      derive: ['This is the definition of cosecant, valid wherever $\\sin\\theta \\ne 0$.', 'In a right triangle: $\\csc\\theta = \\dfrac{\\text{hyp}}{\\text{opp}} = \\dfrac{1}{\\text{opp}/\\text{hyp}} = \\dfrac{1}{\\sin\\theta}$.'],
      practice: { q: 'Find $\\csc\\theta$ if $\\sin\\theta = 0.25$.', a: 4, ex: '$\\csc\\theta = \\tfrac{1}{0.25} = 4$.' } },
    { id: 'r2', cat: 'Reciprocal identities', tex: '\\sec\\theta = \\dfrac{1}{\\cos\\theta}', lhsTex: '\\cos\\theta\\cdot\\sec\\theta', rhsTex: '1', note: 'Checked in the equivalent product form.',
      L: (t) => cos(t) * (1 / cos(t)), R: () => 1, undef: (t) => (nz(cos(t)) ? null : 'cos θ = 0, so sec θ is undefined'), poles: [COS0],
      meaning: 'Secant is the reciprocal of cosine: hypotenuse over adjacent.',
      example: '$\\sec 60^\\circ = \\dfrac{1}{1/2} = 2$.',
      derive: ['Definition of secant, valid where $\\cos\\theta \\ne 0$.', '$\\sec\\theta = \\dfrac{\\text{hyp}}{\\text{adj}} = \\dfrac{1}{\\cos\\theta}$.'],
      practice: { q: 'Find $\\sec 180^\\circ$.', a: -1, ex: '$\\cos 180^\\circ = -1$, so $\\sec 180^\\circ = -1$.' } },
    { id: 'r3', cat: 'Reciprocal identities', tex: '\\cot\\theta = \\dfrac{1}{\\tan\\theta}', lhsTex: '\\cot\\theta', rhsTex: '\\dfrac{1}{\\tan\\theta}', note: 'Where $\\tan\\theta$ is defined and non-zero; at $\\theta = 90^\\circ$, $\\cot\\theta = 0$ although $\\tan\\theta$ is undefined.',
      L: (t) => cos(t) / sin(t), R: (t) => 1 / tan(t), undef: (t) => (!nz(sin(t)) ? 'sin θ = 0, so cot θ is undefined' : !nz(cos(t)) ? 'tan θ is undefined (cos θ = 0), so the right side cannot be evaluated, although cot θ = 0' : null), poles: [SIN0],
      meaning: 'Cotangent is the reciprocal of tangent: adjacent over opposite.',
      example: '$\\cot 45^\\circ = \\tfrac{1}{1} = 1$; $\\cot 30^\\circ = \\tfrac{1}{\\sqrt3/3} = \\sqrt3$.',
      derive: ['$\\cot\\theta = \\dfrac{\\text{adj}}{\\text{opp}} = \\dfrac{1}{\\text{opp}/\\text{adj}} = \\dfrac{1}{\\tan\\theta}$, where $\\tan\\theta$ is defined and non-zero.'],
      practice: { q: 'Find $\\cot\\theta$ if $\\tan\\theta = 0.5$.', a: 2, ex: '$\\cot\\theta = \\tfrac{1}{0.5} = 2$.' } },
    /* Quotient */
    { id: 'q1', cat: 'Quotient identities', tex: '\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}', lhsTex: '\\tan\\theta', rhsTex: '\\dfrac{\\sin\\theta}{\\cos\\theta}',
      L: (t) => tan(t), R: (t) => sin(t) / cos(t), undef: (t) => (nz(cos(t)) ? null : 'cos θ = 0, so tan θ is undefined'), poles: [COS0],
      meaning: 'Tangent is the slope $\\tfrac{y}{x}$ of the radius to the point $(\\cos\\theta, \\sin\\theta)$.',
      example: '$\\tan 150^\\circ = \\dfrac{1/2}{-\\sqrt3/2} = -\\dfrac{\\sqrt3}{3}$.',
      derive: ['In a right triangle, divide numerator and denominator by the hypotenuse: $\\tan\\theta = \\dfrac{\\text{opp}}{\\text{adj}} = \\dfrac{\\text{opp}/\\text{hyp}}{\\text{adj}/\\text{hyp}} = \\dfrac{\\sin\\theta}{\\cos\\theta}$.', 'On the unit circle this is the definition $\\tan\\theta = \\tfrac{y}{x}$ for $x \\ne 0$.'],
      practice: { q: 'If $\\sin\\theta = -0.6$ and $\\cos\\theta = 0.8$, find $\\tan\\theta$.', a: -0.75, ex: '$\\tan\\theta = \\tfrac{-0.6}{0.8} = -0.75$.' } },
    { id: 'q2', cat: 'Quotient identities', tex: '\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}', lhsTex: '\\cot\\theta', rhsTex: '\\dfrac{\\cos\\theta}{\\sin\\theta}',
      L: (t) => 1 / tan(t), R: (t) => cos(t) / sin(t), undef: (t) => (!nz(sin(t)) ? 'sin θ = 0, so cot θ is undefined' : !nz(cos(t)) ? 'The right side is 0, but 1/tan θ cannot be evaluated because tan θ is undefined here' : null), poles: [SIN0],
      meaning: 'The reciprocal of the tangent quotient; the inverse slope $\\tfrac{x}{y}$.',
      example: '$\\cot 60^\\circ = \\dfrac{1/2}{\\sqrt3/2} = \\dfrac{\\sqrt3}{3}$.',
      derive: ['Take reciprocals in $\\tan\\theta = \\tfrac{\\sin\\theta}{\\cos\\theta}$, valid when both are non-zero, giving $\\cot\\theta = \\tfrac{\\cos\\theta}{\\sin\\theta}$.', 'This form also defines $\\cot\\theta$ where $\\cos\\theta = 0$ (value 0).'],
      practice: { q: 'Find $\\cot 135^\\circ$.', a: -1, ex: '$\\dfrac{-\\sqrt2/2}{\\sqrt2/2} = -1$.' } },
    /* Sum and difference */
    { id: 's1', cat: 'Sum and difference identities', beta: true, tex: '\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta', lhsTex: '\\sin(\\alpha + \\beta)', rhsTex: '\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta',
      L: (a, b) => sin(a + b), R: (a, b) => sin(a) * cos(b) + cos(a) * sin(b), undef: () => null, poles: [],
      meaning: 'The sine of a sum is not the sum of the sines; it mixes sines and cosines of both angles.',
      example: '$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} + \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\dfrac{\\sqrt6 + \\sqrt2}{4}$.',
      derive: ['Start from the cosine difference formula (derived below): $\\cos(u - v) = \\cos u\\cos v + \\sin u\\sin v$.', 'Use the cofunction identity $\\sin x = \\cos(\\tfrac{\\pi}{2} - x)$: $\\sin(\\alpha + \\beta) = \\cos\\left((\\tfrac{\\pi}{2} - \\alpha) - \\beta\\right)$.', 'Expand: $= \\cos(\\tfrac{\\pi}{2} - \\alpha)\\cos\\beta + \\sin(\\tfrac{\\pi}{2} - \\alpha)\\sin\\beta = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$. ∎'],
      practice: { q: 'Find $\\sin 105^\\circ$ using $60^\\circ + 45^\\circ$ (4 decimals).', a: (sqrt(6) + sqrt(2)) / 4, ex: '$\\tfrac{\\sqrt3}{2}\\cdot\\tfrac{\\sqrt2}{2} + \\tfrac12\\cdot\\tfrac{\\sqrt2}{2} = \\tfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$.' } },
    { id: 's2', cat: 'Sum and difference identities', beta: true, tex: '\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta', lhsTex: '\\sin(\\alpha - \\beta)', rhsTex: '\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta',
      L: (a, b) => sin(a - b), R: (a, b) => sin(a) * cos(b) - cos(a) * sin(b), undef: () => null, poles: [],
      meaning: 'Replace $\\beta$ by $-\\beta$ in the sum formula; sine is odd and cosine is even.',
      example: '$\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ) = \\dfrac{\\sqrt6 - \\sqrt2}{4} \\approx 0.2588$.',
      derive: ['$\\sin(\\alpha - \\beta) = \\sin(\\alpha + (-\\beta)) = \\sin\\alpha\\cos(-\\beta) + \\cos\\alpha\\sin(-\\beta)$.', 'Since $\\cos(-\\beta) = \\cos\\beta$ and $\\sin(-\\beta) = -\\sin\\beta$, this equals $\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta$. ∎'],
      practice: { q: 'Find $\\sin 15^\\circ$ (4 decimals).', a: (sqrt(6) - sqrt(2)) / 4, ex: '$\\tfrac{\\sqrt6 - \\sqrt2}{4} \\approx 0.2588$.' } },
    { id: 's3', cat: 'Sum and difference identities', beta: true, tex: '\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta', lhsTex: '\\cos(\\alpha + \\beta)', rhsTex: '\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta',
      L: (a, b) => cos(a + b), R: (a, b) => cos(a) * cos(b) - sin(a) * sin(b), undef: () => null, poles: [],
      meaning: 'Note the sign change: a sum inside gives a minus between the products.',
      example: '$\\cos 75^\\circ = \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} - \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\dfrac{\\sqrt6 - \\sqrt2}{4}$.',
      derive: ['Replace $\\beta$ by $-\\beta$ in the difference formula $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$.', 'Using $\\cos(-\\beta) = \\cos\\beta$ and $\\sin(-\\beta) = -\\sin\\beta$ gives $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$. ∎'],
      practice: { q: 'Find $\\cos 75^\\circ$ (4 decimals).', a: (sqrt(6) - sqrt(2)) / 4, ex: '$\\tfrac{\\sqrt6 - \\sqrt2}{4} \\approx 0.2588$.' } },
    { id: 's4', cat: 'Sum and difference identities', beta: true, tex: '\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta', lhsTex: '\\cos(\\alpha - \\beta)', rhsTex: '\\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta',
      L: (a, b) => cos(a - b), R: (a, b) => cos(a) * cos(b) + sin(a) * sin(b), undef: () => null, poles: [],
      meaning: 'The fundamental addition formula, from which the others follow. It is the dot product of the unit vectors at angles $\\alpha$ and $\\beta$.',
      example: '$\\cos 15^\\circ = \\cos(45^\\circ - 30^\\circ) = \\dfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$.',
      derive: ['Let $P = (\\cos\\alpha, \\sin\\alpha)$ and $Q = (\\cos\\beta, \\sin\\beta)$ on the unit circle; the angle between them is $\\alpha - \\beta$.', 'Distance formula: $|PQ|^2 = (\\cos\\alpha - \\cos\\beta)^2 + (\\sin\\alpha - \\sin\\beta)^2 = 2 - 2(\\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta)$.', 'Rotate so Q is at $(1, 0)$: P moves to $(\\cos(\\alpha - \\beta), \\sin(\\alpha - \\beta))$ and the distance is unchanged, so $|PQ|^2 = 2 - 2\\cos(\\alpha - \\beta)$.', 'Equate the two expressions: $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$. ∎'],
      practice: { q: 'Find $\\cos 15^\\circ$ (4 decimals).', a: (sqrt(6) + sqrt(2)) / 4, ex: '$\\tfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$.' } },
    { id: 's5', cat: 'Sum and difference identities', beta: true, tex: '\\tan(\\alpha + \\beta) = \\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}', lhsTex: '\\tan(\\alpha + \\beta)', rhsTex: '\\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}',
      L: (a, b) => tan(a + b), R: (a, b) => (tan(a) + tan(b)) / (1 - tan(a) * tan(b)),
      undef: (a, b) => (!nz(cos(a)) ? 'tan α is undefined' : !nz(cos(b)) ? 'tan β is undefined' : !nz(cos(a + b)) ? 'tan(α + β) is undefined (the denominator 1 − tan α tan β = 0)' : null),
      poles: (b) => [COS0, { offset: PI / 2 - b, period: PI }],
      meaning: 'Valid only where all three tangents are defined.',
      example: '$\\tan 75^\\circ = \\dfrac{1 + \\tfrac{\\sqrt3}{3}}{1 - \\tfrac{\\sqrt3}{3}} = 2 + \\sqrt3$.',
      derive: ['$\\tan(\\alpha + \\beta) = \\dfrac{\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta}$.', 'Divide numerator and denominator by $\\cos\\alpha\\cos\\beta$ (assumed non-zero).', 'This gives $\\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}$. ∎'],
      practice: { q: 'Find $\\tan 75^\\circ$ (4 decimals).', a: 2 + sqrt(3), ex: '$2 + \\sqrt3 \\approx 3.7321$.' } },
    /* Double angle */
    { id: 'd1', cat: 'Double-angle identities', tex: '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta', lhsTex: '\\sin 2\\theta', rhsTex: '2\\sin\\theta\\cos\\theta',
      L: (t) => sin(2 * t), R: (t) => 2 * sin(t) * cos(t), undef: () => null, poles: [],
      meaning: 'Doubling the angle does not double the sine; the product $2\\sin\\theta\\cos\\theta$ is at most 1.',
      example: 'If $\\sin\\theta = \\tfrac35$, $\\cos\\theta = \\tfrac45$: $\\sin 2\\theta = 2\\cdot\\tfrac35\\cdot\\tfrac45 = \\tfrac{24}{25}$.',
      derive: ['Set $\\alpha = \\beta = \\theta$ in $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.', '$\\sin 2\\theta = \\sin\\theta\\cos\\theta + \\cos\\theta\\sin\\theta = 2\\sin\\theta\\cos\\theta$. ∎'],
      practice: { q: 'If $\\sin\\theta = 0.6$ and $\\cos\\theta = -0.8$, find $\\sin 2\\theta$.', a: -0.96, ex: '$2(0.6)(-0.8) = -0.96$.' } },
    { id: 'd2', cat: 'Double-angle identities', tex: '\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta', lhsTex: '\\cos 2\\theta', rhsTex: '\\cos^2\\theta - \\sin^2\\theta',
      L: (t) => cos(2 * t), R: (t) => cos(t) ** 2 - sin(t) ** 2, undef: () => null, poles: [],
      meaning: 'The basic form; the next two follow by the Pythagorean identity.',
      example: '$\\cos 120^\\circ = \\cos^2 60^\\circ - \\sin^2 60^\\circ = \\tfrac14 - \\tfrac34 = -\\tfrac12$.',
      derive: ['Set $\\alpha = \\beta = \\theta$ in $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$.', 'This gives $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$. ∎'],
      practice: { q: 'If $\\cos\\theta = 0.8$ and $\\sin\\theta = 0.6$, find $\\cos 2\\theta$.', a: 0.28, ex: '$0.64 - 0.36 = 0.28$.' } },
    { id: 'd3', cat: 'Double-angle identities', tex: '\\cos 2\\theta = 1 - 2\\sin^2\\theta', lhsTex: '\\cos 2\\theta', rhsTex: '1 - 2\\sin^2\\theta',
      L: (t) => cos(2 * t), R: (t) => 1 - 2 * sin(t) ** 2, undef: () => null, poles: [],
      meaning: 'Useful when only $\\sin\\theta$ is known; rearranged it gives the power-reduction formula $\\sin^2\\theta = \\tfrac{1 - \\cos 2\\theta}{2}$.',
      example: 'If $\\sin\\theta = \\tfrac13$: $\\cos 2\\theta = 1 - \\tfrac29 = \\tfrac79$.',
      derive: ['Start from $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$.', 'Replace $\\cos^2\\theta$ by $1 - \\sin^2\\theta$: $\\cos 2\\theta = 1 - 2\\sin^2\\theta$. ∎'],
      practice: { q: 'If $\\sin\\theta = 0.5$, find $\\cos 2\\theta$.', a: 0.5, ex: '$1 - 2(0.25) = 0.5$.' } },
    { id: 'd4', cat: 'Double-angle identities', tex: '\\cos 2\\theta = 2\\cos^2\\theta - 1', lhsTex: '\\cos 2\\theta', rhsTex: '2\\cos^2\\theta - 1',
      L: (t) => cos(2 * t), R: (t) => 2 * cos(t) ** 2 - 1, undef: () => null, poles: [],
      meaning: 'Useful when only $\\cos\\theta$ is known; gives $\\cos^2\\theta = \\tfrac{1 + \\cos 2\\theta}{2}$.',
      example: 'If $\\cos\\theta = \\tfrac{1}{4}$: $\\cos 2\\theta = \\tfrac{2}{16} - 1 = -\\tfrac78$.',
      derive: ['Start from $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$.', 'Replace $\\sin^2\\theta$ by $1 - \\cos^2\\theta$: $\\cos 2\\theta = 2\\cos^2\\theta - 1$. ∎'],
      practice: { q: 'If $\\cos\\theta = 0.6$, find $\\cos 2\\theta$.', a: -0.28, ex: '$2(0.36) - 1 = -0.28$.' } },
    { id: 'd5', cat: 'Double-angle identities', tex: '\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta}', lhsTex: '\\tan 2\\theta', rhsTex: '\\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta}',
      L: (t) => tan(2 * t), R: (t) => (2 * tan(t)) / (1 - tan(t) ** 2),
      undef: (t) => (!nz(cos(t)) ? 'tan θ is undefined' : !nz(cos(2 * t)) ? 'tan 2θ is undefined (tan²θ = 1)' : null), poles: [COS0, { offset: PI / 4, period: PI / 2 }],
      meaning: 'The tangent sum formula with $\\alpha = \\beta$; fails where $\\tan\\theta = \\pm 1$ or $\\tan\\theta$ is undefined.',
      example: 'If $\\tan\\theta = \\tfrac12$: $\\tan 2\\theta = \\dfrac{1}{1 - \\tfrac14} = \\tfrac43$.',
      derive: ['Set $\\alpha = \\beta = \\theta$ in $\\tan(\\alpha + \\beta) = \\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}$.', 'This gives $\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta}$. ∎'],
      practice: { q: 'If $\\tan\\theta = 0.5$, find $\\tan 2\\theta$ (4 decimals).', a: 4 / 3, ex: '$\\dfrac{1}{0.75} \\approx 1.3333$.' } },
    /* Half angle */
    { id: 'h1', cat: 'Half-angle identities', half: 'sin', tex: '\\sin\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 - \\cos\\theta}{2}}', lhsTex: '\\sin\\tfrac{\\theta}{2}', rhsTex: '\\pm\\sqrt{\\tfrac{1 - \\cos\\theta}{2}}',
      L: (t) => sin(t / 2), R: (t) => { const n = halfQuad(t); return (n <= PI + 1e-12 ? 1 : -1) * sqrt(Math.max(0, (1 - cos(t)) / 2)); }, undef: () => null, poles: [],
      meaning: 'The sign is <em>not</em> a choice of two answers: it is fixed by the quadrant in which $\\tfrac{\\theta}{2}$ lies.',
      example: '$\\sin 15^\\circ = +\\sqrt{\\dfrac{1 - \\cos 30^\\circ}{2}} = \\dfrac{\\sqrt{2 - \\sqrt3}}{2} \\approx 0.2588$ (Quadrant I, so +).',
      derive: ['From $\\cos 2x = 1 - 2\\sin^2 x$, solve: $\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$.', 'Put $x = \\tfrac{\\theta}{2}$: $\\sin^2\\tfrac{\\theta}{2} = \\dfrac{1 - \\cos\\theta}{2}$.', 'Take square roots; the sign is that of $\\sin\\tfrac{\\theta}{2}$, determined by its quadrant. ∎'],
      practice: { q: 'Find $\\sin 22.5^\\circ$ (4 decimals).', a: sqrt((1 - sqrt(2) / 2) / 2), ex: '$\\sqrt{\\tfrac{1 - \\sqrt2/2}{2}} \\approx 0.3827$.' } },
    { id: 'h2', cat: 'Half-angle identities', half: 'cos', tex: '\\cos\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1 + \\cos\\theta}{2}}', lhsTex: '\\cos\\tfrac{\\theta}{2}', rhsTex: '\\pm\\sqrt{\\tfrac{1 + \\cos\\theta}{2}}',
      L: (t) => cos(t / 2), R: (t) => { const n = halfQuad(t); return (n <= PI / 2 + 1e-12 || n >= 1.5 * PI - 1e-12 ? 1 : -1) * sqrt(Math.max(0, (1 + cos(t)) / 2)); }, undef: () => null, poles: [],
      meaning: 'As for sine, the sign follows the quadrant of $\\tfrac{\\theta}{2}$.',
      example: '$\\cos 112.5^\\circ = -\\sqrt{\\dfrac{1 + \\cos 225^\\circ}{2}} \\approx -0.3827$ (Quadrant II, so −).',
      derive: ['From $\\cos 2x = 2\\cos^2 x - 1$: $\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}$.', 'Put $x = \\tfrac{\\theta}{2}$ and take square roots with the sign of $\\cos\\tfrac{\\theta}{2}$. ∎'],
      practice: { q: 'Find $\\cos 15^\\circ$ with a half-angle formula (4 decimals).', a: sqrt((1 + sqrt(3) / 2) / 2), ex: '$\\sqrt{\\tfrac{1 + \\sqrt3/2}{2}} \\approx 0.9659$.' } },
    { id: 'h3', cat: 'Half-angle identities', tex: '\\tan\\dfrac{\\theta}{2} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta}', lhsTex: '\\tan\\tfrac{\\theta}{2}', rhsTex: '\\dfrac{1 - \\cos\\theta}{\\sin\\theta}',
      L: (t) => tan(t / 2), R: (t) => (1 - cos(t)) / sin(t), undef: (t) => (!nz(sin(t)) ? 'sin θ = 0, so the right side is undefined (θ/2 is a multiple of 90°)' : null), poles: [{ offset: 0, period: PI }],
      meaning: 'No ± is needed: the sign of the right side automatically matches $\\tan\\tfrac{\\theta}{2}$. Equivalently $\\tan\\tfrac{\\theta}{2} = \\dfrac{\\sin\\theta}{1 + \\cos\\theta}$.',
      example: '$\\tan 15^\\circ = \\dfrac{1 - \\tfrac{\\sqrt3}{2}}{\\tfrac12} = 2 - \\sqrt3 \\approx 0.2679$.',
      derive: ['$\\tan\\tfrac{\\theta}{2} = \\dfrac{\\sin\\tfrac{\\theta}{2}}{\\cos\\tfrac{\\theta}{2}}$; multiply top and bottom by $2\\sin\\tfrac{\\theta}{2}$.', 'Numerator: $2\\sin^2\\tfrac{\\theta}{2} = 1 - \\cos\\theta$. Denominator: $2\\sin\\tfrac{\\theta}{2}\\cos\\tfrac{\\theta}{2} = \\sin\\theta$.', 'So $\\tan\\tfrac{\\theta}{2} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$ wherever $\\sin\\theta \\ne 0$. ∎'],
      practice: { q: 'Find $\\tan 15^\\circ$ (4 decimals).', a: 2 - sqrt(3), ex: '$2 - \\sqrt3 \\approx 0.2679$.' } }
  ];
  lab.identities = IDS;

  lab.theory = () => TL.md(`
    <h3>What is an identity?</h3>
    <p>An <strong>identity</strong> is an equation that is true for <em>every</em> value of the variable for which both sides are defined. Compare $\\sin^2\\theta + \\cos^2\\theta = 1$ (true for all $\\theta$) with the <em>conditional equation</em> $\\sin\\theta = \\tfrac12$ (true only for particular $\\theta$).</p>
    <p>The phrase “where both sides are defined” matters. $1 + \\tan^2\\theta = \\sec^2\\theta$ is an identity on the set $\\theta \\ne \\tfrac{\\pi}{2} + k\\pi$; at $\\theta = \\tfrac{\\pi}{2}$ neither side exists, so the identity says nothing there.</p>

    <h3>The families covered in this laboratory</h3>
    <ul>
      <li><strong>Pythagorean</strong>: from $x^2 + y^2 = 1$ on the unit circle.</li>
      <li><strong>Reciprocal and quotient</strong>: the definitions of tan, cot, sec and csc in terms of sin and cos.</li>
      <li><strong>Sum and difference</strong>: from the distance formula on the unit circle (all the rest follow from $\\cos(\\alpha - \\beta)$).</li>
      <li><strong>Double-angle</strong>: the sum formulas with $\\alpha = \\beta$.</li>
      <li><strong>Half-angle</strong>: the double-angle formulas solved for the smaller angle.</li>
    </ul>

    <h3>How to prove an identity</h3>
    <ol>
      <li>Work on one side only (usually the more complicated one) and transform it into the other. Do not “cross-multiply” or square both sides: those steps assume what you want to show and can introduce false solutions.</li>
      <li>Rewrite everything in terms of sine and cosine.</li>
      <li>Look for Pythagorean patterns such as $1 - \\cos^2\\theta$, factor, or combine fractions over a common denominator.</li>
      <li>State the domain: which values of the variable must be excluded.</li>
    </ol>
    <p><strong>Example.</strong> Prove $\\dfrac{\\sin\\theta}{1 + \\cos\\theta} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$ for $\\sin\\theta \\ne 0$.</p>
    $$\\frac{\\sin\\theta}{1 + \\cos\\theta}\\cdot\\frac{1 - \\cos\\theta}{1 - \\cos\\theta} = \\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos^2\\theta} = \\frac{\\sin\\theta(1 - \\cos\\theta)}{\\sin^2\\theta} = \\frac{1 - \\cos\\theta}{\\sin\\theta}.$$

    <h3>Numerical evidence is not proof</h3>
    <div class="callout warn"><strong>Important</strong><p>The verification tool in the Exploration tab evaluates both sides at angles you choose. Agreement at any number of angles is <em>evidence</em>, not proof: an identity is a claim about infinitely many angles, and floating-point arithmetic is only approximate. A single clear disagreement does, however, <em>disprove</em> a proposed identity. For instance, $\\sin 2\\theta = 2\\sin\\theta$ fails at $\\theta = 90^\\circ$ ($0 \\ne 2$).</p></div>
  `);

  lab.explore = function (root, opts) {
    opts = opts || {};
    const st = { id: 'p1', t: 60, b: 30 };
    const cats = [...new Set(IDS.map((i) => i.cat))];
    root.innerHTML = `
      <div class="card">
        <h3>${TL.icon('target')} Identity verification tool</h3>
        <div class="split" style="margin-top:8px">
          <div class="stack">
            <label class="field"><span>Identity</span><select data-id>${cats.map((c) => `<optgroup label="${c}">${IDS.filter((i) => i.cat === c).map((i) => `<option value="${i.id}">${i.tex.replace(/\\dfrac|\\tfrac/g, '').replace(/\\left|\\right/g, '').replace(/\\/g, '').replace(/[{}]/g, '').replace(/theta/g, 'θ').replace(/alpha/g, 'α').replace(/beta/g, 'β').replace(/\^2/g, '²').replace(/sqrt/g, '√').replace(/cdot/g, '·').replace(/pm/g, '±')}</option>`).join('')}</optgroup>`).join('')}</select></label>
            <div data-fx style="font-size:18px;overflow-x:auto;overflow-y:hidden"></div>
            <div class="slider"><label for="idT" data-tl>θ</label><input type="range" id="idT" min="-360" max="360" step="1" value="60"><output data-ot></output></div>
            <form class="unit-input" data-tf autocomplete="off"><input type="text" data-ti value="60" aria-label="Angle in degrees"><span class="u">deg</span><button class="btn sm" type="submit">Set</button></form>
            <div data-beta hidden>
              <div class="slider"><label for="idB">β</label><input type="range" id="idB" min="-360" max="360" step="1" value="30"><output data-ob></output></div>
            </div>
            <div class="btn-row"><button class="btn ghost sm" data-rand>${TL.icon('shuffle')} Random angle</button>
              ${[0, 30, 45, 90, 180, 270].map((d) => `<button class="chip" data-q="${d}">${d}°</button>`).join('')}</div>
          </div>
          <div>
            <div class="verify-out" data-out></div>
            <div data-status style="margin-top:10px"></div>
          </div>
        </div>
        <div class="canvas-box short section" data-c style="margin-top:16px"></div>
        <div class="legend"><span><i class="swatch" style="background:var(--c-cos)"></i> left-hand side</span><span><i class="swatch" style="background:var(--c-sin)"></i> right-hand side (dashed)</span><span class="muted">x in radians${''}; vertical line: current angle</span></div>
        <div class="callout warn" style="margin-top:14px"><p><strong>Evidence, not proof.</strong> Agreement at the angles you test shows the identity is <em>plausible</em>. Only an algebraic derivation proves it for all angles in its domain. A disagreement, though, is enough to disprove a claimed identity.</p></div>
      </div>
      ${opts.compact ? '' : cats.map((c) => `<div class="section"><div class="section-head"><h2>${c}</h2></div><div class="grid g2" data-cat="${c}"></div></div>`).join('')}`;
    const $ = (s) => root.querySelector(s);
    const plot = new TL.Plot($('[data-c]'), { xmin: -2 * PI, xmax: 2 * PI, ymin: -3, ymax: 3, xTicks: 'pi', label: 'Graphs of both sides of the identity' });
    TL.plotTools(plot);

    function cur() { return IDS.find((i) => i.id === st.id); }
    function update() {
      const I = cur();
      $('[data-beta]').hidden = !I.beta;
      $('[data-tl]').textContent = I.beta ? 'α' : 'θ';
      $('[data-fx]').innerHTML = TL.tex(I.tex, true) + (I.note ? `<p class="note">${TL.md(I.note)}</p>` : '');
      $('#idT').value = TL.clamp(st.t, -360, 360); $('[data-ot]').textContent = TL.fmt(st.t, 2) + '°';
      $('#idB').value = st.b; $('[data-ob]').textContent = TL.fmt(st.b, 2) + '°';
      const t = TL.deg2rad(st.t), b = TL.deg2rad(st.b);
      const why = I.undef(t, b);
      const L = I.L(t, b), R = I.R(t, b);
      const show = (v) => (why || !isFinite(v) ? '—' : TL.fmt(v, 10));
      const vars = I.beta ? `α = ${TL.fmt(st.t, 2)}°, β = ${TL.fmt(st.b, 2)}°` : `θ = ${TL.fmt(st.t, 2)}°`;
      $('[data-out]').innerHTML = `
        <div class="readout" style="grid-template-columns:1fr"><div class="r cos"><div class="k">Left side ${TL.tex(I.lhsTex)}</div><div class="v">${show(L)}</div></div></div>
        <div class="readout" style="grid-template-columns:1fr"><div class="r sin"><div class="k">Right side ${TL.tex(I.rhsTex)}</div><div class="v">${show(R)}</div></div></div>
        <div class="readout" style="grid-template-columns:1fr"><div class="r"><div class="k">|Left − Right|</div><div class="v">${why ? '—' : Math.abs(L - R).toExponential(2)}</div></div></div>`;
      let status;
      if (why) status = `<div class="callout warn"><p><strong>Outside the domain at ${vars}.</strong> ${TL.esc(why)}. The identity makes no claim here.</p></div>`;
      else if (Math.abs(L - R) < 1e-9 * Math.max(1, Math.abs(L))) status = `<div class="callout ok"><p><strong>Both sides agree at ${vars}</strong> (to within rounding error). This is consistent with the identity, but it is not a proof.</p></div>`;
      else status = `<div class="callout warn"><p><strong>The sides differ at ${vars}.</strong></p></div>`;
      if (I.half) {
        const n = TL.rad2deg(halfQuad(t));
        const q = n < 90 ? 'I' : n < 180 ? 'II' : n < 270 ? 'III' : 'IV';
        status += `<p class="note">θ/2 ≡ ${TL.fmt(n, 2)}° lies in Quadrant ${q} (or on an axis), so the ${I.half === 'sin' ? (n <= 180 ? '+' : '−') : (n <= 90 || n >= 270 ? '+' : '−')} sign is used.</p>`;
      }
      $('[data-status]').innerHTML = status;
      // graph
      const poles = typeof I.poles === 'function' ? I.poles(b) : I.poles;
      const asym = (a, c) => { const out = []; poles.forEach((p) => { for (let k = Math.ceil((a - p.offset) / p.period); p.offset + k * p.period <= c && out.length < 300; k++) out.push(p.offset + k * p.period); }); return out; };
      plot.series = [
        { fn: (x) => I.L(x, b), color: TL.cssVar('--c-cos'), width: 4, alpha: 0.55, asymptotes: asym, showAsymptotes: false },
        { fn: (x) => I.R(x, b), color: TL.cssVar('--c-sin'), width: 2, dash: [7, 5], asymptotes: asym }
      ];
      plot.vlines = [{ v: t, color: TL.cssVar('--blue'), dash: [2, 3], width: 1.5 }];
      plot.draw();
    }
    $('[data-id]').addEventListener('change', (e) => { st.id = e.target.value; update(); });
    $('#idT').addEventListener('input', (e) => { st.t = +e.target.value; $('[data-ti]').value = st.t; update(); });
    $('#idB').addEventListener('input', (e) => { st.b = +e.target.value; update(); });
    $('[data-tf]').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = TL.parse($('[data-ti]').value);
      if (!isFinite(v) || Math.abs(v) > 3600) { $('[data-ti]').classList.add('invalid'); return; }
      $('[data-ti]').classList.remove('invalid'); st.t = v; update();
    });
    $('[data-rand]').addEventListener('click', () => { st.t = TL.rint(-3600, 3600) / 10; st.b = TL.rint(-180, 180); $('[data-ti]').value = st.t; update(); });
    root.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { st.t = +b.dataset.q; $('[data-ti]').value = st.t; update(); }));

    if (!opts.compact) {
      cats.forEach((c) => {
        $(`[data-cat="${c}"]`).innerHTML = IDS.filter((i) => i.cat === c).map((I) => `
          <div class="card id-card" data-card="${I.id}">
            <div class="fx">${TL.tex(I.tex, true)}</div>
            <p><strong>Meaning.</strong> ${TL.md(I.meaning)}</p>
            <p><strong>Example.</strong> ${TL.md(I.example)}</p>
            <details class="derive"><summary>Derivation</summary><ol class="steps">${I.derive.map((d) => `<li><div>${TL.md(d)}</div></li>`).join('')}</ol></details>
            <details class="derive"><summary>Practice exercise</summary>
              <div class="q" style="margin-bottom:8px">${TL.md(I.practice.q)}</div>
              <form class="unit-input" data-pf autocomplete="off"><input type="text" aria-label="Your answer" placeholder="Answer"><button class="btn sm" type="submit">Check</button></form>
              <div data-pfb></div></details>
            <div class="btn-row" style="margin-top:10px"><button class="btn ghost sm" data-try="${I.id}">${TL.icon('target')} Verify numerically</button></div>
          </div>`).join('');
      });
      root.querySelectorAll('[data-card]').forEach((card) => {
        const I = IDS.find((i) => i.id === card.dataset.card);
        card.querySelector('[data-pf]').addEventListener('submit', (e) => {
          e.preventDefault();
          const inp = card.querySelector('[data-pf] input');
          const v = TL.parse(inp.value);
          const fb = card.querySelector('[data-pfb]');
          if (!isFinite(v)) { fb.innerHTML = '<div class="fb bad">Enter a number or expression.</div>'; return; }
          const ok = Math.abs(v - I.practice.a) <= Math.max(0.0011, Math.abs(I.practice.a) * 0.001);
          TL.recordAnswer(ok);
          fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><strong>${ok ? 'Correct.' : 'Not quite.'}</strong><div class="expl">${TL.md(I.practice.ex)}</div></div>`;
        });
        card.querySelector('[data-try]').addEventListener('click', () => {
          st.id = I.id; $('[data-id]').value = I.id; update();
          root.querySelector('.card').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
    TL.onThemeHooks = TL.onThemeHooks || new Set();
    TL.onThemeHooks.add(update);
    update();
    return {
      set(id, t, b) { st.id = id; st.t = t; if (b !== undefined) st.b = b; $('[data-id]').value = id; $('[data-ti]').value = t; update(); },
      destroy() { plot.destroy(); TL.onThemeHooks.delete(update); }
    };
  };

  lab.experiments = [
    { id: 'id1', title: 'Testing the Pythagorean identity', steps: ['Choose sin²θ + cos²θ = 1.', 'Try several angles, including a random one. Watch |Left − Right|.'],
      question: 'What value does sin²θ + cos²θ take at θ = 137°?', type: 'num', answer: 1, setup: (a) => a.set('p1', 137),
      explain: 'It is 1 (up to rounding of order $10^{-16}$), as the identity predicts for every angle.' },
    { id: 'id2', title: 'Where an identity is undefined', steps: ['Choose 1 + tan²θ = sec²θ.', 'Set θ = 90°.'],
      question: 'What does the tool report at θ = 90°?', type: 'mcq', options: ['Both sides equal 1', 'The sides differ', 'Outside the domain: cos θ = 0', 'Both sides equal 0'], answer: 2, setup: (a) => a.set('p2', 90),
      explain: '$\\tan 90^\\circ$ and $\\sec 90^\\circ$ do not exist, so the identity makes no claim there. On the graph, both sides have asymptotes at $x = \\tfrac{\\pi}{2} + k\\pi$.' },
    { id: 'id3', title: 'A sum formula', steps: ['Choose sin(α + β).', 'Set α = 45° with the slider and β = 30°.'],
      question: 'What is sin(45° + 30°)? (4 decimals)', type: 'num', answer: Math.sin(TL.deg2rad(75)), setup: (a) => a.set('s1', 45, 30),
      explain: '$\\sin 75^\\circ = \\tfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$. Note this is not $\\sin 45^\\circ + \\sin 30^\\circ \\approx 1.2071$.' },
    { id: 'id4', title: 'Choosing the half-angle sign', steps: ['Choose the half-angle formula for sin(θ/2).', 'Set θ = 450°. Read which quadrant θ/2 is in.'],
      question: 'Which sign does the formula use for θ = 450°?', type: 'mcq', options: ['+ (θ/2 = 225° is in Quadrant III)', '− (θ/2 = 225° is in Quadrant III)', '+ (θ/2 is in Quadrant I)', 'Either sign works'], answer: 1, setup: (a) => a.set('h1', 450),
      explain: '$\\tfrac{450^\\circ}{2} = 225^\\circ$ lies in Quadrant III where sine is negative, so the − sign is taken: $\\sin 225^\\circ = -\\sqrt{\\tfrac{1 - \\cos 450^\\circ}{2}} = -\\tfrac{\\sqrt2}{2}$.' }
  ];
})();
