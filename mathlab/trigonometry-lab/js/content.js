/* Laboratory catalogue (metadata, illustrations) and the formula reference data. */
(function () {
  'use strict';
  const TL = window.TL;

  const ART = {
    'unit-circle': `<svg viewBox="0 0 240 128" aria-hidden="true">
      <line x1="60" y1="64" x2="180" y2="64" stroke="var(--axis)" stroke-width="1.2"/><line x1="120" y1="8" x2="120" y2="120" stroke="var(--axis)" stroke-width="1.2"/>
      <circle cx="120" cy="64" r="50" fill="none" stroke="var(--ink-2)" stroke-width="1.6" opacity=".6"/>
      <path d="M120 64 L140 64 A20 20 0 0 0 135.3 51.1 Z" fill="var(--blue)" opacity=".18"/>
      <line x1="120" y1="64" x2="158.3" y2="31.9" stroke="var(--blue)" stroke-width="3" stroke-linecap="round"/>
      <line x1="158.3" y1="31.9" x2="158.3" y2="64" stroke="var(--c-sin)" stroke-width="2.4" stroke-dasharray="4 3"/>
      <line x1="120" y1="64" x2="158.3" y2="64" stroke="var(--c-cos)" stroke-width="3.4"/>
      <circle cx="158.3" cy="31.9" r="4.5" fill="var(--blue)"/>
      <text x="164" y="28" font-size="11" fill="var(--ink-2)" font-family="JetBrains Mono">(cos θ, sin θ)</text></svg>`,
    'right-triangle': `<svg viewBox="0 0 240 128" aria-hidden="true">
      <path d="M60 106 H180 V24 Z" fill="var(--blue)" fill-opacity=".1" stroke="var(--ink-2)" stroke-width="2"/>
      <path d="M168 106 V94 H180" fill="none" stroke="var(--ink-2)" stroke-width="1.4"/>
      <path d="M86 106 A26 26 0 0 0 81.5 91.4" fill="none" stroke="var(--blue)" stroke-width="2"/>
      <text x="90" y="100" font-size="12" fill="var(--blue)" font-style="italic">θ</text>
      <text x="108" y="121" font-size="11" fill="var(--c-cos)" font-weight="600">adjacent</text>
      <text x="186" y="70" font-size="11" fill="var(--c-sin)" font-weight="600">opp</text>
      <text x="88" y="56" font-size="11" fill="var(--ink)" font-weight="600" transform="rotate(-34 110 60)">hypotenuse</text></svg>`,
    graphs: `<svg viewBox="0 0 240 128" aria-hidden="true">
      <line x1="10" y1="64" x2="230" y2="64" stroke="var(--axis)" stroke-width="1.2"/>
      <path d="M10 64 C 27 12, 45 12, 62 64 S 97 116, 114 64 S 149 12, 166 64 S 201 116, 218 64" fill="none" stroke="var(--c-sin)" stroke-width="2.6"/>
      <path d="M10 22 C 25 22, 30 64, 36 64 S 48 106, 62 106 S 82 64, 88 64 S 100 22, 114 22 S 134 64, 140 64 S 152 106, 166 106 S 186 64, 192 64 S 204 22, 218 22" fill="none" stroke="var(--c-cos)" stroke-width="2.2" opacity=".8"/></svg>`,
    inverse: `<svg viewBox="0 0 240 128" aria-hidden="true">
      <line x1="20" y1="64" x2="220" y2="64" stroke="var(--axis)" stroke-width="1.2"/><line x1="120" y1="6" x2="120" y2="122" stroke="var(--axis)" stroke-width="1.2"/>
      <line x1="62" y1="122" x2="178" y2="6" stroke="var(--muted)" stroke-dasharray="3 4"/>
      <path d="M90 108 C 92 82, 104 72, 120 64 S 148 46, 150 20" fill="none" stroke="var(--c-4)" stroke-width="2.6"/>
      <path d="M76 94 C 100 94, 104 64, 120 64 S 140 34, 164 34" fill="none" stroke="var(--c-sin)" stroke-width="2" opacity=".75"/>
      <text x="154" y="22" font-size="11" fill="var(--c-4)" font-weight="600">arcsin x</text><text x="166" y="40" font-size="11" fill="var(--c-sin)">sin x</text></svg>`,
    identities: `<svg viewBox="0 0 240 128" aria-hidden="true">
      <rect x="22" y="22" width="84" height="84" fill="var(--c-sin)" opacity=".18"/><rect x="106" y="58" width="48" height="48" fill="var(--c-cos)" opacity=".2"/>
      <text x="44" y="70" font-size="14" fill="var(--c-sin)" font-family="Source Serif 4" font-weight="700">sin²θ</text>
      <text x="111" y="88" font-size="12" fill="var(--c-cos)" font-family="Source Serif 4" font-weight="700">cos²θ</text>
      <text x="164" y="88" font-size="22" fill="var(--ink)" font-family="Source Serif 4" font-weight="700">= 1</text></svg>`,
    applications: `<svg viewBox="0 0 240 128" aria-hidden="true">
      <rect x="160" y="22" width="38" height="88" fill="var(--blue)" opacity=".2" stroke="var(--blue)"/>
      <g fill="var(--blue)" opacity=".45"><rect x="167" y="30" width="8" height="8"/><rect x="183" y="30" width="8" height="8"/><rect x="167" y="48" width="8" height="8"/><rect x="183" y="48" width="8" height="8"/><rect x="167" y="66" width="8" height="8"/><rect x="183" y="66" width="8" height="8"/></g>
      <line x1="20" y1="110" x2="226" y2="110" stroke="var(--ink-2)" stroke-width="1.6"/>
      <circle cx="40" cy="96" r="5" fill="var(--ink-2)"/><line x1="40" y1="101" x2="40" y2="110" stroke="var(--ink-2)" stroke-width="2"/>
      <line x1="40" y1="96" x2="160" y2="22" stroke="var(--c-sin)" stroke-width="1.8" stroke-dasharray="5 4"/>
      <path d="M70 96 A30 30 0 0 0 65.6 80.3" fill="none" stroke="var(--c-tan)" stroke-width="2"/>
      <text x="74" y="92" font-size="11" fill="var(--c-tan)" font-style="italic">α</text><text x="88" y="124" font-size="11" fill="var(--muted)">distance d</text></svg>`
  };

  const META = [
    { id: 'unit-circle', num: 1, icon: 'circle', title: 'Unit Circle Explorer', short: 'Unit circle',
      desc: 'Rotate a radius around the unit circle and watch its coordinates become cosine and sine. Degrees, radians, quadrants and reference angles.',
      difficulty: 'beginner',
      objectives: ['Understand the unit circle and its equation', 'Convert between radians and degrees', 'Read sine and cosine as coordinates', 'Identify quadrants and sign patterns', 'Find reference angles', 'Recall exact values for common angles'] },
    { id: 'right-triangle', num: 2, icon: 'triangle', title: 'Right Triangle Laboratory', short: 'Right triangles',
      desc: 'Build a right triangle from an angle and a side, or from two sides, and solve it completely with SOH-CAH-TOA and the Pythagorean theorem.',
      difficulty: 'beginner',
      objectives: ['Use SOH-CAH-TOA', 'Name opposite, adjacent and hypotenuse', 'Calculate missing sides', 'Calculate missing angles', 'Apply the Pythagorean theorem'] },
    { id: 'graphs', num: 3, icon: 'wave', title: 'Trigonometric Functions and Graphs', short: 'Functions & graphs',
      desc: 'Graph y = A sin(Bx + C) + D and its cosine and tangent relatives. See amplitude, period, phase shift and asymptotes respond live.',
      difficulty: 'intermediate',
      objectives: ['Graph sine, cosine and tangent', 'Interpret amplitude, period, phase and vertical shift', 'Locate key points, maxima and minima', 'Handle tangent asymptotes correctly', 'Compare transformed and parent functions'] },
    { id: 'inverse', num: 4, icon: 'inverse', title: 'Inverse Trigonometric Functions', short: 'Inverse functions',
      desc: 'Reverse sine, cosine and tangent. Restrict domains, read principal values and see each inverse as a reflection in y = x.',
      difficulty: 'intermediate',
      objectives: ['Explain what arcsin, arccos and arctan return', 'State domain restrictions and principal ranges', 'Relate a function and its inverse graphically', 'Evaluate inverses exactly and numerically', 'Distinguish sin⁻¹x from (sin x)⁻¹ = csc x'] },
    { id: 'identities', num: 5, icon: 'sigma', title: 'Trigonometric Identities', short: 'Identities',
      desc: 'Pythagorean, reciprocal, quotient, sum and difference, double-angle and half-angle identities, each with derivation, example and a numerical verifier.',
      difficulty: 'advanced',
      objectives: ['State the fundamental identities', 'Derive identities from the unit circle', 'Apply sum, difference, double- and half-angle formulas', 'Respect domain restrictions', 'Know why numerical checks do not prove an identity'] },
    { id: 'applications', num: 6, icon: 'globe', title: 'Real-World Applications', short: 'Applications',
      desc: 'Heights and distances, ramps and force components, waves and oscillations, bearings and triangulation, solved step by step with units.',
      difficulty: 'intermediate',
      objectives: ['Model heights and distances with angles of elevation', 'Resolve forces and design ramps', 'Describe periodic motion with sinusoids', 'Use bearings and triangulation', 'State modelling assumptions'] }
  ];
  TL.LAB_ORDER = META.map((m) => m.id);
  META.forEach((m) => { TL.labs[m.id] = Object.assign({ art: ART[m.id], experiments: [] }, m); });
  TL.DIFF_LABEL = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

  /* ---------------- Formula reference ---------------- */
  TL.FORMULA_CATS = ['Basic ratios', 'Unit circle', 'Pythagorean', 'Reciprocal', 'Quotient', 'Sum & difference', 'Double-angle', 'Half-angle', 'Inverse functions', 'Law of sines', 'Law of cosines'];
  TL.FORMULAS = [
    ['Basic ratios', 'Sine ratio', '\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}', 'SOH: in a right triangle, the side opposite θ divided by the hypotenuse.'],
    ['Basic ratios', 'Cosine ratio', '\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}', 'CAH: the side next to θ (not the hypotenuse) divided by the hypotenuse.'],
    ['Basic ratios', 'Tangent ratio', '\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}', 'TOA: rise over run of the hypotenuse; the slope of the terminal side.'],
    ['Basic ratios', 'Pythagorean theorem', 'a^2 + b^2 = c^2', 'For legs a, b and hypotenuse c of a right triangle.'],
    ['Unit circle', 'Coordinates on the unit circle', '(x, y) = (\\cos\\theta, \\sin\\theta)', 'The terminal point of angle θ on the circle x² + y² = 1.'],
    ['Unit circle', 'Degrees to radians', '\\theta_{\\text{rad}} = \\theta_{\\text{deg}}\\cdot\\dfrac{\\pi}{180}', 'A full turn is 360° = 2π radians.'],
    ['Unit circle', 'Arc length', 's = r\\theta', 'Arc length on a circle of radius r for a central angle θ in radians.'],
    ['Unit circle', 'Coterminal angles', '\\theta \\sim \\theta + 360^\\circ k \\;(k\\in\\mathbb{Z})', 'Angles that share a terminal side have identical trigonometric values.'],
    ['Unit circle', 'Periodicity', '\\sin(\\theta+2\\pi)=\\sin\\theta,\\quad \\tan(\\theta+\\pi)=\\tan\\theta', 'Sine and cosine have period 2π; tangent has period π.'],
    ['Unit circle', 'Even and odd', '\\cos(-\\theta)=\\cos\\theta,\\quad \\sin(-\\theta)=-\\sin\\theta', 'Cosine is even; sine and tangent are odd.'],
    ['Pythagorean', 'Fundamental Pythagorean identity', '\\sin^2\\theta + \\cos^2\\theta = 1', 'The unit circle equation x² + y² = 1 written in θ.'],
    ['Pythagorean', 'Tangent–secant form', '1 + \\tan^2\\theta = \\sec^2\\theta', 'Divide the fundamental identity by cos²θ (cos θ ≠ 0).'],
    ['Pythagorean', 'Cotangent–cosecant form', '1 + \\cot^2\\theta = \\csc^2\\theta', 'Divide the fundamental identity by sin²θ (sin θ ≠ 0).'],
    ['Reciprocal', 'Cosecant', '\\csc\\theta = \\dfrac{1}{\\sin\\theta}', 'Defined where sin θ ≠ 0.'],
    ['Reciprocal', 'Secant', '\\sec\\theta = \\dfrac{1}{\\cos\\theta}', 'Defined where cos θ ≠ 0.'],
    ['Reciprocal', 'Cotangent', '\\cot\\theta = \\dfrac{1}{\\tan\\theta}', 'Defined where tan θ is defined and non-zero; in general cot θ = cos θ / sin θ.'],
    ['Quotient', 'Tangent quotient', '\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}', 'Slope of the radius to (cos θ, sin θ).'],
    ['Quotient', 'Cotangent quotient', '\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}', 'Reciprocal of the tangent quotient.'],
    ['Sum & difference', 'Sine of a sum/difference', '\\sin(\\alpha \\pm \\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta', 'Signs match on both sides.'],
    ['Sum & difference', 'Cosine of a sum/difference', '\\cos(\\alpha \\pm \\beta) = \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta', 'Note the opposite sign on the right.'],
    ['Sum & difference', 'Tangent of a sum/difference', '\\tan(\\alpha \\pm \\beta) = \\dfrac{\\tan\\alpha \\pm \\tan\\beta}{1 \\mp \\tan\\alpha\\tan\\beta}', 'Valid where every tangent is defined and the denominator is not zero.'],
    ['Double-angle', 'Sine double angle', '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta', 'Set α = β = θ in the sine sum formula.'],
    ['Double-angle', 'Cosine double angle', '\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta', 'Three equivalent forms via the Pythagorean identity.'],
    ['Double-angle', 'Tangent double angle', '\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}', 'Undefined when tan²θ = 1 or tan θ is undefined.'],
    ['Double-angle', 'Power reduction', '\\sin^2\\theta = \\dfrac{1-\\cos 2\\theta}{2},\\quad \\cos^2\\theta = \\dfrac{1+\\cos 2\\theta}{2}', 'Solve the cosine double-angle forms for the squares; used in integration.'],
    ['Half-angle', 'Sine half angle', '\\sin\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1-\\cos\\theta}{2}}', 'The sign is chosen by the quadrant of θ/2.'],
    ['Half-angle', 'Cosine half angle', '\\cos\\dfrac{\\theta}{2} = \\pm\\sqrt{\\dfrac{1+\\cos\\theta}{2}}', 'The sign is chosen by the quadrant of θ/2.'],
    ['Half-angle', 'Tangent half angle', '\\tan\\dfrac{\\theta}{2} = \\dfrac{1-\\cos\\theta}{\\sin\\theta} = \\dfrac{\\sin\\theta}{1+\\cos\\theta}', 'No ± needed: the sign is automatically correct.'],
    ['Inverse functions', 'Arcsine', 'y = \\arcsin x \\iff \\sin y = x,\\; -\\tfrac{\\pi}{2} \\le y \\le \\tfrac{\\pi}{2}', 'Domain [−1, 1]; range [−π/2, π/2].'],
    ['Inverse functions', 'Arccosine', 'y = \\arccos x \\iff \\cos y = x,\\; 0 \\le y \\le \\pi', 'Domain [−1, 1]; range [0, π].'],
    ['Inverse functions', 'Arctangent', 'y = \\arctan x \\iff \\tan y = x,\\; -\\tfrac{\\pi}{2} < y < \\tfrac{\\pi}{2}', 'Domain all real numbers; range (−π/2, π/2).'],
    ['Inverse functions', 'Complementary relation', '\\arcsin x + \\arccos x = \\dfrac{\\pi}{2}', 'For every x in [−1, 1].'],
    ['Inverse functions', 'Cancellation', '\\sin(\\arcsin x) = x \\;\\; (-1\\le x\\le 1),\\quad \\arcsin(\\sin x) = x \\;\\; (|x|\\le \\tfrac{\\pi}{2})', 'The second only holds on the principal range.'],
    ['Inverse functions', 'Notation warning', '\\sin^{-1}x = \\arcsin x \\neq \\dfrac{1}{\\sin x} = \\csc x', 'The −1 denotes an inverse function, not a reciprocal.'],
    ['Law of sines', 'Law of sines', '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R', 'For any triangle; R is the circumradius. Use with AAS, ASA, or SSA (ambiguous case).'],
    ['Law of sines', 'Area of a triangle', '\\text{Area} = \\tfrac{1}{2}ab\\sin C', 'Two sides and the included angle.'],
    ['Law of cosines', 'Law of cosines', 'c^2 = a^2 + b^2 - 2ab\\cos C', 'Generalises Pythagoras; use with SAS or SSS.'],
    ['Law of cosines', 'Angle form', '\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}', 'Find an angle when all three sides are known.']
  ].map(([cat, name, tex, note]) => ({ cat, name, tex, note }));
})();
