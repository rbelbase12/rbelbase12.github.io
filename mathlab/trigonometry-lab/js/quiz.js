/* Quiz runner (instant feedback, explanations, summary, retry) and guided-experiment cards. */
(function () {
  'use strict';
  const TL = window.TL;
  const L = 'ABCDEFGH';

  TL.runQuiz = function (root, cfg) {
    // cfg: { title, questions, labId?, topicLabel?, onNew?() }
    const qs = cfg.questions;
    let i = 0, score = 0, answers = [];

    function header() {
      const pct = Math.round((i / qs.length) * 100);
      return `<div class="quiz-top">
        <div><span class="badge ${qs[i].diff}">${TL.DIFF_LABEL[qs[i].diff]}</span>
          ${qs[i].generated ? '<span class="badge" data-tip="Generated with random values">Random</span>' : ''}
          <span class="badge">${TL.labs[qs[i].lab].short}</span></div>
        <div class="small muted">Question ${i + 1} of ${qs.length} · Score ${score}</div>
      </div>
      <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>`;
    }

    function show() {
      const q = qs[i];
      let body;
      if (q.type === 'mcq') {
        body = `<div class="options">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${L[k]}</span><span>${TL.md(o)}</span></button>`).join('')}</div>`;
      } else if (q.type === 'tf') {
        body = `<div class="options">${['True', 'False'].map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${o[0]}</span><span>${o}</span></button>`).join('')}</div>`;
      } else {
        body = `<form class="q-input" autocomplete="off">
          <input type="text" aria-label="Your answer" placeholder="${Array.isArray(q.answer) ? 'Type a word' : 'e.g. 0.5, sqrt(3)/2, 3pi/4'}">
          ${q.unit ? `<span class="muted">${q.unit}</span>` : ''}
          <button class="btn" type="submit">Check answer</button>
        </form><p class="note" style="margin-top:8px">${Array.isArray(q.answer) ? '' : 'Numeric answers are accepted as decimals (rounded sensibly) or as exact expressions using sqrt, pi and fractions.'}</p>`;
      }
      root.innerHTML = `<div class="quiz card page" aria-live="polite">${header()}
        <div class="q-text">${TL.md(q.q)}</div>${body}<div class="fb-slot"></div></div>`;
      if (q.type === 'mcq' || q.type === 'tf') {
        root.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
          const k = +b.dataset.k;
          submit(q.type === 'tf' ? k === 0 : k, b);
        }));
      } else {
        const f = root.querySelector('form'), inp = f.querySelector('input');
        inp.focus({ preventScroll: true });
        f.addEventListener('submit', (e) => {
          e.preventDefault();
          if (!inp.value.trim()) { inp.classList.add('invalid'); return; }
          submit(inp.value, null, inp);
        });
      }
    }

    function submit(given, btn, inp) {
      const q = qs[i];
      const ok = TL.checkAnswer(q, given);
      if (ok === null) {
        inp.classList.add('invalid');
        root.querySelector('.fb-slot').innerHTML = `<div class="fb bad">That could not be read as a number. Try a form like 0.5, -sqrt(2)/2 or 5pi/6.</div>`;
        return;
      }
      if (ok) score++;
      answers.push({ q, ok, given });
      TL.recordAnswer(ok);
      if (q.type === 'mcq' || q.type === 'tf') {
        root.querySelectorAll('.opt').forEach((b) => {
          b.disabled = true;
          const k = +b.dataset.k;
          const isRight = q.type === 'tf' ? (k === 0) === q.answer : k === q.answer;
          if (isRight) b.classList.add('right');
          else if (b === btn) b.classList.add('wrong');
        });
      } else {
        const f = root.querySelector('form');
        f.querySelectorAll('input,button').forEach((x) => (x.disabled = true));
      }
      const last = i === qs.length - 1;
      root.querySelector('.fb-slot').innerHTML = `<div class="q-feedback ${ok ? 'ok' : 'bad'}">
          <div class="t">${TL.icon(ok ? 'check' : 'x')} ${ok ? 'Correct' : 'Not quite'}${ok ? '' : ` · Answer: ${TL.md(TL.answerText(q))}`}</div>
          <div>${TL.md(q.explain)}</div></div>
        <div class="q-actions"><button class="btn" data-next>${last ? 'See results' : 'Next question'} ${TL.icon('arrow')}</button></div>`;
      const n = root.querySelector('[data-next]');
      n.focus({ preventScroll: true });
      n.addEventListener('click', () => { if (last) finish(); else { i++; show(); } });
    }

    function finish() {
      const pct = Math.round((100 * score) / qs.length);
      TL.recordQuiz({ title: cfg.title, labId: cfg.labId || null, score, total: qs.length, pct });
      if (cfg.labId && TL.onLabProgress) TL.onLabProgress(cfg.labId);
      const R = 52, C = 2 * Math.PI * R;
      const col = pct >= TL.PASS ? 'var(--ok)' : pct >= 40 ? 'var(--warn)' : 'var(--bad)';
      const msg = pct === 100 ? 'Perfect score. Excellent work.' : pct >= TL.PASS ? 'Well done: you passed this assessment.' : 'Review the explanations below, then try again.';
      root.innerHTML = `<div class="quiz card page">
        <div class="summary-head">
          <svg class="score-ring" viewBox="0 0 130 130" role="img" aria-label="Score ${pct} percent">
            <circle cx="65" cy="65" r="${R}" fill="none" stroke="var(--line)" stroke-width="12"/>
            ${pct > 0 ? `<circle cx="65" cy="65" r="${R}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="${(C * pct) / 100} ${C}" transform="rotate(-90 65 65)"/>` : ''}
            <text x="65" y="70" text-anchor="middle" font-size="26" font-weight="700" fill="var(--ink)" font-family="Inter">${pct}%</text>
          </svg>
          <div><div class="eyebrow">Quiz complete</div><h2>${TL.esc(cfg.title)}</h2>
            <p>${score} of ${qs.length} correct. ${msg}${cfg.labId ? ` A score of ${TL.PASS}% or more counts towards completing this laboratory.` : ''}</p>
            <div class="btn-row">
              <button class="btn" data-retry>${TL.icon('reset')} Retry these questions</button>
              ${cfg.onNew ? `<button class="btn ghost" data-new>${TL.icon('shuffle')} New quiz</button>` : ''}
              <a class="btn ghost" href="#/progress">${TL.icon('chart')} View progress</a>
            </div></div>
        </div>
        <h3 style="margin-top:22px">Review</h3>
        <ol class="review">${answers.map((a) => `<li><span class="mk ${a.ok ? 'ok' : 'bad'}">${a.ok ? '✓' : '✗'}</span>
          <div>${TL.md(a.q.q)}<div class="ex"><strong>Answer:</strong> ${TL.md(TL.answerText(a.q))}${a.q.type === 'num' || a.q.type === 'fill' ? ` · <strong>You wrote:</strong> ${TL.esc(a.given)}` : ''}<br>${TL.md(a.q.explain)}</div></div></li>`).join('')}</ol>
      </div>`;
      root.querySelector('[data-retry]').addEventListener('click', () => { i = 0; score = 0; answers = []; show(); });
      const nb = root.querySelector('[data-new]');
      if (nb) nb.addEventListener('click', cfg.onNew);
    }
    show();
  };

  /* ---------------- Guided experiments ---------------- */
  // Each experiment: { id, title, steps: [html], question: html, type: 'num'|'mcq', answer, options?, tol?, explain, setup?(api) }
  TL.renderExperiments = function (root, labId, api) {
    const lab = TL.labs[labId];
    const st = TL.labState(labId);
    root.innerHTML = lab.experiments.map((ex, n) => `
      <div class="exp ${st.experiments[ex.id] ? 'done' : ''}" data-id="${ex.id}">
        <div class="exp-head"><h4>Experiment ${n + 1}: ${ex.title}</h4>
          <span class="badge ${st.experiments[ex.id] ? 'done' : ''}" data-status>${st.experiments[ex.id] ? '✓ Completed' : 'To do'}</span></div>
        <ol>${ex.steps.map((s) => `<li>${TL.md(s)}</li>`).join('')}</ol>
        ${ex.setup && api ? `<button class="btn ghost sm" data-setup style="margin-bottom:10px">${TL.icon('play')} Set up this experiment</button>` : ''}
        <div class="q">${TL.md(ex.question)}</div>
        <form class="ans-row" autocomplete="off">
          ${ex.type === 'mcq'
            ? `<select aria-label="Your answer"><option value="">Choose…</option>${ex.options.map((o, k) => `<option value="${k}">${TL.esc(o)}</option>`).join('')}</select>`
            : `<input type="text" aria-label="Your answer" placeholder="Your measurement">`}
          <button class="btn sm" type="submit">Check</button>
        </form>
        <div class="fb-slot"></div>
      </div>`).join('');
    root.querySelectorAll('.exp').forEach((card) => {
      const ex = lab.experiments.find((e) => e.id === card.dataset.id);
      const sb = card.querySelector('[data-setup]');
      if (sb) sb.addEventListener('click', () => { ex.setup(api); TL.toast('Explorer set up. Make your observation.'); });
      card.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = card.querySelector('input,select');
        let ok;
        if (ex.type === 'mcq') { if (inp.value === '') return; ok = +inp.value === ex.answer; }
        else {
          const v = TL.parse(inp.value);
          if (!isFinite(v)) { inp.classList.add('invalid'); return; }
          inp.classList.remove('invalid');
          ok = Math.abs(v - ex.answer) <= (ex.tol || Math.max(0.011, Math.abs(ex.answer) * 0.005));
        }
        const slot = card.querySelector('.fb-slot');
        slot.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><strong>${ok ? 'Correct.' : 'Not yet. Check your setup and try again.'}</strong>${ok ? `<div class="expl">${TL.md(ex.explain)}</div>` : ''}</div>`;
        if (ok) {
          card.classList.add('done');
          const b = card.querySelector('[data-status]');
          b.textContent = '✓ Completed'; b.classList.add('done');
          TL.completeExperiment(labId, ex.id, ex.title);
          TL.onLabProgress && TL.onLabProgress(labId);
        }
      });
    });
  };
})();
