/* Question bank (13+ hand-written questions per laboratory) and random question generators.
   Types: mcq (options + answer index), tf (answer true/false), num (numeric answer, tolerance),
   fill (fill in the blank: numeric answer or a list of accepted words).
   Numeric answers accept expressions such as sqrt(3)/2, 3pi/4 or 0.866. */
(function () {
  'use strict';
  const TL = window.TL;
  const S = Math.sqrt;
  const d2r = TL.deg2rad, r2d = TL.rad2deg;

  const Q = [
    /* ---------- Unit circle ---------- */
    { lab: 'unit-circle', diff: 'beginner', type: 'mcq', q: 'Which point on the unit circle corresponds to $\\theta = 90^\\circ$?', options: ['$(1, 0)$', '$(0, 1)$', '$(-1, 0)$', '$(0, -1)$'], answer: 1, explain: 'The terminal point is $(\\cos 90^\\circ, \\sin 90^\\circ) = (0, 1)$: a quarter turn counter-clockwise from $(1, 0)$.' },
    { lab: 'unit-circle', diff: 'beginner', type: 'num', q: 'Convert $135^\\circ$ to radians. (Give a decimal or an expression such as 3pi/4.)', answer: 3 * Math.PI / 4, unit: 'rad', explain: '$135^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{3\\pi}{4} \\approx 2.3562$.' },
    { lab: 'unit-circle', diff: 'beginner', type: 'fill', q: 'Fill in the blank: $\\cos 60^\\circ = $ ____', answer: 0.5, explain: 'The 30-60-90 triangle in the unit circle has horizontal leg $\\tfrac12$, so $\\cos 60^\\circ = \\tfrac{1}{2}$.' },
    { lab: 'unit-circle', diff: 'beginner', type: 'tf', q: 'For an angle $\\theta$ in standard position, $\\sin\\theta$ is the $y$-coordinate of its terminal point on the unit circle.', answer: true, explain: 'By definition the terminal point is $(x, y) = (\\cos\\theta, \\sin\\theta)$, so $y = \\sin\\theta$.' },
    { lab: 'unit-circle', diff: 'intermediate', type: 'mcq', q: 'In which quadrant is $\\sin\\theta < 0$ and $\\cos\\theta > 0$?', options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], answer: 3, explain: 'Cosine is the $x$-coordinate (positive on the right) and sine is the $y$-coordinate (negative below the axis). Right and below is Quadrant IV.' },
    { lab: 'unit-circle', diff: 'intermediate', type: 'num', q: 'What is the reference angle of $225^\\circ$, in degrees?', answer: 45, unit: '°', explain: '$225^\\circ$ lies in Quadrant III, so the reference angle is $225^\\circ - 180^\\circ = 45^\\circ$.' },
    { lab: 'unit-circle', diff: 'intermediate', type: 'mcq', q: 'What is the exact value of $\\sin\\left(\\dfrac{5\\pi}{6}\\right)$?', options: ['$-\\dfrac{1}{2}$', '$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{2}$', '$-\\dfrac{\\sqrt{3}}{2}$'], answer: 1, explain: '$\\tfrac{5\\pi}{6} = 150^\\circ$ is in Quadrant II with reference angle $30^\\circ$. Sine is positive there, so $\\sin 150^\\circ = \\sin 30^\\circ = \\tfrac12$.' },
    { lab: 'unit-circle', diff: 'intermediate', type: 'tf', q: '$\\tan 90^\\circ = 1$.', answer: false, explain: '$\\tan 90^\\circ = \\dfrac{\\sin 90^\\circ}{\\cos 90^\\circ} = \\dfrac{1}{0}$, which is undefined. (It is $\\tan 45^\\circ$ that equals 1.)' },
    { lab: 'unit-circle', diff: 'intermediate', type: 'num', q: 'Convert $\\dfrac{7\\pi}{6}$ radians to degrees.', answer: 210, unit: '°', explain: '$\\dfrac{7\\pi}{6}\\cdot\\dfrac{180^\\circ}{\\pi} = 7 \\cdot 30^\\circ = 210^\\circ$.' },
    { lab: 'unit-circle', diff: 'advanced', type: 'mcq', q: 'Using the symmetry of the unit circle, $\\cos(-\\theta)$ equals:', options: ['$-\\cos\\theta$', '$\\sin\\theta$', '$\\cos\\theta$', '$-\\sin\\theta$'], answer: 2, explain: 'Reflecting the terminal point $(x, y)$ in the $x$-axis gives $(x, -y)$. The $x$-coordinate is unchanged, so cosine is even: $\\cos(-\\theta) = \\cos\\theta$.' },
    { lab: 'unit-circle', diff: 'advanced', type: 'num', q: 'Find the angle in $[0^\\circ, 360^\\circ)$ that is coterminal with $-510^\\circ$.', answer: 210, unit: '°', explain: 'Add multiples of $360^\\circ$: $-510^\\circ + 2\\cdot 360^\\circ = 210^\\circ$.' },
    { lab: 'unit-circle', diff: 'advanced', type: 'fill', q: 'The terminal point $\\left(-\\tfrac{\\sqrt{3}}{2}, -\\tfrac{1}{2}\\right)$ corresponds to $\\theta = $ ____ degrees, with $0^\\circ \\le \\theta < 360^\\circ$.', answer: 210, explain: 'Both coordinates are negative (Quadrant III). The reference angle has $\\cos = \\tfrac{\\sqrt3}{2}$, i.e. $30^\\circ$, so $\\theta = 180^\\circ + 30^\\circ = 210^\\circ$.' },
    { lab: 'unit-circle', diff: 'advanced', type: 'mcq', q: 'If $\\sin\\theta = \\tfrac{3}{5}$ and $\\theta$ is in Quadrant II, what is $\\cos\\theta$?', options: ['$\\tfrac{4}{5}$', '$-\\tfrac{4}{5}$', '$-\\tfrac{3}{4}$', '$\\tfrac{5}{4}$'], answer: 1, explain: '$\\cos^2\\theta = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}$, so $\\cos\\theta = \\pm\\tfrac45$. In Quadrant II the $x$-coordinate is negative: $\\cos\\theta = -\\tfrac45$.' },

    /* ---------- Right triangle ---------- */
    { lab: 'right-triangle', diff: 'beginner', type: 'mcq', q: 'In a right triangle, the side opposite the right angle is called the:', options: ['adjacent side', 'opposite side', 'hypotenuse', 'altitude'], answer: 2, explain: 'The hypotenuse is opposite the $90^\\circ$ angle and is always the longest side.' },
    { lab: 'right-triangle', diff: 'beginner', type: 'num', q: 'A right triangle has legs 6 cm and 8 cm. How long is the hypotenuse (cm)?', answer: 10, unit: 'cm', explain: '$c = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ cm.' },
    { lab: 'right-triangle', diff: 'beginner', type: 'mcq', q: 'In SOH-CAH-TOA, “SOH” stands for:', options: ['$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$', '$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$', '$\\sec\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$', '$\\sin\\theta = \\dfrac{\\text{hypotenuse}}{\\text{opposite}}$'], answer: 0, explain: 'S-O-H: Sine = Opposite over Hypotenuse.' },
    { lab: 'right-triangle', diff: 'beginner', type: 'tf', q: 'For an acute angle in a right triangle, $\\sin\\theta$ can be greater than 1.', answer: false, explain: 'The opposite side is a leg, and a leg is always shorter than the hypotenuse, so $0 < \\sin\\theta < 1$.' },
    { lab: 'right-triangle', diff: 'intermediate', type: 'num', q: 'In a right triangle, $\\theta = 30^\\circ$ and the hypotenuse is 12. Find the side opposite $\\theta$.', answer: 6, explain: '$\\text{opp} = \\text{hyp}\\cdot\\sin 30^\\circ = 12 \\cdot \\tfrac12 = 6$.' },
    { lab: 'right-triangle', diff: 'intermediate', type: 'num', q: '$\\theta = 40^\\circ$ and the adjacent side is 10 m. Find the opposite side (m, to 2 decimals).', answer: 10 * Math.tan(d2r(40)), unit: 'm', explain: '$\\text{opp} = \\text{adj}\\cdot\\tan 40^\\circ = 10 \\cdot 0.8391 \\approx 8.39$ m.' },
    { lab: 'right-triangle', diff: 'intermediate', type: 'num', q: 'The opposite side is 5 and the adjacent side is 12. Find $\\theta$ in degrees (2 decimals).', answer: r2d(Math.atan(5 / 12)), unit: '°', tol: 0.05, explain: '$\\theta = \\arctan\\left(\\tfrac{5}{12}\\right) \\approx 22.62^\\circ$.' },
    { lab: 'right-triangle', diff: 'intermediate', type: 'fill', q: 'If $\\sin\\theta = 0.6$ for an acute angle $\\theta$, then $\\cos\\theta = $ ____', answer: 0.8, explain: 'A 3-4-5 triangle: opposite 3, hypotenuse 5, so adjacent 4 and $\\cos\\theta = \\tfrac45 = 0.8$.' },
    { lab: 'right-triangle', diff: 'advanced', type: 'num', q: 'The hypotenuse is 20 and the side adjacent to $\\theta$ is 16. Find $\\theta$ in degrees (2 decimals).', answer: r2d(Math.acos(0.8)), unit: '°', tol: 0.05, explain: '$\\cos\\theta = \\tfrac{16}{20} = 0.8$, so $\\theta = \\arccos 0.8 \\approx 36.87^\\circ$.' },
    { lab: 'right-triangle', diff: 'advanced', type: 'mcq', q: 'If $\\alpha$ and $\\beta$ are the two acute angles of a right triangle, then $\\sin\\alpha$ equals:', options: ['$\\sin\\beta$', '$\\cos\\beta$', '$\\tan\\beta$', '$\\dfrac{1}{\\cos\\beta}$'], answer: 1, explain: 'The side opposite $\\alpha$ is adjacent to $\\beta$, so $\\sin\\alpha = \\cos\\beta$. These are complementary angles ($\\alpha + \\beta = 90^\\circ$), the origin of the name “co-sine”.' },
    { lab: 'right-triangle', diff: 'advanced', type: 'tf', q: 'Sides of length 7, 24 and 25 form a right triangle.', answer: true, explain: '$7^2 + 24^2 = 49 + 576 = 625 = 25^2$, so by the converse of the Pythagorean theorem it is a right triangle.' },
    { lab: 'right-triangle', diff: 'advanced', type: 'num', q: 'A 10 m ladder makes a $72^\\circ$ angle with level ground. How high up the wall does it reach (m, 2 decimals)?', answer: 10 * Math.sin(d2r(72)), unit: 'm', explain: 'Height is opposite the $72^\\circ$ angle: $h = 10\\sin 72^\\circ \\approx 9.51$ m.' },

    /* ---------- Graphs ---------- */
    { lab: 'graphs', diff: 'beginner', type: 'mcq', q: 'What is the period of $y = \\sin x$?', options: ['$\\pi$', '$2\\pi$', '$\\dfrac{\\pi}{2}$', '$1$'], answer: 1, explain: 'One full revolution of the unit circle, $2\\pi$, brings sine back to the same value and direction.' },
    { lab: 'graphs', diff: 'beginner', type: 'num', q: 'What is the amplitude of $y = -3\\cos x$?', answer: 3, explain: 'Amplitude is $|A| = |-3| = 3$. The negative sign reflects the graph in the $x$-axis but does not change the amplitude.' },
    { lab: 'graphs', diff: 'beginner', type: 'tf', q: 'The range of $y = \\cos x$ is $[-1, 1]$.', answer: true, explain: 'Cosine is an $x$-coordinate on the unit circle, so it takes every value from $-1$ to $1$ and no others.' },
    { lab: 'graphs', diff: 'beginner', type: 'mcq', q: 'Where does $y = \\tan x$ have vertical asymptotes?', options: ['$x = k\\pi$', '$x = \\dfrac{\\pi}{2} + k\\pi$', '$x = 2k\\pi$', 'It has none'], answer: 1, explain: '$\\tan x = \\dfrac{\\sin x}{\\cos x}$ is undefined where $\\cos x = 0$, i.e. $x = \\tfrac{\\pi}{2} + k\\pi$, $k \\in \\mathbb{Z}$.' },
    { lab: 'graphs', diff: 'intermediate', type: 'num', q: 'What is the period of $y = \\sin(4x)$? (decimal or expression such as pi/2)', answer: Math.PI / 2, explain: 'Period $= \\dfrac{2\\pi}{|B|} = \\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2} \\approx 1.5708$.' },
    { lab: 'graphs', diff: 'intermediate', type: 'mcq', q: 'What is the phase shift of $y = \\cos(2x - \\pi)$?', options: ['$\\pi$ to the right', '$\\dfrac{\\pi}{2}$ to the right', '$\\dfrac{\\pi}{2}$ to the left', '$\\pi$ to the left'], answer: 1, explain: 'Write $2x - \\pi = 2\\left(x - \\tfrac{\\pi}{2}\\right)$. The shift is $-\\tfrac{C}{B} = \\tfrac{\\pi}{2}$, to the right.' },
    { lab: 'graphs', diff: 'intermediate', type: 'num', q: 'What is the maximum value of $y = 2\\sin x + 3$?', answer: 5, explain: 'The maximum of $\\sin x$ is 1, so the maximum of $y$ is $2(1) + 3 = 5$.' },
    { lab: 'graphs', diff: 'intermediate', type: 'fill', q: 'The period of $y = \\tan(3x)$ is ____ (decimal or expression).', answer: Math.PI / 3, explain: 'Tangent has period $\\pi$, so $y = \\tan(Bx)$ has period $\\dfrac{\\pi}{|B|} = \\dfrac{\\pi}{3} \\approx 1.0472$.' },
    { lab: 'graphs', diff: 'intermediate', type: 'tf', q: 'The graph of $y = \\sin\\left(x + \\dfrac{\\pi}{2}\\right)$ is identical to the graph of $y = \\cos x$.', answer: true, explain: 'Shifting sine left by $\\tfrac{\\pi}{2}$ gives cosine: $\\sin(x + \\tfrac{\\pi}{2}) = \\sin x\\cos\\tfrac{\\pi}{2} + \\cos x\\sin\\tfrac{\\pi}{2} = \\cos x$.' },
    { lab: 'graphs', diff: 'advanced', type: 'num', q: 'What is the period of $y = 4\\sin\\left(\\dfrac{\\pi x}{6}\\right) + 1$?', answer: 12, explain: '$B = \\tfrac{\\pi}{6}$, so the period is $\\dfrac{2\\pi}{\\pi/6} = 12$.' },
    { lab: 'graphs', diff: 'advanced', type: 'mcq', q: 'What is the range of $y = -2\\sin x + 1$?', options: ['$[-2, 2]$', '$[-1, 3]$', '$[-3, 1]$', '$[1, 3]$'], answer: 1, explain: '$-2\\sin x$ ranges over $[-2, 2]$; adding 1 gives $[-1, 3]$.' },
    { lab: 'graphs', diff: 'advanced', type: 'num', q: 'Find the smallest $x > 0$ where $y = 3\\sin\\left(2x - \\dfrac{\\pi}{3}\\right)$ reaches its maximum. (decimal or expression)', answer: 5 * Math.PI / 12, explain: 'The maximum occurs when $2x - \\tfrac{\\pi}{3} = \\tfrac{\\pi}{2}$, so $2x = \\tfrac{5\\pi}{6}$ and $x = \\tfrac{5\\pi}{12} \\approx 1.309$.' },
    { lab: 'graphs', diff: 'advanced', type: 'tf', q: '$y = 5\\tan x$ has amplitude 5.', answer: false, explain: 'Tangent is unbounded, so it has no amplitude. The factor 5 is a vertical stretch: at $x = \\tfrac{\\pi}{4}$ the value is 5 instead of 1.' },

    /* ---------- Inverse ---------- */
    { lab: 'inverse', diff: 'beginner', type: 'num', q: 'Evaluate $\\arcsin\\left(\\tfrac{1}{2}\\right)$ in degrees.', answer: 30, unit: '°', explain: 'We need the angle in $[-90^\\circ, 90^\\circ]$ whose sine is $\\tfrac12$: that is $30^\\circ$.' },
    { lab: 'inverse', diff: 'beginner', type: 'mcq', q: 'What is the domain of $y = \\arccos x$?', options: ['All real numbers', '$[0, \\pi]$', '$[-1, 1]$', '$(-1, 1)$'], answer: 2, explain: 'Cosine only produces values in $[-1, 1]$, so only those can be fed to arccos. ($[0, \\pi]$ is its range.)' },
    { lab: 'inverse', diff: 'beginner', type: 'tf', q: '$\\sin^{-1}x$ means $\\dfrac{1}{\\sin x}$.', answer: false, explain: '$\\sin^{-1}x$ is the inverse function $\\arcsin x$. The reciprocal $\\dfrac{1}{\\sin x}$ is $\\csc x$, which would be written $(\\sin x)^{-1}$.' },
    { lab: 'inverse', diff: 'beginner', type: 'mcq', q: 'What is the range of $y = \\arctan x$?', options: ['$\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$', '$\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]$', '$(0, \\pi)$', '$[-1, 1]$'], answer: 0, explain: 'The principal branch of tangent is $\\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$, open because tangent is undefined at the endpoints.' },
    { lab: 'inverse', diff: 'intermediate', type: 'num', q: 'Evaluate $\\arccos\\left(-\\tfrac{1}{2}\\right)$ in degrees.', answer: 120, unit: '°', explain: 'Arccos returns angles in $[0^\\circ, 180^\\circ]$. The reference angle is $60^\\circ$ and cosine is negative in Quadrant II, so the answer is $120^\\circ$.' },
    { lab: 'inverse', diff: 'intermediate', type: 'num', q: 'Evaluate $\\arctan(-1)$ in degrees.', answer: -45, unit: '°', explain: 'Arctan returns angles in $(-90^\\circ, 90^\\circ)$. $\\tan(-45^\\circ) = -1$, so the answer is $-45^\\circ$ (not $135^\\circ$).' },
    { lab: 'inverse', diff: 'intermediate', type: 'mcq', q: 'Evaluate $\\arcsin\\left(\\sin\\dfrac{5\\pi}{6}\\right)$.', options: ['$\\dfrac{5\\pi}{6}$', '$\\dfrac{\\pi}{6}$', '$-\\dfrac{\\pi}{6}$', '$\\dfrac{1}{2}$'], answer: 1, explain: '$\\sin\\tfrac{5\\pi}{6} = \\tfrac12$ and $\\arcsin\\tfrac12 = \\tfrac{\\pi}{6}$. The cancellation $\\arcsin(\\sin x) = x$ only holds for $x \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$.' },
    { lab: 'inverse', diff: 'intermediate', type: 'fill', q: 'For every $x$ in $[-1, 1]$: $\\arcsin x + \\arccos x = $ ____ (radians, decimal or expression)', answer: Math.PI / 2, explain: 'If $\\arcsin x = \\alpha$, then $\\cos(\\tfrac{\\pi}{2} - \\alpha) = \\sin\\alpha = x$ with $\\tfrac{\\pi}{2} - \\alpha \\in [0, \\pi]$, so $\\arccos x = \\tfrac{\\pi}{2} - \\alpha$.' },
    { lab: 'inverse', diff: 'advanced', type: 'mcq', q: 'What is $\\arcsin(2)$?', options: ['$\\dfrac{\\pi}{3}$', '$\\dfrac{\\pi}{2}$', 'Undefined (no real value)', '$0.5$'], answer: 2, explain: 'No real angle has sine 2, because $|\\sin\\theta| \\le 1$. The input is outside the domain $[-1, 1]$.' },
    { lab: 'inverse', diff: 'advanced', type: 'num', q: 'Evaluate $\\cos\\left(\\arcsin\\tfrac{3}{5}\\right)$.', answer: 0.8, explain: 'Let $\\theta = \\arcsin\\tfrac35 \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$, where cosine is non-negative. Then $\\cos\\theta = \\sqrt{1 - \\tfrac{9}{25}} = \\tfrac45 = 0.8$.' },
    { lab: 'inverse', diff: 'advanced', type: 'num', q: 'Evaluate $\\tan\\left(\\arccos\\left(-\\tfrac{\\sqrt{2}}{2}\\right)\\right)$.', answer: -1, explain: '$\\arccos\\left(-\\tfrac{\\sqrt2}{2}\\right) = \\tfrac{3\\pi}{4}$, and $\\tan\\tfrac{3\\pi}{4} = -1$.' },
    { lab: 'inverse', diff: 'advanced', type: 'tf', q: '$\\arccos\\left(\\cos\\left(-\\dfrac{\\pi}{3}\\right)\\right) = -\\dfrac{\\pi}{3}$.', answer: false, explain: '$\\cos(-\\tfrac{\\pi}{3}) = \\tfrac12$ and $\\arccos\\tfrac12 = \\tfrac{\\pi}{3}$. Arccos never returns a negative angle.' },

    /* ---------- Identities ---------- */
    { lab: 'identities', diff: 'beginner', type: 'tf', q: '$\\sin^2\\theta + \\cos^2\\theta = 1$ holds for every real number $\\theta$.', answer: true, explain: 'The point $(\\cos\\theta, \\sin\\theta)$ always lies on the unit circle $x^2 + y^2 = 1$.' },
    { lab: 'identities', diff: 'beginner', type: 'mcq', q: 'Which identity defines $\\sec\\theta$?', options: ['$\\sec\\theta = \\dfrac{1}{\\sin\\theta}$', '$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$', '$\\sec\\theta = \\dfrac{1}{\\tan\\theta}$', '$\\sec\\theta = \\cos^{-1}\\theta$'], answer: 1, explain: 'Secant is the reciprocal of cosine, defined where $\\cos\\theta \\ne 0$.' },
    { lab: 'identities', diff: 'beginner', type: 'mcq', q: 'Which quotient identity is correct?', options: ['$\\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$', '$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$', '$\\cot\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$', '$\\tan\\theta = \\sin\\theta\\cos\\theta$'], answer: 1, explain: 'Tangent is the slope $\\tfrac{y}{x}$ of the radius to $(\\cos\\theta, \\sin\\theta)$.' },
    { lab: 'identities', diff: 'beginner', type: 'fill', q: 'Complete the identity: $1 + \\tan^2\\theta = $ ____$^2\\theta$ (type the function name)', answer: ['sec', 'secant'], explain: 'Divide $\\sin^2\\theta + \\cos^2\\theta = 1$ by $\\cos^2\\theta$: $\\tan^2\\theta + 1 = \\sec^2\\theta$.' },
    { lab: 'identities', diff: 'intermediate', type: 'num', q: 'Use a sum formula to evaluate $\\sin 75^\\circ$ (4 decimals or exact expression).', answer: (S(6) + S(2)) / 4, explain: '$\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ = \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} + \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\dfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$.' },
    { lab: 'identities', diff: 'intermediate', type: 'mcq', q: 'Which expression equals $\\cos 2\\theta$?', options: ['$2\\cos\\theta$', '$1 - 2\\sin^2\\theta$', '$2\\sin\\theta\\cos\\theta$', '$1 + 2\\sin^2\\theta$'], answer: 1, explain: '$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = (1 - \\sin^2\\theta) - \\sin^2\\theta = 1 - 2\\sin^2\\theta$.' },
    { lab: 'identities', diff: 'intermediate', type: 'num', q: 'If $\\sin\\theta = \\tfrac35$ and $\\cos\\theta = \\tfrac45$, find $\\sin 2\\theta$.', answer: 0.96, explain: '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2\\cdot\\tfrac35\\cdot\\tfrac45 = \\tfrac{24}{25} = 0.96$.' },
    { lab: 'identities', diff: 'intermediate', type: 'tf', q: '$\\tan(\\alpha + \\beta) = \\tan\\alpha + \\tan\\beta$ for all angles.', answer: false, explain: 'Counterexample: $\\alpha = \\beta = 45^\\circ$ gives $\\tan 90^\\circ$ (undefined) on the left but $2$ on the right. The correct formula is $\\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta}$.' },
    { lab: 'identities', diff: 'advanced', type: 'num', q: 'Use a difference formula to evaluate $\\cos 15^\\circ$ (4 decimals or exact expression).', answer: (S(6) + S(2)) / 4, explain: '$\\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ + \\sin 45^\\circ\\sin 30^\\circ = \\dfrac{\\sqrt6 + \\sqrt2}{4} \\approx 0.9659$.' },
    { lab: 'identities', diff: 'advanced', type: 'num', q: 'Use a half-angle formula to evaluate $\\sin 22.5^\\circ$ (4 decimals or exact expression).', answer: S((1 - S(2) / 2) / 2), explain: '$22.5^\\circ$ is in Quadrant I, so take +: $\\sin 22.5^\\circ = \\sqrt{\\dfrac{1 - \\cos 45^\\circ}{2}} = \\dfrac{\\sqrt{2 - \\sqrt2}}{2} \\approx 0.3827$.' },
    { lab: 'identities', diff: 'advanced', type: 'mcq', q: 'Simplify $\\dfrac{1 - \\cos^2\\theta}{\\sin\\theta}$ for $\\sin\\theta \\ne 0$.', options: ['$\\cos\\theta$', '$\\sin\\theta$', '$\\tan\\theta$', '$1$'], answer: 1, explain: '$1 - \\cos^2\\theta = \\sin^2\\theta$, and $\\dfrac{\\sin^2\\theta}{\\sin\\theta} = \\sin\\theta$.' },
    { lab: 'identities', diff: 'advanced', type: 'tf', q: 'If the two sides of an equation agree numerically at 1000 randomly chosen angles, the equation is proven to be an identity.', answer: false, explain: 'Finitely many checks cannot prove a statement about infinitely many angles. A proof uses algebra and known identities. (A single disagreement does disprove it.)' },
    { lab: 'identities', diff: 'intermediate', type: 'num', q: 'Use the Pythagorean identity: if $\\cos\\theta = -\\tfrac{5}{13}$ and $\\theta$ is in Quadrant III, find $\\tan\\theta$.', answer: 12 / 5, explain: '$\\sin\\theta = -\\sqrt{1 - \\tfrac{25}{169}} = -\\tfrac{12}{13}$ (negative in Quadrant III), so $\\tan\\theta = \\dfrac{-12/13}{-5/13} = \\tfrac{12}{5} = 2.4$.' },

    /* ---------- Applications ---------- */
    { lab: 'applications', diff: 'beginner', type: 'num', q: 'Standing 50 m from the base of a building on level ground, the angle of elevation to the top is $35^\\circ$. Ignoring eye height, how tall is the building (m)?', answer: 50 * Math.tan(d2r(35)), unit: 'm', tol: 0.05, explain: '$h = 50\\tan 35^\\circ \\approx 50 \\times 0.7002 \\approx 35.01$ m.' },
    { lab: 'applications', diff: 'beginner', type: 'mcq', q: 'The angle of depression from a cliff top to a boat equals:', options: ['the angle of elevation from the boat to the cliff top', '90° minus the angle of elevation', 'twice the angle of elevation', 'the bearing of the boat'], answer: 0, explain: 'The horizontal at the cliff top and the sea surface are parallel, so the two angles are alternate interior angles and are equal.' },
    { lab: 'applications', diff: 'beginner', type: 'num', q: 'A ramp rises 0.5 m over a horizontal run of 6 m. What angle does it make with the ground (degrees, 2 decimals)?', answer: r2d(Math.atan(0.5 / 6)), unit: '°', tol: 0.05, explain: '$\\theta = \\arctan\\left(\\tfrac{0.5}{6}\\right) \\approx 4.76^\\circ$. This is the 1:12 slope used in many accessibility codes.' },
    { lab: 'applications', diff: 'intermediate', type: 'num', q: 'A 100 N force is applied at $30^\\circ$ above the horizontal. What is its horizontal component (N)?', answer: 100 * Math.cos(d2r(30)), unit: 'N', tol: 0.05, explain: '$F_x = F\\cos 30^\\circ = 100 \\cdot \\tfrac{\\sqrt3}{2} \\approx 86.60$ N.' },
    { lab: 'applications', diff: 'intermediate', type: 'num', q: 'A block of weight 200 N rests on a frictionless $25^\\circ$ incline. What is the component of its weight along the incline (N)?', answer: 200 * Math.sin(d2r(25)), unit: 'N', tol: 0.05, explain: '$W_{\\parallel} = W\\sin 25^\\circ = 200 \\times 0.4226 \\approx 84.52$ N.' },
    { lab: 'applications', diff: 'intermediate', type: 'num', q: 'A mass on a spring moves as $x(t) = 0.2\\cos(6\\pi t)$ (metres, seconds). What is its frequency in hertz?', answer: 3, unit: 'Hz', explain: '$\\omega = 6\\pi$ rad/s and $f = \\dfrac{\\omega}{2\\pi} = 3$ Hz (period $\\tfrac13$ s).' },
    { lab: 'applications', diff: 'intermediate', type: 'num', q: 'A ship sails 10 km on bearing 090° and then 10 km on bearing 000°. How far is it from its start (km)?', answer: 10 * S(2), unit: 'km', explain: 'The legs are perpendicular (east then north), so the distance is $\\sqrt{10^2 + 10^2} = 10\\sqrt2 \\approx 14.14$ km.' },
    { lab: 'applications', diff: 'intermediate', type: 'tf', q: 'A bearing of 225° points south-west.', answer: true, explain: 'Bearings are measured clockwise from north: 180° is south and 270° is west, so 225° is exactly between them, south-west.' },
    { lab: 'applications', diff: 'advanced', type: 'num', q: 'The angle of elevation to the top of a tree is $30^\\circ$. After walking 20 m straight towards it, the angle is $45^\\circ$. How tall is the tree (m)?', answer: (20 * Math.tan(d2r(30))) / (1 - Math.tan(d2r(30))), unit: 'm', tol: 0.05, explain: 'With $d$ the final distance: $h = d\\tan45^\\circ = (d + 20)\\tan 30^\\circ$. So $d = \\dfrac{20\\tan30^\\circ}{1 - \\tan30^\\circ} \\approx 27.32$ m and $h = d \\approx 27.32$ m.' },
    { lab: 'applications', diff: 'advanced', type: 'num', q: 'A wave on a string is $y = 0.3\\sin(2x - 4t)$ (metres, seconds). What is its speed (m/s)?', answer: 2, unit: 'm/s', explain: 'For $y = A\\sin(kx - \\omega t)$ the speed is $v = \\dfrac{\\omega}{k} = \\dfrac{4}{2} = 2$ m/s.' },
    { lab: 'applications', diff: 'advanced', type: 'num', q: 'Surveyors at A and B, 100 m apart, sight a tower C. Angle CAB is $60^\\circ$ and angle CBA is $70^\\circ$. Find AC (m).', answer: (100 * Math.sin(d2r(70))) / Math.sin(d2r(50)), unit: 'm', tol: 0.05, explain: 'Angle $C = 180^\\circ - 60^\\circ - 70^\\circ = 50^\\circ$. Law of sines: $AC = \\dfrac{100\\sin 70^\\circ}{\\sin 50^\\circ} \\approx 122.67$ m.' },
    { lab: 'applications', diff: 'advanced', type: 'mcq', q: 'The pendulum model $\\theta(t) = \\theta_0\\cos\\left(\\sqrt{g/L}\\,t\\right)$ relies mainly on which assumption?', options: ['The string is very long', 'The amplitude is small, so $\\sin\\theta \\approx \\theta$', 'The mass is very large', 'Gravity is zero'], answer: 1, explain: 'The exact equation is $\\theta\'\' = -\\tfrac{g}{L}\\sin\\theta$. Replacing $\\sin\\theta$ by $\\theta$ (valid for small angles in radians) gives simple harmonic motion.' },
    { lab: 'applications', diff: 'beginner', type: 'fill', q: 'A kite string is 60 m long and makes a $40^\\circ$ angle with the ground. The kite is ____ m high (2 decimals; assume the string is straight).', answer: 60 * Math.sin(d2r(40)), tol: 0.05, explain: 'The string is the hypotenuse: $h = 60\\sin 40^\\circ \\approx 38.57$ m.' }
  ];
  Q.forEach((q, i) => { q.id = 'b' + i; });
  TL.QUESTIONS = Q;

  /* ---------------- Random generators ---------------- */
  const COMMON = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  const ex = (t) => TL.exactTrig(t);
  const GEN = {
    'unit-circle': () => {
      const t = TL.pick(COMMON.filter((d) => d % 90 !== 0));
      const fn = TL.pick(['sin', 'cos']);
      const e = ex(t)[fn];
      const v = fn === 'sin' ? Math.sin(d2r(t)) : Math.cos(d2r(t));
      const rt = TL.piTex(d2r(t));
      return { lab: 'unit-circle', diff: t > 90 ? 'intermediate' : 'beginner', type: 'num', generated: true,
        q: `Evaluate $\\${fn}\\left(${rt}\\right)$ exactly or to 4 decimals.`, answer: v,
        explain: `$${rt}$ rad $= ${t}^\\circ$. Its reference angle is $${t <= 90 ? t : t <= 180 ? 180 - t : t <= 270 ? t - 180 : 360 - t}^\\circ$, and the sign follows the quadrant, so $\\${fn}(${t}^\\circ) = ${e} \\approx ${TL.fmtTex(v)}$.` };
    },
    'right-triangle': () => {
      const th = TL.rint(20, 70), h = TL.rint(5, 30);
      const want = TL.pick(['opposite', 'adjacent']);
      const v = want === 'opposite' ? h * Math.sin(d2r(th)) : h * Math.cos(d2r(th));
      const fn = want === 'opposite' ? 'sin' : 'cos';
      return { lab: 'right-triangle', diff: 'intermediate', type: 'num', generated: true, tol: 0.02,
        q: `A right triangle has hypotenuse ${h} and acute angle $\\theta = ${th}^\\circ$. Find the side ${want} $\\theta$ (2 decimals).`, answer: v,
        explain: `${want === 'opposite' ? 'SOH' : 'CAH'}: $\\text{${want === 'opposite' ? 'opp' : 'adj'}} = ${h}\\${fn} ${th}^\\circ \\approx ${TL.fmtTex(v, 2)}$.` };
    },
    graphs: () => {
      const A = TL.pick([2, 3, 4, 5, -2, -3]), B = TL.pick([2, 3, 4, 0.5]), D = TL.rint(-3, 3);
      const kind = TL.pick(['period', 'max', 'min']);
      const fn = TL.pick(['sin', 'cos']);
      const eq = `y = ${A}\\${fn}(${B === 0.5 ? '\\tfrac{1}{2}' : B}x) ${D >= 0 ? '+' : '-'} ${Math.abs(D)}`;
      let ans, ex2;
      if (kind === 'period') { ans = (2 * Math.PI) / B; ex2 = `Period $= \\dfrac{2\\pi}{|B|} = \\dfrac{2\\pi}{${B}} \\approx ${TL.fmtTex(ans)}$.`; }
      else if (kind === 'max') { ans = Math.abs(A) + D; ex2 = `Maximum $= D + |A| = ${D} + ${Math.abs(A)} = ${ans}$.`; }
      else { ans = D - Math.abs(A); ex2 = `Minimum $= D - |A| = ${D} - ${Math.abs(A)} = ${ans}$.`; }
      return { lab: 'graphs', diff: 'intermediate', type: 'num', generated: true, q: `For $${eq}$, find the ${kind === 'period' ? 'period' : kind === 'max' ? 'maximum value' : 'minimum value'}.`, answer: ans, explain: ex2 };
    },
    inverse: () => {
      const items = [
        ['\\arcsin', '\\tfrac{1}{2}', 30], ['\\arcsin', '-\\tfrac{\\sqrt{2}}{2}', -45], ['\\arcsin', '\\tfrac{\\sqrt{3}}{2}', 60], ['\\arcsin', '-1', -90],
        ['\\arccos', '\\tfrac{\\sqrt{3}}{2}', 30], ['\\arccos', '-\\tfrac{\\sqrt{2}}{2}', 135], ['\\arccos', '0', 90], ['\\arccos', '-1', 180],
        ['\\arctan', '\\sqrt{3}', 60], ['\\arctan', '-\\tfrac{\\sqrt{3}}{3}', -30], ['\\arctan', '1', 45], ['\\arctan', '0', 0]
      ];
      const [f, x, a] = TL.pick(items);
      const rng = { '\\arcsin': '[-90^\\circ, 90^\\circ]', '\\arccos': '[0^\\circ, 180^\\circ]', '\\arctan': '(-90^\\circ, 90^\\circ)' }[f];
      return { lab: 'inverse', diff: a < 0 || a > 90 ? 'intermediate' : 'beginner', type: 'num', generated: true, unit: '°',
        q: `Evaluate $${f}\\left(${x}\\right)$ in degrees.`, answer: a,
        explain: `The principal range of $${f}$ is $${rng}$. The only angle there with the required value is $${a}^\\circ$.` };
    },
    identities: () => {
      const pairs = [[45, 30], [60, 45], [45, 60], [60, 30], [30, 45]];
      const [al, be] = TL.pick(pairs);
      const op = TL.pick(['+', '-']);
      const fn = TL.pick(['sin', 'cos']);
      const ang = op === '+' ? al + be : al - be;
      const v = fn === 'sin' ? Math.sin(d2r(ang)) : Math.cos(d2r(ang));
      const form = fn === 'sin' ? `\\sin${al}^\\circ\\cos${be}^\\circ ${op} \\cos${al}^\\circ\\sin${be}^\\circ` : `\\cos${al}^\\circ\\cos${be}^\\circ ${op === '+' ? '-' : '+'} \\sin${al}^\\circ\\sin${be}^\\circ`;
      return { lab: 'identities', diff: 'intermediate', type: 'num', generated: true,
        q: `Use a ${op === '+' ? 'sum' : 'difference'} identity to evaluate $\\${fn}(${al}^\\circ ${op} ${be}^\\circ)$ (4 decimals or exact).`, answer: v,
        explain: `$\\${fn}(${al}^\\circ ${op} ${be}^\\circ) = ${form} \\approx ${TL.fmtTex(v)}$ (that is $\\${fn} ${ang}^\\circ$).` };
    },
    applications: () => {
      const d = TL.rint(15, 120), a = TL.rint(15, 65), eye = TL.pick([0, 1.5, 1.6, 1.7]);
      const h = d * Math.tan(d2r(a)) + eye;
      return { lab: 'applications', diff: eye ? 'intermediate' : 'beginner', type: 'num', generated: true, unit: 'm', tol: 0.05,
        q: `From ${d} m away on level ground, the angle of elevation to the top of a mast is $${a}^\\circ$${eye ? `, measured at eye height ${eye} m` : ''}. How tall is the mast (m, 2 decimals)?`, answer: h,
        explain: `$h = ${d}\\tan ${a}^\\circ${eye ? ` + ${eye}` : ''} \\approx ${TL.fmtTex(h, 2)}$ m.` };
    }
  };
  TL.generate = (labId) => GEN[labId]();

  /* ---------------- Answer checking ---------------- */
  TL.checkAnswer = function (q, given) {
    if (q.type === 'mcq') return given === q.answer;
    if (q.type === 'tf') return given === q.answer;
    if (Array.isArray(q.answer)) {
      const g = String(given).trim().toLowerCase().replace(/\s+/g, '');
      return q.answer.some((a) => a === g);
    }
    const v = TL.parse(given);
    if (!isFinite(v)) return null; // could not read the answer
    const tol = q.tol !== undefined ? q.tol : Math.max(0.011, Math.abs(q.answer) * 0.002);
    return Math.abs(v - q.answer) <= tol;
  };
  TL.answerText = function (q) {
    if (q.type === 'mcq') return q.options[q.answer];
    if (q.type === 'tf') return q.answer ? 'True' : 'False';
    if (Array.isArray(q.answer)) return q.answer[0];
    return TL.fmt(q.answer, 4) + (q.unit ? (q.unit === '°' ? '°' : ' ' + q.unit) : '');
  };

  // Build a quiz: topic is a lab id or 'mixed'; difficulty 'any' or a level.
  TL.buildQuiz = function ({ topic = 'mixed', difficulty = 'any', count = 10, generated = 2 }) {
    let pool = TL.QUESTIONS.filter((q) => (topic === 'mixed' || q.lab === topic) && (difficulty === 'any' || q.diff === difficulty));
    pool = TL.shuffle(pool);
    const nGen = Math.min(generated, count);
    const chosen = pool.slice(0, count - nGen);
    const labs = topic === 'mixed' ? TL.LAB_ORDER : [topic];
    while (chosen.length < count) {
      // Randomly generated questions top up the quiz when the filtered bank runs short.
      chosen.push(TL.generate(TL.pick(labs)));
    }
    return TL.shuffle(chosen);
  };
})();
