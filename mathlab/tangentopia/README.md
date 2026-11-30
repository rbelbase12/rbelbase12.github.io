# Tangentopia: a Calculus I game

Created by **Rajib Belbase**.

An original browser game for Calculus I students. Each stop opens with a short lesson (definition, key rules, worked examples, common mistakes, and the matching sections of *Calculus*, 9th edition, by James Stewart, Daniel Clegg and Saleem Watson (not the Early Transcendentals version)), then the game begins. Players ride a curve through seven stops, answering generated questions with instant feedback and a short explanation after every answer.

| Stop | Name | Topics |
|---|---|---|
| 1 | Approach Ridge | Limits: substitution, factor and cancel, limits at infinity, sin(kx)/x, reading a limit from a graph with a hole |
| 2 | Power Plant | Power rule, negative and fractional exponents, evaluating f'(a) |
| 3 | Twin Bridges | Product rule, quotient rule |
| 4 | Chain Falls | Chain rule with powers, trig, exponentials, roots, ln |
| 5 | Tangent Trail | Slope dial (rotate a line to the tangent), tangent line equations, sign of f' from a graph, horizontal tangents, velocity |
| 6 | Area Basin | Antiderivatives (+C), trig and exponential integrals, ln abs(x), definite integrals as shaded area, the Fundamental Theorem |
| 7 | Summit Exam | 12 mixed questions from every topic |

## Game rules

1. **Learn first.** Every stop opens with a short lesson: definitions, key rules, worked examples and common mistakes, with Stewart section references.
2. Each stop has 8 questions. The Summit Exam has 12.
3. 3 hearts per stop. A wrong answer, or running out of time, costs one heart.
4. A correct answer scores 100 points, plus a streak bonus of +25 per answer in a row (up to +100).
5. Speed bonus: +50 for a correct answer within 15 seconds, +25 within 30 seconds. No penalty for taking longer.
6. Hints halve that question's points and remove its speed bonus, but never cost a heart.
7. Clear a stop with 60% correct and at least one heart left. 70% earns two stars; a perfect run earns three.
8. Timed mode (optional, set on the Rules screen): 60 seconds per question, 90 for graph questions. The Summit Exam is always timed.
9. Clearing a stop unlocks the next. Replay any stop to raise your best score and stars.
10. Clear all 7 stops to earn the Tangentopia badge: Bronze, Silver (14+ stars) or Gold (all 21 stars).

## Badge, achievements and extras

