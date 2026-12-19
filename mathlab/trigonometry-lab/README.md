# Interactive Trigonometry Laboratory

A university-style virtual mathematics laboratory for trigonometry, built as a static web app (HTML, CSS and vanilla JavaScript, no build step, no backend). Created by Rajib Belbase.

Live: <https://rbelbase12.github.io/mathlab/trigonometry-lab/>

## What is inside

| Section | What students do |
| --- | --- |
| **Dashboard** | Welcome, six laboratory cards (illustration, objectives, difficulty, progress), learning statistics and recent activity. |
| **1. Unit Circle Explorer** | Drag or type an angle (degrees or radians, any size), see coordinates, sin/cos/tan (exact and decimal), quadrant highlighting, reference angle, tangent segment, animated radius and an exact-value table for the 17 common angles. |
| **2. Right Triangle Laboratory** | Solve a right triangle from an angle and a side or from two sides, with validation, a live diagram, SOH-CAH-TOA highlighting, step-by-step solutions and a Pythagorean calculator. |
| **3. Functions and Graphs** | Graph `A sin(Bx + C) + D`, `A cos(…)` and `A tan(…)` with sliders, zoom/pan, degree/radian axes, comparison with parent functions, key points, amplitude, period, phase shift, domain and range. Tangent is split at every asymptote, so no false vertical lines are drawn. |
| **4. Inverse Functions** | arcsin, arccos, arctan graphs with the restricted originals and the line y = x, a calculator with domain checks and worked steps, composition explorer, inverse-vs-reciprocal comparison and practice problems. |
| **5. Identities** | 21 identities (Pythagorean, reciprocal, quotient, sum/difference, double- and half-angle), each with meaning, example, derivation and a practice exercise, plus a numerical verifier that graphs both sides and reports domain restrictions. It states clearly that numerical agreement is not a proof. |
| **6. Real-World Applications** | 12 scenarios (heights and distances, ramps, inclined planes, force components, roof rafters, springs, waves, tides, bearings, triangulation) with diagrams, inputs, model, steps, units and assumptions. |
| **Assessment Center** | Topic or mixed quizzes, three difficulty levels, multiple choice, numerical, true/false and fill-in-the-blank, random problem generators, instant feedback with explanations, summaries and retry. 76 curated questions (12 to 13 per laboratory). |
| **Formula Reference** | 38 formulas in 11 categories with search, category filter and copy-as-LaTeX. |
| **My Progress** | Lab completion, experiments, quiz history, accuracy, achievements, and a reset with confirmation. |

Every laboratory has four parts: **Theory → Exploration → Experiment → Assessment**, with learning objectives at the top. A laboratory counts as complete when its theory has been read, every guided experiment is done and its quiz is passed with at least 70%.

Progress is stored only in the browser's Local Storage (key `trigLab.v1`).

## Files

```
index.html            app shell (sidebar, top bar, breadcrumbs)
css/lab.css           design system, light and dark themes, responsive layout
js/core.js            storage/progress, expression parser, exact values, KaTeX helper, icons
js/plot.js            canvas graphing engine (grid, π ticks, zoom, pan, asymptote handling)
js/content.js         laboratory catalogue and formula reference data
js/questions.js       question bank, random generators, answer checking
js/quiz.js            quiz runner and guided-experiment cards
js/lab-*.js           the six laboratories
js/pages.js           dashboard, lab shell, assessment center, formulas, progress
js/app.js             router, navigation, theme
vendor/katex/         KaTeX 0.19.1 (MIT), served locally so maths renders offline
```

Numerical answers accept decimals or expressions such as `sqrt(3)/2`, `5pi/6` or `-√2/2`.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## Deploy on GitHub Pages

This folder lives in the `rbelbase12.github.io` site repository, so it is published automatically at `/mathlab/trigonometry-lab/` whenever the default branch is updated. To host it as its own repository instead (for example `interactive-trigonometry-lab`): copy this folder's contents to the repository root, then enable **Settings → Pages → Deploy from a branch → main / (root)**.

## Credits

Mathematical notation by [KaTeX](https://katex.org) (MIT licence, see `vendor/katex/LICENSE`). Fonts: Inter, Source Serif 4 and JetBrains Mono from Google Fonts (the app falls back to system fonts offline).
