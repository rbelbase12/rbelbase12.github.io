/* Application shell: hash router, sidebar navigation, breadcrumbs, theme and mobile menu. */
(function () {
  'use strict';
  const TL = window.TL;
  const main = document.getElementById('main');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('scrim');
  const menuBtn = document.getElementById('menuBtn');
  let cleanup = null;

  TL.go = (hash) => { if (location.hash === hash) TL.route(); else location.hash = hash; };

  TL.refreshNav = function () {
    const nav = document.getElementById('sideNav');
    const link = (href, icon, label, extra) => `<a class="side-link" href="${href}" data-href="${href}">${icon}<span>${label}</span>${extra || ''}</a>`;
    nav.innerHTML = `
      <div class="side-group">Overview</div>
      ${link('#/dashboard', TL.icon('home'), 'Dashboard')}
      <div class="side-group">Laboratories</div>
      ${TL.LAB_ORDER.map((id) => {
        const L = TL.labs[id], p = TL.labProgress(id);
        const dot = `<span class="dot ${p.complete ? 'done' : p.visited ? 'part' : ''}" title="${p.complete ? 'Completed' : p.visited ? 'In progress' : 'Not started'}"></span>`;
        return link('#/lab/' + id, `<span class="num">${L.num}</span>`, L.short, dot);
      }).join('')}
      <div class="side-group">Tools</div>
      ${link('#/assessment', TL.icon('quiz'), 'Assessment Center')}
      ${link('#/formulas', TL.icon('book'), 'Formula Reference')}
      ${link('#/progress', TL.icon('chart'), 'My Progress')}`;
    highlight();
  };
  function highlight() {
    const h = location.hash || '#/dashboard';
    document.querySelectorAll('.side-link').forEach((a) => {
      const href = a.dataset.href;
      a.classList.toggle('active', h === href || h.startsWith(href + '/'));
      if (a.classList.contains('active')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function crumbs(parts) {
    const el = document.getElementById('crumbs');
    const items = [['/mathlab/', 'MathLab'], ['#/dashboard', 'Trigonometry Lab'], ...parts];
    el.innerHTML = items.map(([href, label], i) => (i === items.length - 1 ? `<span class="cur" aria-current="page">${label}</span>` : `<a href="${href}">${label}</a><span class="sep">/</span>`)).join('');
  }

  TL.route = function () {
    if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; }
    TL.onLabProgress = null;
    const h = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    const [page, ...args] = h.split('/');
    let res;
    window.scrollTo(0, 0);
    if (page === 'lab' && TL.labs[args[0]]) {
      const L = TL.labs[args[0]];
      const tabName = { theory: 'Theory', explore: 'Exploration', experiment: 'Experiment', assess: 'Assessment' }[args[1] || 'theory'] || 'Theory';
      crumbs([['#/lab/' + L.id, L.title], ['', tabName]]);
      document.title = `${L.title} · Trigonometry Lab`;
      res = TL.pages.lab.render(main, args);
    } else {
      const P = TL.pages[page] || TL.pages.dashboard;
      crumbs([['', P.title]]);
      document.title = P === TL.pages.dashboard ? 'Interactive Trigonometry Laboratory' : `${P.title} · Trigonometry Lab`;
      res = P.render(main, args);
    }
    if (typeof res === 'function') cleanup = res;
    TL.refreshNav();
    closeMenu();
  };

  function openMenu() { sidebar.classList.add('open'); scrim.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); }
  function closeMenu() { sidebar.classList.remove('open'); scrim.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => (sidebar.classList.contains('open') ? closeMenu() : openMenu()));
  scrim.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  document.getElementById('themeBtn').addEventListener('click', () => {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    TL.state.theme = t;
    TL.save();
    // Canvas drawings read colours from CSS variables, so redraw them.
    requestAnimationFrame(() => { TL.redrawAll(); (TL.onThemeHooks || []).forEach((f) => f()); });
  });

  window.addEventListener('hashchange', TL.route);
  TL.checkAchievements();
  TL.route();
  // Fonts load asynchronously; redraw canvases once they are ready so labels use the right typeface.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { TL.redrawAll(); (TL.onThemeHooks || []).forEach((f) => f()); });
})();
