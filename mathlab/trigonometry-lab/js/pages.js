/* Pages: dashboard, laboratory shell (theory / exploration / experiment / assessment),
   assessment center, formula reference, progress dashboard. */
(function () {
  'use strict';
  const TL = window.TL;
  const ic = TL.icon;

  function statCards(s) {
    return `<div class="grid g4" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">
      <div class="card stat"><div class="k">${ic('flask')} Laboratories</div><div class="v">${s.total}</div></div>
      <div class="card stat"><div class="k">${ic('award')} Completed</div><div class="v">${s.completed}<small> / ${s.total}</small></div></div>
      <div class="card stat"><div class="k">${ic('target')} Exercises completed</div><div class="v">${s.exercises}</div></div>
      <div class="card stat"><div class="k">${ic('quiz')} Average quiz score</div><div class="v">${s.avgQuiz === null ? '—' : s.avgQuiz + '<small>%</small>'}</div></div>
      <div class="card stat"><div class="k">${ic('chart')} Learning progress</div><div class="v">${s.progress}<small>%</small></div><div class="bar" style="margin-top:6px"><i style="width:${s.progress}%"></i></div></div>
    </div>`;
  }
  function activityList(n) {
    const a = TL.state.activity.slice(0, n);
    if (!a.length) return `<div class="empty">${ic('clock')}<div>No activity yet. Open a laboratory to get started.</div></div>`;
    return `<ul class="activity">${a.map((x) => `<li><span class="ic">${ic(x.icon)}</span><span>${TL.esc(x.text)}</span><span class="when">${TL.ago(x.at)}</span></li>`).join('')}</ul>`;
  }

  /* ---------------- Dashboard ---------------- */
  TL.pages.dashboard = {
    title: 'Dashboard',
    render(main) {
      const s = TL.stats();
      const next = TL.LAB_ORDER.find((id) => !TL.labProgress(id).complete) || TL.LAB_ORDER[0];
      const started = Object.values(TL.state.labs).some((l) => l.visited);
      main.innerHTML = `<div class="page">
        <section class="hero">
          <div>
            <div class="eyebrow">Interactive Trigonometry Laboratory</div>
            <h1>Welcome to the Trigonometry Lab</h1>
            <p>A virtual mathematics laboratory for investigating trigonometry by experiment. Rotate the unit circle, reshape triangles, transform graphs, invert functions, test identities and model the physical world, then check your understanding with guided experiments and assessments.</p>
            <ul>
              <li>How sine and cosine arise from the unit circle</li>
              <li>How amplitude, period and phase reshape a graph</li>
              <li>Why inverse functions need restricted domains</li>
              <li>Where identities come from, and where they fail</li>
            </ul>
            <div class="btn-row">
              <a class="btn" href="#/lab/${next}">${ic('play')} ${started ? 'Continue laboratory' : 'Start laboratory'}</a>
              <a class="btn ghost" href="#/assessment">${ic('quiz')} Assessment center</a>
            </div>
          </div>
          <svg class="hero-art" viewBox="0 0 300 300" aria-hidden="true">
            <defs><radialGradient id="hg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5ea2ff" stop-opacity=".25"/><stop offset="1" stop-color="#5ea2ff" stop-opacity="0"/></radialGradient></defs>
            <circle cx="150" cy="150" r="140" fill="url(#hg)"/>
            <line x1="20" y1="150" x2="280" y2="150" stroke="#ffffff40"/><line x1="150" y1="20" x2="150" y2="280" stroke="#ffffff40"/>
            <circle cx="150" cy="150" r="100" fill="none" stroke="#ffffff90" stroke-width="2"/>
            <g class="hero-spin"><line x1="150" y1="150" x2="250" y2="150" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="250" cy="150" r="7" fill="#5ea2ff" stroke="#fff" stroke-width="2"/></g>
            <g fill="#ffffff80">${[30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].map((d) => `<circle cx="${150 + 100 * Math.cos(TL.deg2rad(d))}" cy="${150 - 100 * Math.sin(TL.deg2rad(d))}" r="3"/>`).join('')}</g>
            <text x="150" y="292" text-anchor="middle" fill="#c9d5f2" font-size="14" font-family="Source Serif 4" font-style="italic">P = (cos θ, sin θ)</text>
          </svg>
        </section>
        <style>.hero-spin{transform-origin:150px 150px;animation:heroSpin 14s linear infinite}@keyframes heroSpin{to{transform:rotate(-360deg)}}</style>

        <section class="section">
          <div class="section-head"><h2>Learning statistics</h2><a href="#/progress" class="small">View full progress →</a></div>
          ${statCards(s)}
        </section>

        <section class="section">
          <div class="section-head"><h2>Laboratory modules</h2><span class="muted small">Each module: theory · exploration · experiment · assessment</span></div>
          <div class="grid g3">${TL.LAB_ORDER.map((id) => {
            const L = TL.labs[id], p = TL.labProgress(id);
            return `<article class="card lab-card">
              <div class="lab-art">${L.art}</div>
              <div class="meta"><span class="badge">Lab ${L.num}</span><span class="badge ${L.difficulty}">${TL.DIFF_LABEL[L.difficulty]}</span>${p.complete ? '<span class="badge done">✓ Completed</span>' : ''}</div>
              <h3>${L.title}</h3>
              <p class="small" style="margin:0;color:var(--ink-2)">${L.desc}</p>
              <ul>${L.objectives.slice(0, 3).map((o) => `<li>${o}</li>`).join('')}</ul>
              <div class="foot">
                <div class="bar ${p.complete ? 'ok' : ''}" title="${p.pct}% complete" aria-label="${p.pct}% complete"><i style="width:${p.pct}%"></i></div>
                <a class="btn sm" href="#/lab/${id}">${p.visited ? 'Continue' : 'Launch laboratory'} ${ic('arrow')}</a>
              </div>
            </article>`;
          }).join('')}</div>
        </section>

        <section class="section grid g2">
          <div class="card"><h3>${ic('clock')} Recent activity</h3>${activityList(8)}</div>
          <div class="card"><h3>${ic('layers')} Laboratory tools</h3>
            <div class="stack">
              <a class="ach got" href="#/assessment" style="text-decoration:none;color:inherit;opacity:1"><span class="medal" style="background:var(--blue-soft);color:var(--blue)">${ic('quiz')}</span><div><h4>Practice and Assessment Center</h4><p>${TL.QUESTIONS.length} curated questions plus random problems, by topic and difficulty.</p></div></a>
              <a class="ach got" href="#/formulas" style="text-decoration:none;color:inherit;opacity:1"><span class="medal" style="background:var(--blue-soft);color:var(--blue)">${ic('book')}</span><div><h4>Formula Reference Center</h4><p>${TL.FORMULAS.length} searchable formulas with explanations, ready to copy as LaTeX.</p></div></a>
              <a class="ach got" href="#/progress" style="text-decoration:none;color:inherit;opacity:1"><span class="medal" style="background:var(--blue-soft);color:var(--blue)">${ic('trophy')}</span><div><h4>My Progress</h4><p>Completion, quiz history and achievements, saved in this browser.</p></div></a>
            </div>
          </div>
        </section>
      </div>`;
    }
  };

  /* ---------------- Laboratory shell ---------------- */
  const TABS = [['theory', 'Theory'], ['explore', 'Exploration'], ['experiment', 'Experiment'], ['assess', 'Assessment']];
  TL.pages.lab = {
    render(main, [id, tab]) {
      const L = TL.labs[id];
      if (!L) { TL.go('#/dashboard'); return; }
      tab = TABS.some((t) => t[0] === tab) ? tab : 'theory';
      TL.markVisited(id);
      if (tab === 'theory') TL.markTheory(id);
      const idx = TABS.findIndex((t) => t[0] === tab);
      const head = () => {
        const p = TL.labProgress(id);
        const done = { theory: p.theory, explore: false, experiment: p.nExp && p.doneExp === p.nExp, assess: p.quizOk };
        return `<div class="lab-head">
          <div><div class="eyebrow">Laboratory ${L.num} · ${TL.DIFF_LABEL[L.difficulty]}</div><h1>${L.title}</h1><p>${L.desc}</p></div>
          <div class="card flat" style="min-width:190px;padding:12px 14px">
            <div class="small muted">Lab progress</div>
            <div style="font:700 22px var(--font)">${p.pct}%${p.complete ? ' <span class="badge done">✓ Completed</span>' : ''}</div>
            <div class="bar ${p.complete ? 'ok' : ''}" style="margin:6px 0"><i style="width:${p.pct}%"></i></div>
            <div class="small muted">Experiments ${p.doneExp}/${p.nExp} · Quiz best ${p.quizBest === null ? '—' : p.quizBest + '%'}</div>
          </div>
        </div>
        <details class="card flat objectives" ${tab === 'theory' ? 'open' : ''}>
          <summary style="cursor:pointer;font-weight:700">Learning objectives</summary>
          <ul style="margin-top:10px">${L.objectives.map((o) => `<li>${ic('check')}<span>${o}</span></li>`).join('')}</ul>
        </details>
        <nav class="tabs" aria-label="Laboratory sections">${TABS.map(([k, label], n) => `<a href="#/lab/${id}/${k}" ${k === tab ? 'aria-current="page"' : ''}><span class="n">${n + 1}</span>${label}${done[k] ? '<span class="tick">✓</span>' : ''}</a>`).join('')}</nav>`;
      };
      main.innerHTML = `<div class="page">
        <div data-head>${head()}</div>
        <div data-body></div>
        <div class="next-step">
          ${idx > 0 ? `<a class="btn ghost" href="#/lab/${id}/${TABS[idx - 1][0]}">${ic('back')} ${TABS[idx - 1][1]}</a>` : '<span></span>'}
          ${idx < TABS.length - 1 ? `<a class="btn" href="#/lab/${id}/${TABS[idx + 1][0]}">Next: ${TABS[idx + 1][1]} ${ic('arrow')}</a>`
            : (() => { const nx = TL.LAB_ORDER[TL.LAB_ORDER.indexOf(id) + 1]; return nx ? `<a class="btn" href="#/lab/${nx}">Next laboratory: ${TL.labs[nx].short} ${ic('arrow')}</a>` : `<a class="btn" href="#/progress">View my progress ${ic('arrow')}</a>`; })()}
        </div>
      </div>`;
      const body = main.querySelector('[data-body]');
      const cleanups = [];
      const headEl = main.querySelector('[data-head]');
      let extra = null;
      TL.onLabProgress = (lid) => { if (lid !== id) return; const open = headEl.querySelector('details').open; headEl.innerHTML = head(); headEl.querySelector('details').open = open; if (extra) extra(); };
      if (tab === 'theory') {
        body.innerHTML = `<article class="card theory">${L.theory()}</article>`;
      } else if (tab === 'explore') {
        const api = L.explore(body, {});
        cleanups.push(() => api.destroy && api.destroy());
      } else if (tab === 'experiment') {
        body.innerHTML = `<div class="callout"><strong>Guided experiments</strong><p>Use the explorer to carry out each experiment, then record your observation. “Set up this experiment” configures the explorer for you. Completed experiments count towards your progress.</p></div>
          <div data-x></div><div class="section"><div class="section-head"><h2>Experiments</h2><span class="muted small" data-cnt></span></div><div class="grid g2" data-exps></div></div>`;
        const xroot = body.querySelector('[data-x]');
        const api = L.explore(xroot, { compact: true });
        cleanups.push(() => api.destroy && api.destroy());
        const wrapped = {};
        Object.keys(api).forEach((k) => {
          wrapped[k] = (...a) => { const r = api[k](...a); xroot.scrollIntoView({ behavior: 'smooth', block: 'start' }); return r; };
        });
        TL.renderExperiments(body.querySelector('[data-exps]'), id, wrapped);
        const cnt = () => { const q = TL.labProgress(id); body.querySelector('[data-cnt]').textContent = `${q.doneExp} of ${q.nExp} completed`; };
        cnt();
        extra = cnt;
      } else {
        const start = () => {
          const qs = TL.buildQuiz({ topic: id, count: 10, generated: 2 });
          TL.runQuiz(body, { title: `${L.title} quiz`, questions: qs, labId: id, onNew: start });
        };
        const nBank = TL.QUESTIONS.filter((q) => q.lab === id).length;
        body.innerHTML = `<div class="card quiz">
          <div class="eyebrow">Laboratory assessment</div><h2>${L.title} quiz</h2>
          <p>Ten questions drawn from a bank of ${nBank} curated questions on this laboratory, plus two randomly generated problems. You get instant feedback and an explanation after every answer. Score ${TL.PASS}% or more to complete this part of the laboratory.</p>
          <div class="readout" style="margin:14px 0">
            <div class="r"><div class="k">Best score</div><div class="v">${TL.labState(id).quizBest === null ? '—' : TL.labState(id).quizBest + '%'}</div></div>
            <div class="r"><div class="k">Attempts</div><div class="v">${TL.labState(id).quizAttempts}</div></div>
            <div class="r"><div class="k">Pass mark</div><div class="v">${TL.PASS}%</div></div>
          </div>
          <button class="btn" data-start>${ic('play')} Start quiz</button>
        </div>`;
        body.querySelector('[data-start]').addEventListener('click', start);
      }
      return () => cleanups.forEach((f) => f());
    }
  };

  /* ---------------- Assessment center ---------------- */
  TL.pages.assessment = {
    title: 'Assessment Center',
    render(main) {
      const counts = {};
      TL.QUESTIONS.forEach((q) => { counts[q.lab] = counts[q.lab] || { beginner: 0, intermediate: 0, advanced: 0, types: new Set() }; counts[q.lab][q.diff]++; counts[q.lab].types.add(q.type); });
      const TYPE = { mcq: 'Multiple choice', tf: 'True/false', num: 'Numerical', fill: 'Fill in the blank' };
      main.innerHTML = `<div class="page">
        <div class="eyebrow">Practice</div><h1>Practice and Assessment Center</h1>
        <p class="muted" style="max-width:75ch">Build a quiz on one laboratory or a mixed assessment across all six. Questions include multiple choice, numerical problems, true/false and fill-in-the-blank, at three difficulty levels. Randomly generated problems give unlimited fresh practice.</p>
        <div data-area></div>
      </div>`;
      const area = main.querySelector('[data-area]');
      const cfg = { topic: 'mixed', difficulty: 'any', count: 10, random: true };
      function builder() {
        area.innerHTML = `<div class="split section" style="margin-top:16px">
          <div class="card">
            <h3>${ic('pencil')} Build a quiz</h3>
            <label class="field"><span>Topic</span><select data-topic><option value="mixed">Mixed topics (all laboratories)</option>${TL.LAB_ORDER.map((id) => `<option value="${id}">${TL.labs[id].num}. ${TL.labs[id].title}</option>`).join('')}</select></label>
            <div class="field"><span>Difficulty</span>${TL.seg('diff', [['any', 'All levels'], ['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']], cfg.difficulty)}</div>
            <div class="field"><span>Number of questions</span>${TL.seg('count', [['5', '5'], ['10', '10'], ['15', '15'], ['20', '20']], String(cfg.count))}</div>
            <label class="check"><input type="checkbox" data-rand ${cfg.random ? 'checked' : ''}> Include randomly generated problems</label>
            <p class="note" data-avail></p>
            <button class="btn" data-go>${ic('play')} Start quiz</button>
          </div>
          <div class="card">
            <h3>${ic('layers')} Question bank</h3>
            <div class="table-wrap"><table class="data"><thead><tr><th>Laboratory</th><th>Beg.</th><th>Int.</th><th>Adv.</th><th>Types</th></tr></thead><tbody>
              ${TL.LAB_ORDER.map((id) => `<tr><td>${TL.labs[id].short}</td><td>${counts[id].beginner}</td><td>${counts[id].intermediate}</td><td>${counts[id].advanced}</td><td class="small muted">${[...counts[id].types].map((t) => TYPE[t]).join(', ')}</td></tr>`).join('')}
            </tbody></table></div>
            <p class="note" style="margin-top:10px">Plus a random problem generator for every laboratory. Numerical answers accept decimals or exact expressions such as <code>sqrt(3)/2</code> and <code>5pi/6</code>.</p>
          </div>
        </div>
        <div class="card section"><h3>${ic('clock')} Recent quiz results</h3>${quizTable(8)}</div>`;
        const avail = () => {
          const n = TL.QUESTIONS.filter((q) => (cfg.topic === 'mixed' || q.lab === cfg.topic) && (cfg.difficulty === 'any' || q.diff === cfg.difficulty)).length;
          area.querySelector('[data-avail]').textContent = `${n} curated question${n === 1 ? '' : 's'} match these settings.${!cfg.random && n < cfg.count ? ` The quiz will be topped up with ${cfg.count - n} random problems.` : ''}`;
        };
        area.querySelector('[data-topic]').value = cfg.topic;
        area.querySelector('[data-topic]').addEventListener('change', (e) => { cfg.topic = e.target.value; avail(); });
        TL.bindSeg(area, 'diff', (v) => { cfg.difficulty = v; avail(); });
        TL.bindSeg(area, 'count', (v) => { cfg.count = +v; avail(); });
        area.querySelector('[data-rand]').addEventListener('change', (e) => { cfg.random = e.target.checked; avail(); });
        area.querySelector('[data-go]').addEventListener('click', start);
        avail();
      }
      function start() {
        const qs = TL.buildQuiz({ topic: cfg.topic, difficulty: cfg.difficulty, count: cfg.count, generated: cfg.random ? Math.max(1, Math.round(cfg.count / 5)) : 0 });
        const title = (cfg.topic === 'mixed' ? 'Mixed-topic assessment' : TL.labs[cfg.topic].title + ' quiz') + (cfg.difficulty === 'any' ? '' : ` (${TL.DIFF_LABEL[cfg.difficulty]})`);
        area.innerHTML = `<div style="margin-top:16px"><button class="btn ghost sm" data-back style="margin-bottom:12px">${ic('back')} Back to quiz builder</button><div data-q></div></div>`;
        area.querySelector('[data-back]').addEventListener('click', builder);
        // A lab quiz from the center counts for the lab only when it is the full-difficulty topic quiz.
        TL.runQuiz(area.querySelector('[data-q]'), { title, questions: qs, labId: cfg.topic !== 'mixed' && cfg.difficulty === 'any' && cfg.count >= 10 ? cfg.topic : null, onNew: builder });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      builder();
    }
  };
  function quizTable(n) {
    const q = TL.state.quizzes.slice(0, n);
    if (!q.length) return `<div class="empty">${ic('quiz')}<div>No quizzes taken yet.</div></div>`;
    return `<div class="table-wrap"><table class="data"><thead><tr><th>Quiz</th><th>Score</th><th>Result</th><th>When</th></tr></thead><tbody>${q.map((x) => `<tr><td>${TL.esc(x.title)}</td><td>${x.score}/${x.total}</td><td><span class="badge ${x.pct >= TL.PASS ? 'done' : 'advanced'}">${x.pct}%</span></td><td class="muted small">${TL.ago(x.at)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------------- Formula reference ---------------- */
  TL.pages.formulas = {
    title: 'Formula Reference',
    render(main) {
      let cat = 'All', q = '';
      main.innerHTML = `<div class="page">
        <div class="eyebrow">Reference</div><h1>Formula Reference Center</h1>
        <p class="muted" style="max-width:75ch">Every formula used in the laboratory, organised by topic. Search by name, symbol or keyword, and copy any formula as LaTeX.</p>
        <div class="btn-row" style="margin:16px 0 10px">
          <label class="search">${ic('search')}<input type="text" data-q placeholder="Search formulas (e.g. double, law, tan)" aria-label="Search formulas"></label>
          <span class="muted small" data-n></span>
        </div>
        <div class="chips" data-cats style="margin-bottom:18px"></div>
        <div data-list></div>
      </div>`;
      const cats = ['All', ...TL.FORMULA_CATS];
      const catsEl = main.querySelector('[data-cats]');
      const drawCats = () => (catsEl.innerHTML = cats.map((c) => `<button class="chip ${c === cat ? 'on' : ''}" data-c="${c}" style="font-family:var(--font)">${c}</button>`).join(''));
      catsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; drawCats(); list(); } });
      main.querySelector('[data-q]').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); list(); });
      function list() {
        const words = q.split(/\s+/).filter(Boolean);
        const items = TL.FORMULAS.filter((f) => (cat === 'All' || f.cat === cat) && words.every((w) => (f.name + ' ' + f.note + ' ' + f.cat + ' ' + f.tex).toLowerCase().includes(w)));
        main.querySelector('[data-n]').textContent = `${items.length} of ${TL.FORMULAS.length} formulas`;
        const el = main.querySelector('[data-list]');
        if (!items.length) { el.innerHTML = `<div class="card empty">${ic('search')}<div>No formulas match “${TL.esc(q)}”. Try a shorter keyword or another category.</div></div>`; return; }
        const groups = TL.FORMULA_CATS.filter((c) => items.some((f) => f.cat === c));
        el.innerHTML = groups.map((g) => `<section class="section" style="margin-top:18px"><h2 style="font-size:20px">${g}</h2><div class="f-grid">${items.filter((f) => f.cat === g).map((f) => `
          <div class="card formula"><div class="top"><h4>${f.name}</h4>
            <button class="icon-btn" style="width:34px;height:34px" data-copy="${TL.esc(f.tex)}" aria-label="Copy ${TL.esc(f.name)} as LaTeX" data-tip="Copy LaTeX" data-tip-pos="left">${ic('copy')}</button></div>
            <div class="fx">${TL.tex(f.tex, true)}</div><p>${TL.md(TL.esc(f.note))}</p></div>`).join('')}</div></section>`).join('');
      }
      main.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) TL.copy(b.dataset.copy); });
      drawCats(); list();
    }
  };

  /* ---------------- Progress ---------------- */
  TL.pages.progress = {
    title: 'My Progress',
    render(main) {
      const s = TL.stats();
      main.innerHTML = `<div class="page">
        <div class="section-head" style="margin-bottom:6px"><div><div class="eyebrow">Student dashboard</div><h1 style="margin:0">My Progress</h1></div>
          <button class="btn ghost sm" data-reset>${ic('trash')} Reset progress</button></div>
        <p class="muted">Progress is stored in this browser (Local Storage) and survives refreshes. It is not sent anywhere.</p>
        ${statCards(s)}
        <div class="grid g3" style="margin-top:18px">
          <div class="card stat"><div class="k">${ic('target')} Practice questions answered</div><div class="v">${s.answered}</div></div>
          <div class="card stat"><div class="k">${ic('check')} Accuracy</div><div class="v">${s.accuracy === null ? '—' : s.accuracy + '<small>%</small>'}</div><div class="small muted">${s.correct} correct</div></div>
          <div class="card stat"><div class="k">${ic('quiz')} Quizzes taken</div><div class="v">${s.quizzes}</div></div>
        </div>
        <section class="card section"><h3>${ic('flask')} Laboratory completion</h3>
          <p class="note">A laboratory is complete when its theory has been read, every guided experiment is done, and its quiz has been passed with ${TL.PASS}% or more.</p>
          <div class="table-wrap"><table class="data"><thead><tr><th>Laboratory</th><th>Theory</th><th>Experiments</th><th>Quiz best</th><th style="width:28%">Progress</th></tr></thead><tbody>
          ${TL.LAB_ORDER.map((id) => { const p = TL.labProgress(id); return `<tr>
            <td><a href="#/lab/${id}">${TL.labs[id].num}. ${TL.labs[id].title}</a></td>
            <td>${p.theory ? '<span class="badge done">✓ Read</span>' : '<span class="muted">—</span>'}</td>
            <td>${p.doneExp}/${p.nExp}</td>
            <td>${p.quizBest === null ? '<span class="muted">—</span>' : `<span class="badge ${p.quizOk ? 'done' : 'advanced'}">${p.quizBest}%</span>`}</td>
            <td><div style="display:flex;align-items:center;gap:8px"><div class="bar ${p.complete ? 'ok' : ''}" style="flex:1"><i style="width:${p.pct}%"></i></div><span class="small">${p.complete ? '✓' : p.pct + '%'}</span></div></td></tr>`; }).join('')}
          </tbody></table></div></section>
        <section class="section"><div class="section-head"><h2>Achievements</h2><span class="muted small">${Object.keys(TL.state.achievements).length} of ${TL.ACHIEVEMENTS.length} unlocked</span></div>
          <div class="grid g3">${TL.ACHIEVEMENTS.map((a) => { const got = TL.state.achievements[a.id]; return `<div class="ach ${got ? 'got' : ''}"><span class="medal">${ic(a.icon)}</span><div><h4>${a.title}</h4><p>${a.text}${got ? ` · unlocked ${TL.ago(got)}` : ''}</p></div></div>`; }).join('')}</div></section>
        <section class="grid g2 section">
          <div class="card"><h3>${ic('quiz')} Quiz history</h3>${quizTable(15)}</div>
          <div class="card"><h3>${ic('clock')} Recent activity</h3>${activityList(15)}</div>
        </section>
      </div>`;
      main.querySelector('[data-reset]').addEventListener('click', async () => {
        const ok = await TL.confirm('Reset all progress?', '<p>This permanently clears completed experiments, quiz scores, achievements and activity in this browser. It cannot be undone.</p>', 'Reset progress');
        if (!ok) return;
        TL.resetProgress();
        TL.refreshNav();
        TL.toast('Progress reset');
        TL.route();
      });
    }
  };
})();