- **Badge:** a medal with the student's name, stars, points, date, a check code and "Created by Rajib Belbase". Students can download it as a PNG from the Badges screen. It upgrades automatically from Bronze to Silver to Gold.
- **Check code:** in the teacher panel (see below), teachers type the name, stars, points and code from a student's badge to confirm the numbers were not edited. This stops casual editing, not a determined student: progress lives in each student's browser, so tamper-proof badges would need a backend (for example a Google Form).
- **10 achievements:** First Steps, Perfect Stop, No Hints Needed, On a Roll, Comeback, Quick Thinker, Tangent Ace, Beat the Clock, Summit Reached, Star Collector.
- Confetti and sound effects on wins, with an off switch on the Rules screen (confetti also respects the device's reduced-motion setting).

Progress is saved in the student's browser (localStorage). The first visit shows the Rules screen, where students enter the name for their badge.

## Add it to the MathLab page (rbelbase12.github.io)

Your site is the Jekyll/AcademicPages repository `rbelbase12/rbelbase12.github.io`, and the existing lab lives at `/mathlab/fourier-series/`. Put Tangentopia next to it:

1. On GitHub, open the repository and find the folder that holds `fourier-series` (it serves https://rbelbase12.github.io/mathlab/fourier-series/, so it is most likely `mathlab/fourier-series/`).
2. Inside that same `mathlab` folder, click **Add file > Upload files** and drag in the whole unzipped `tangentopia` folder from `tangentopia.zip`. Commit.
3. Open the file that builds the MathLab page (search the repository for "Fourier Series Lab"; it is probably `_pages/mathlab.md` or `mathlab/index.md`) and add this under the Fourier Series block, matching its style:

```markdown
### [Tangentopia: Calculus I Game](https://rbelbase12.github.io/mathlab/tangentopia/)

<img src="/mathlab/tangentopia/logo/tangentopia-logo-512.png" alt="Tangentopia logo" width="96" align="left" style="margin-right:16px">

A Calculus I learning game. Read a short lesson, then ride a curve through seven stops: limits, the power rule, product and quotient rules, the chain rule, tangent lines and integrals, ending with the Summit Exam. Hints, achievements and a Bronze, Silver or Gold badge for clearing every stop. Lessons follow Stewart, *Calculus*, 9th edition.

[Play Tangentopia →](https://rbelbase12.github.io/mathlab/tangentopia/)
```

4. Commit. After a minute or two the game is live at https://rbelbase12.github.io/mathlab/tangentopia/ and the teacher panel at https://rbelbase12.github.io/mathlab/tangentopia/#teacher

All paths in the game are relative, so it works from any folder.

## Teacher panel (hidden from students)

Students never see teacher tools. To open them, add `#teacher` to the end of the game's address, for example `https://<your-username>.github.io/tangentopia/#teacher`, and enter the PIN. The starting PIN is `tangent2026`; change it right away:

1. Open the game with `#teacher`, sign in with `tangent2026`.
2. Under **Make a new PIN**, type your new PIN and press **Make line**.
3. Copy the line it shows into `config.js`, replacing the `teacherPinHash` line, and upload `config.js` to GitHub again.

The PIN is stored only in scrambled form (a SHA-256 hash), so reading the code does not reveal it. A very determined student could still change the game's files on their own computer, so treat the panel as a convenience, not a lock.

The panel can unlock every stop or reset progress on the current device, check a badge code, and show the play count.

## How many people played (anonymous)

The game can count players without collecting any student information (no names, no scores, no cookies) using the free service GoatCounter:

1. Create a free account at https://www.goatcounter.com and choose a code, for example `tangentopia`.
2. In `config.js`, set `goatcounter: 'tangentopia'` (your code) and upload it.
3. Optional: in GoatCounter's site settings, turn on **Allow adding visitor counts on your website**. The game then shows "N people have played Tangentopia so far" on the map and Rules screen.

Your GoatCounter dashboard then shows page visits plus three counts the game sends: `/players` (each new browser that starts a stop, counted once), `/plays` (every stop started) and `/badges` (every badge earned). Counts can lag by a few hours.

## Files

- `logo.svg` and `logo/`: the Tangentopia logo (SVG, plus 512 and 1024 px PNGs)
- `config.js`: your two settings (GoatCounter code and teacher PIN)
- `index.html`: the page
- `style.css`: the look (graph paper in light mode, chalkboard in dark mode)
- `lessons.js`: the lesson shown before each stop (edit text and Stewart section numbers here)
- `questions.js`: the question generators and hints (about 30 types, numbers randomised every round)
- `game.js`: the map, play loop, scoring and results

No build step and no server code. Math is rendered with KaTeX from the cdnjs CDN.

## Deploy to GitHub Pages

1. Create a repository on GitHub (for example `tangentopia`), public.
2. Upload the six files to the root of the repository: on the repo page choose **Add file > Upload files**, drag in `index.html`, `style.css`, `game.js`, `questions.js`, `lessons.js`, `config.js` (and this README if you like), then **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and click **Save**.
4. Wait a minute or two. The game will be live at `https://<your-username>.github.io/tangentopia/`.

To put it inside an existing GitHub Pages site instead, copy the six files into a subfolder (for example `games/calculus1/`) and it will be served at `https://<your-username>.github.io/games/calculus1/`. All paths are relative, so it works from any folder.

## Test locally

Open `index.html` directly in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Adding questions

Each generator in `questions.js` returns a question object. Add a function to one of the topic groups (`limits`, `power`, `prodquo`, `chain`, `tangent`, `integral`) and it is automatically included in that stop and in the Summit Exam. Use `$...$` for math in prompts and explanations, and pass the correct answer plus common-mistake distractors to `mc({...})`.
