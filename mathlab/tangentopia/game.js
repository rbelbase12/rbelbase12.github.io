/* Tangentopia game logic, by Rajib Belbase.
   Screens: welcome (rules + settings), map, lesson, play, results, badges. */
{
  const $ = (id) => document.getElementById(id);
  const LV = window.LEVELS;
  const KEY = 'tangentopia.v1';
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let st = null;
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const today = () => new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  // ---------- math rendering ----------
  function M(tex, display) {
    if (window.katex) {
      try { return katex.renderToString(tex, { output: 'mathml', throwOnError: false, displayMode: !!display }); } catch (e) { /* fall through */ }
    }
    return '<code>' + esc(tex) + '</code>';
  }
  const T = (s) => s.split('$').map((p, i) => (i % 2 ? M(p) : p)).join('');

  // ---------- saved progress ----------
  let prog = {};
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.best) prog = s; } catch (e) { /* no storage */ }
  const fresh = () => ({ unlocked: 1, best: {}, read: {}, ach: {}, name: '', started: false, settings: { timed: false, fx: true }, badge: null });
  prog = Object.assign(fresh(), prog);
  prog.settings = Object.assign({ timed: false, fx: true }, prog.settings);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) { /* ignore */ } };

  const totals = () => {
    let stars = 0, score = 0;
    for (const l of LV) { const b = prog.best[l.id]; if (b) { stars += b.stars; score += b.score; } }
    return { stars, score, cleared: LV.filter((l) => prog.best[l.id] && prog.best[l.id].stars > 0).length };
  };
  function updateTotals() {
    const t = totals();
    $('tStars').textContent = `${t.stars} / ${LV.length * 3} stars`;
    $('tScore').textContent = `${t.score.toLocaleString()} pts`;
  }

  const starSvg = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="${on ? 'var(--hi)' : 'none'}" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const heartSvg = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.2 3.3 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.7 0 5.9 3.7 4.5 7.2C19.5 16.4 12 21 12 21z" fill="${on ? 'var(--pencil)' : 'none'}" stroke="${on ? 'var(--pencil)' : 'var(--locked)'}" stroke-width="2"/></svg>`;

  // ---------- sound, confetti, toasts ----------
  let actx = null;
  function sfx(kind) {
    if (!prog.settings.fx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [660, 880], bad: [247, 185], ach: [523, 659, 784, 1047], win: [523, 659, 784, 659, 1047] }[kind];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.25);
      });
    } catch (e) { /* audio unavailable */ }
  }
  function confetti() {
    if (!prog.settings.fx || reduced) return;
    const c = $('confetti'), x = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight; c.hidden = false;
    const cols = ['#ffd447', '#d93a28', '#1d7a49', '#62d394', '#ff7a63', '#ffffff'];
    const P = Array.from({ length: 150 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.6, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.3, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)] }));
    const t0 = performance.now();
    const step = (now) => {
      x.clearRect(0, 0, c.width, c.height);
      for (const p of P) { p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); }
      if (now - t0 < 3000) requestAnimationFrame(step); else { x.clearRect(0, 0, c.width, c.height); c.hidden = true; }
    };
    requestAnimationFrame(step);
  }
  const toastQ = [];
  let toastBusy = false;
  function toast(html) {
    toastQ.push(html);
    if (toastBusy) return;
    const nextToast = () => {
      if (!toastQ.length) { toastBusy = false; $('toast').hidden = true; return; }
      toastBusy = true; $('toast').innerHTML = toastQ.shift(); $('toast').hidden = false;
      setTimeout(nextToast, 2800);
    };
    nextToast();
  }

  // ---------- achievements ----------
  const ACH = [
    { id: 'first', icon: '1', name: 'First Steps', desc: 'Clear your first stop.' },
    { id: 'perfect', icon: '★', name: 'Perfect Stop', desc: 'Earn three stars on any stop.' },
    { id: 'nohint', icon: '✓', name: 'No Hints Needed', desc: 'Clear a stop without using a hint.' },
    { id: 'streak5', icon: '5', name: 'On a Roll', desc: 'Answer 5 questions in a row correctly.' },
    { id: 'comeback', icon: '♥', name: 'Comeback', desc: 'Clear a stop with only one heart left.' },
    { id: 'speedy', icon: '»', name: 'Quick Thinker', desc: 'Earn 5 speed bonuses in one stop.' },
    { id: 'tangent', icon: 'f′', name: 'Tangent Ace', desc: 'Set a tangent slope within 0.1 of exact.' },
    { id: 'clock', icon: '60', name: 'Beat the Clock', desc: 'Clear a stop in Timed mode.' },
    { id: 'summit', icon: '▲', name: 'Summit Reached', desc: 'Clear the Summit Exam.' },
    { id: 'allstars', icon: '21', name: 'Star Collector', desc: 'Earn all 21 stars.' }
  ];
  function unlock(id) {
    if (prog.ach[id]) return;
    const a = ACH.find((x) => x.id === id);
    prog.ach[id] = today(); save();
    if (st) st.newAch.push(a);
    toast(`<span class="ticon">${esc(a.icon)}</span><span><b>Achievement unlocked</b><br>${esc(a.name)}</span>`);
    sfx('ach');
  }

  // ---------- badge ----------
  const TIERS = {
    gold: { label: 'Gold', fill: '#f2c14e', dark: '#9a6b00', rank: 3 },
    silver: { label: 'Silver', fill: '#d5dce3', dark: '#66727f', rank: 2 },
    bronze: { label: 'Bronze', fill: '#d99158', dark: '#7f4318', rank: 1 },
    locked: { label: 'Locked', fill: '#c9d3c6', dark: '#7c8b80', rank: 0 }
  };
  const tierFor = (stars) => (stars >= 21 ? 'gold' : stars >= 14 ? 'silver' : 'bronze');
  // Short check code so a teacher can spot an edited badge (not tamper-proof)
  function badgeCode(name, stars, score) {
    let h = 2166136261;
    const s = `tangentopia|${String(name).trim().toLowerCase()}|${stars}|${score}|rb`;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(36).toUpperCase().padStart(7, '0').slice(-6);
  }
  function badgeSvg(tierKey, name, line1, line2, code) {
    const t = TIERS[tierKey], locked = tierKey === 'locked';
    const nm = esc(String(name).slice(0, 26));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" role="img" aria-label="${esc(t.label)} Tangentopia badge">
      <polygon points="215,440 150,700 215,665 262,712 300,470" fill="${locked ? '#9aa79c' : '#1d7a49'}"/>
      <polygon points="385,440 450,700 385,665 338,712 300,470" fill="${locked ? '#8f9a92' : '#d93a28'}"/>
      <circle cx="300" cy="300" r="238" fill="${t.dark}"/>
      <circle cx="300" cy="300" r="228" fill="${t.fill}"/>
      ${Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18; return `<circle cx="${(300 + 214 * Math.cos(a)).toFixed(1)}" cy="${(300 + 214 * Math.sin(a)).toFixed(1)}" r="4" fill="${t.dark}" opacity=".55"/>`; }).join('')}
      <circle cx="300" cy="300" r="196" fill="#fffdf4" stroke="${t.dark}" stroke-width="6"/>
      <text x="300" y="148" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="30" fill="#10281c">TANGENTOPIA</text>
      <path d="M226 276 Q300 64 374 276" fill="none" stroke="#10281c" stroke-width="12" stroke-linecap="round"/><line x1="300" y1="170" x2="300" y2="276" stroke="#c99a00" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/><line x1="244" y1="170" x2="356" y2="170" stroke="#d93a28" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="170" r="12" fill="#ffd447" stroke="#10281c" stroke-width="4"/>
      <text x="300" y="306" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="34" fill="${t.dark}">${locked ? 'BADGE LOCKED' : t.label.toUpperCase() + ' BADGE'}</text>
      <text x="300" y="340" text-anchor="middle" font-family="Arial,sans-serif" font-size="21" fill="#10281c">Calculus I Explorer</text>
      <text x="300" y="386" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="${nm.length > 18 ? 26 : 32}" fill="#10281c">${nm}</text>
      <text x="300" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#10281c">${esc(line1)}</text>
      <text x="300" y="446" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#48614f">${esc(line2)}</text>
      ${code ? `<text x="300" y="472" text-anchor="middle" font-family="Courier New,monospace" font-size="15" fill="#48614f">Code ${esc(code)}</text>` : ''}
      <rect x="140" y="560" width="320" height="44" rx="10" fill="#10281c"/>
      <text x="300" y="589" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" fill="#fffdf4">Created by Rajib Belbase</text>
    </svg>`;
  }
  function currentBadge() {
    const t = totals();
    if (!prog.badge) return null;
    const name = prog.name || 'Calculus Student';
    return { tier: prog.badge.tier, name, line1: `${t.stars} of 21 stars, ${t.score.toLocaleString()} points`, line2: `Earned ${prog.badge.date}`, code: badgeCode(name, t.stars, t.score), t };
  }
  function checkBadge() {
    const t = totals();
    if (t.cleared < LV.length) return false;
    const tier = tierFor(t.stars);
    if (!prog.badge || TIERS[tier].rank > TIERS[prog.badge.tier].rank) { prog.badge = { tier, date: today() }; save(); return true; }
    return false;
  }
  function downloadBadge() {
    const b = currentBadge(); if (!b) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = 1200; c.height = 1440;
      const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      try {
        const a = document.createElement('a'); a.download = 'tangentopia-badge.png'; a.href = c.toDataURL('image/png');
        document.body.appendChild(a); a.click(); a.remove();
        $('dlNote').textContent = 'Saved as tangentopia-badge.png. If nothing downloaded, take a screenshot of the badge instead.';
      } catch (e) { $('dlNote').textContent = 'This browser blocked the download. Take a screenshot of the badge instead.'; }
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(badgeSvg(b.tier, b.name, b.line1, b.line2, b.code));
  }
  function openBadges() {
    const b = currentBadge(), t = totals();
    if (b) {
      $('badgeArt').innerHTML = badgeSvg(b.tier, b.name, b.line1, b.line2, b.code);
      const nextTier = b.tier === 'bronze' ? `Earn ${14 - t.stars} more stars for Silver.` : b.tier === 'silver' ? `Earn ${21 - t.stars} more stars for Gold.` : 'You hold the highest badge. Outstanding work.';
      $('badgeInfo').innerHTML = `<p class="qnum">Tangentopia badge</p><h2>${TIERS[b.tier].label} badge</h2>
        <p>Awarded to <b>${esc(b.name)}</b> for clearing all seven stops of Tangentopia, a Calculus I game created by Rajib Belbase.</p>
        <p>${esc(nextTier)}</p>
        <div class="rbtns"><button class="primary" id="dlBadge" type="button">Download badge</button><button class="ghost" id="editName" type="button">Change name</button></div>
        <p class="small" id="dlNote">Your badge shows a check code your teacher can verify.</p>`;
      $('dlBadge').onclick = downloadBadge;
    } else {
      $('badgeArt').innerHTML = badgeSvg('locked', prog.name || 'Your name here', `${t.cleared} of 7 stops cleared`, `${t.stars} of 21 stars`, '');
      $('badgeInfo').innerHTML = `<p class="qnum">Tangentopia badge</p><h2>Clear all 7 stops</h2>
        <p>Your badge unlocks when every stop is cleared. Its colour depends on your total stars:</p>
        <ul class="tierlist"><li><span class="tdot" style="background:${TIERS.bronze.fill}"></span><b>Bronze</b>: all 7 stops cleared</li><li><span class="tdot" style="background:${TIERS.silver.fill}"></span><b>Silver</b>: 14 or more stars</li><li><span class="tdot" style="background:${TIERS.gold.fill}"></span><b>Gold</b>: all 21 stars</li></ul>
        <p>You have cleared <b>${t.cleared} of 7</b> stops.</p>
        <div class="rbtns"><button class="ghost" id="editName" type="button">Change name</button></div>`;
    }
    $('editName').onclick = openWelcome;
    const got = ACH.filter((a) => prog.ach[a.id]).length;
    $('achCount').textContent = `${got} of ${ACH.length}`;
    $('achList').innerHTML = ACH.map((a) => `<div class="ach ${prog.ach[a.id] ? 'got' : ''}"><span class="aicon">${esc(a.icon)}</span><div><b>${esc(a.name)}</b><p>${esc(a.desc)}</p><p class="small">${prog.ach[a.id] ? 'Unlocked ' + esc(prog.ach[a.id]) : 'Not yet'}</p></div></div>`).join('');
    show('badges');
  }

  // ---------- welcome / rules ----------
  function openWelcome() {
    stopTimer();
    $('pname').value = prog.name || '';
    $('optTimed').checked = !!prog.settings.timed;
    $('optFx').checked = !!prog.settings.fx;
    $('welcomeGo').textContent = prog.started ? 'Save and return to the map' : 'Start my journey';
    show('welcome');
  }
  $('welcomeGo').onclick = () => {
    prog.name = $('pname').value.trim().slice(0, 32);
    prog.settings.timed = $('optTimed').checked;
    prog.settings.fx = $('optFx').checked;
    prog.started = true; save(); goMap();
  };
  $('navRules').onclick = () => { if (st && !$('play').hidden) st = null; openWelcome(); };
  $('navBadges').onclick = () => { stopTimer(); if (st && !$('play').hidden) st = null; openBadges(); };
  $('badgesBack').onclick = () => goMap();

  // ---------- map ----------
  const mapsvg = $('mapsvg');
  const g = (t) => 0.1 + 0.62 * t + 0.15 * Math.sin(2 * Math.PI * 1.25 * t);
  const gp = (t) => 0.62 + 0.15 * 2 * Math.PI * 1.25 * Math.cos(2 * Math.PI * 1.25 * t);
  let nodeT = LV.map((_, i) => 0.06 + i * (0.88 / (LV.length - 1)));
  let sel = Math.min(prog.unlocked - 1, LV.length - 1);
  let riderU = sel;
  const uToT = (u) => { const i = Math.min(Math.floor(u), LV.length - 2); return nodeT[i] + (nodeT[i + 1] - nodeT[i]) * (u - i); };

  function drawMap() {
    const W = mapsvg.clientWidth, H = mapsvg.clientHeight;
    if (!W || !H) return;
    const pl = 44, pr = 36, pt = 46, pb = 52;
    const X = (t) => pl + t * (W - pl - pr), Y = (t) => H - pb - g(t) * (H - pt - pb);
    { const N = 400, cum = [0]; for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + Math.hypot(X(i / N) - X((i - 1) / N), Y(i / N) - Y((i - 1) / N)));
      const tot = cum[N]; nodeT = LV.map((_, k) => { const target = tot * (0.07 + k * (0.88 / (LV.length - 1))); let j = 0; while (cum[j] < target) j++; return j / N; }); }
    const riderT = uToT(riderU), small = W < 500, r = small ? 15 : 20;
    let s = '';
    for (let x = 0; x <= W; x += 20) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${x % 100 ? 'var(--grid)' : 'var(--grid2)'}" stroke-width="1"/>`;
    for (let y = H; y >= 0; y -= 20) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${(H - y) % 100 ? 'var(--grid)' : 'var(--grid2)'}" stroke-width="1"/>`;
    const reach = nodeT[Math.min(prog.unlocked, LV.length) - 1];
    let area = `M${X(0)},${H - pb}`;
    for (let i = 0; i <= 80; i++) { const t = reach * i / 80; area += `L${X(t).toFixed(1)},${Y(t).toFixed(1)}`; }
    area += `L${X(reach)},${H - pb}Z`;
    s += `<path d="${area}" fill="var(--leaf)" opacity=".16"/>`;
    s += `<line x1="${pl}" y1="${H - pb}" x2="${W - 12}" y2="${H - pb}" stroke="var(--ink)" stroke-width="2"/><path d="M${W - 12},${H - pb} l-9,-5 v10z" fill="var(--ink)"/>`;
    s += `<line x1="${pl}" y1="${H - pb}" x2="${pl}" y2="14" stroke="var(--ink)" stroke-width="2"/><path d="M${pl},14 l-5,9 h10z" fill="var(--ink)"/>`;
    s += `<text x="${W - 16}" y="${H - pb + 22}" text-anchor="end" font-style="italic" font-size="16" fill="var(--ink)">x</text><text x="${pl - 14}" y="24" font-style="italic" font-size="16" fill="var(--ink)">y</text>`;
    let d = '';
    for (let i = 0; i <= 160; i++) { const t = i / 160; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(t).toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`;
    // badge flag at the summit end of the curve
    const fx = X(0.985), fy = Y(0.985);
    s += `<g transform="translate(${fx.toFixed(1)},${fy.toFixed(1)})"><line x1="0" y1="0" x2="0" y2="-34" stroke="var(--ink)" stroke-width="3"/><path d="M0,-34 l20,7 -20,7z" fill="${prog.badge ? TIERS[prog.badge.tier].fill : 'var(--locked)'}" stroke="var(--ink)" stroke-width="2"/></g>`;
    const rx = X(riderT), ry = Y(riderT);
    const ang = Math.atan2(-(H - pt - pb) * gp(riderT), W - pl - pr);
    const len = Math.min(240, W * 0.32), cx = Math.cos(ang) * len / 2, cy = Math.sin(ang) * len / 2;
    s += `<line x1="${rx - cx}" y1="${ry - cy}" x2="${rx + cx}" y2="${ry + cy}" stroke="var(--pencil)" stroke-width="3" stroke-linecap="round"/>`;
    const wide = W >= 560;
    LV.forEach((l, i) => {
      const x = X(nodeT[i]), y = Y(nodeT[i]);
      const b = prog.best[l.id], locked = i >= prog.unlocked, cleared = b && b.stars > 0;
      const fill = locked ? 'var(--locked)' : cleared ? 'var(--leaf)' : 'var(--card)';
      const ring = i === sel ? `<circle r="${r + 7}" fill="none" stroke="var(--hi)" stroke-width="5"/>` : '';
      let stars = '';
      if (cleared) for (let k = 0; k < 3; k++) stars += `<path transform="translate(${(k - 1) * 13},${-r - 13}) scale(.5)" d="M0,-10 L2.9,-4 9.5,-3.1 4.7,1.5 5.9,8 0,4.9 -5.9,8 -4.7,1.5 -9.5,-3.1 -2.9,-4Z" fill="${k < b.stars ? 'var(--hi)' : 'none'}" stroke="var(--ink)" stroke-width="2"/>`;
      const label = wide ? `<text y="${i % 2 ? -r - (cleared ? 30 : 12) : r + 22}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" class="nl">${esc(l.tag)}</text>` : '';
      s += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})" data-i="${i}" tabindex="0" role="button" aria-label="${esc(l.name)}${locked ? ' (locked)' : ''}" style="cursor:pointer">${ring}<circle r="${r}" fill="${fill}" stroke="var(--ink)" stroke-width="3" ${locked ? 'stroke-dasharray="4 4"' : ''}/><text y="6" text-anchor="middle" font-size="${small ? 14 : 17}" font-weight="700" font-family="Fredoka,sans-serif" fill="${cleared ? 'var(--card)' : 'var(--ink)'}">${i + 1}</text>${stars}${label}</g>`;
    });
    const nx = Math.sin(ang) * 30, ny = -Math.cos(ang) * 30;
    s += `<g transform="translate(${(rx + nx).toFixed(1)},${(ry + ny).toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)})" pointer-events="none">
      <rect x="-19" y="-14" width="38" height="18" rx="6" fill="var(--hi)" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M-6,-14 v-8 h12 v8" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>
      <circle cx="-10" cy="7" r="5" fill="var(--ink)"/><circle cx="10" cy="7" r="5" fill="var(--ink)"/>
      <text x="0" y="0" text-anchor="middle" font-size="11" font-weight="700" fill="#10281c" font-style="italic">f′</text></g>`;
    mapsvg.innerHTML = `<style>.nl{paint-order:stroke;stroke:var(--paper);stroke-width:5px}</style>` + s;
  }

  function moveRider(to) {
    const from = riderU, t0 = performance.now(), dur = reduced ? 0 : 650;
    const step = (now) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      riderU = from + (to - from) * (1 - Math.pow(1 - k, 3));
      drawMap();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function selectLevel(i) { sel = i; renderCard(); moveRider(i); }

  function renderCard() {
    const l = LV[sel], b = prog.best[l.id], locked = sel >= prog.unlocked;
    const prev = LV[sel - 1];
    const timed = prog.settings.timed || l.id === 'final';
    $('levelcard').innerHTML = `
      <span class="tag">Stop ${sel + 1}: ${esc(l.tag)}</span>
      <h2>${esc(l.name)}</h2>
      <p>${esc(l.blurb)}</p>
      <ul class="notes">${l.notes.map((n) => `<li>${T(n)}</li>`).join('')}</ul>
      <div class="best"><span class="starrow">${[0, 1, 2].map((k) => starSvg(b && k < b.stars)).join('')}</span><span>${b ? `Best: ${b.score.toLocaleString()} pts` : 'Not played yet'}</span><span class="mode">${timed ? 'Timed' : 'Untimed'}</span></div>
      <div class="cardbtns">${locked ? `<button class="primary" type="button" disabled>Locked: clear ${esc(prev.name)} first</button>`
        : prog.read[l.id] ? `<button class="primary" id="playBtn" type="button">${b ? 'Play again' : `Play ${l.n} questions`}</button><button class="ghost" id="lessonBtn" type="button">Review lesson</button>`
        : `<button class="primary" id="lessonBtn" type="button">Start the lesson</button><span class="small">Read the lesson, then the game begins.</span>`}</div>`;
    if ($('playBtn')) $('playBtn').onclick = () => start(sel);
    if ($('lessonBtn')) $('lessonBtn').onclick = () => openLesson(sel);
  }

  mapsvg.addEventListener('click', (e) => { const n = e.target.closest('[data-i]'); if (n) selectLevel(+n.dataset.i); });
  mapsvg.addEventListener('keydown', (e) => { const n = e.target.closest('[data-i]'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectLevel(+n.dataset.i); } });
  const mapRO = new ResizeObserver(() => drawMap()); mapRO.observe(mapsvg);

  // ---------- question graph ----------
  const qsvg = $('qsvg');
  function drawGraph() {
    const q = st && st.qs[st.i]; if (!q || !q.graph) return;
    const G = q.graph, W = qsvg.clientWidth, H = qsvg.clientHeight; if (!W || !H) return;
    const pl = 14, pr = 14, pt = 14, pb = 14;
    const N = 240, xs = [], ys = [];
    for (let i = 0; i <= N; i++) { const x = G.xmin + (G.xmax - G.xmin) * i / N; xs.push(x); ys.push(G.f(x)); }
    const extra = [0].concat((G.holes || []).map((h) => h[1]), (G.dots || []).map((h) => h[1]));
    let ymin = Math.max(-8, Math.min(...ys, ...extra)), ymax = Math.min(9, Math.max(...ys, ...extra));
    const padY = (ymax - ymin) * 0.12 || 1; ymin -= padY; ymax += padY;
    const sx = (x) => pl + (x - G.xmin) / (G.xmax - G.xmin) * (W - pl - pr);
    const sy = (y) => pt + (ymax - y) / (ymax - ymin) * (H - pt - pb);
    let s = `<defs><clipPath id="qclip"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>`;
    const ystep = Math.max(1, Math.ceil((ymax - ymin) / 9));
    for (let x = Math.ceil(G.xmin); x <= G.xmax; x++) s += `<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}" stroke="var(--grid2)" stroke-width="1"/>`;
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax; y += ystep) s += `<line x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}" stroke="var(--grid2)" stroke-width="1"/>`;
    const y0 = sy(0), x0 = sx(0);
    if (G.shade) {
      const [a, b] = G.shade; let p = `M${sx(a)},${y0}`;
      for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; p += `L${sx(x).toFixed(1)},${sy(G.f(x)).toFixed(1)}`; }
      s += `<path d="${p}L${sx(b)},${y0}Z" fill="var(--leaf)" opacity=".35"/>`;
    }
    s += `<line x1="0" y1="${y0}" x2="${W}" y2="${y0}" stroke="var(--ink)" stroke-width="2"/>`;
    if (x0 >= 0 && x0 <= W) s += `<line x1="${x0}" y1="0" x2="${x0}" y2="${H}" stroke="var(--ink)" stroke-width="2"/>`;
    const every = W < 420 ? 2 : 1;
    for (let x = Math.ceil(G.xmin); x <= G.xmax; x++) if (x && x % every === 0) s += `<text x="${sx(x)}" y="${y0 + 17}" text-anchor="middle" font-size="13" fill="var(--muted)" class="gl">${x}</text>`;
    for (let y = Math.ceil(ymin / ystep) * ystep; y <= ymax; y += ystep) if (y && x0 >= 0 && x0 <= W) s += `<text x="${x0 - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="13" fill="var(--muted)" class="gl">${y}</text>`;
    let d = ''; xs.forEach((x, i) => { d += (i ? 'L' : 'M') + sx(x).toFixed(1) + ',' + sy(ys[i]).toFixed(1); });
    s += `<g clip-path="url(#qclip)"><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`;
    if (G.tangent) {
      const m = +$('slope').value, px = G.point, py = G.f(px);
      s += `<line x1="${sx(G.xmin)}" y1="${sy(py + m * (G.xmin - px))}" x2="${sx(G.xmax)}" y2="${sy(py + m * (G.xmax - px))}" stroke="var(--pencil)" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    s += '</g>';
    (G.holes || []).forEach(([x, y]) => { s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="6.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>`; });
    (G.dots || []).forEach(([x, y]) => { s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="6.5" fill="var(--ink)"/>`; });
    if (G.point !== undefined) s += `<circle cx="${sx(G.point)}" cy="${sy(G.f(G.point))}" r="8" fill="var(--hi)" stroke="var(--ink)" stroke-width="3"/>`;
    qsvg.innerHTML = `<style>.gl{paint-order:stroke;stroke:var(--paper);stroke-width:4px}</style>` + s;
  }
  const qRO = new ResizeObserver(() => drawGraph()); qRO.observe(qsvg);

  // ---------- screens ----------
  const SCREENS = ['welcome', 'map', 'learn', 'play', 'done', 'badges'];
  function show(id) { for (const s of SCREENS) $(s).hidden = s !== id; window.scrollTo(0, 0); if (id === 'map') drawMap(); }

  // ---------- lessons ----------
  function openLesson(i) {
    const l = LV[i], ls = window.LESSONS[l.id];
    $('learnName').textContent = `Lesson: ${l.name}`;
    $('lesson').innerHTML = `
      <header class="card lhead">
        <span class="tag">Stop ${i + 1}: ${esc(l.tag)}</span>
        <h2>${esc(l.name)}: the lesson</h2>
        <p class="lintro">${T(ls.intro)}</p>
        <div class="ref"><b>Read more in Stewart</b>, <i>Calculus</i>, 9th edition (Stewart, Clegg and Watson):<ul>${ls.ref.map((r) => `<li>Section ${esc(r)}</li>`).join('')}</ul></div>
      </header>
      ${ls.blocks.map((bk) => `<section class="card lsec"><h3>${esc(bk.h)}</h3>${T(bk.html)}</section>`).join('')}
      <section class="card lsec"><h3>Key rules</h3><div class="rules">${ls.rules.map(([n, t]) => `<div class="rule"><p>${esc(n)}</p><div class="rmath">${M(t, true)}</div></div>`).join('')}</div></section>
      <section class="card lsec"><h3>Worked examples</h3><p class="small">Try each one yourself before opening the solution.</p>
        ${ls.examples.map((ex, k) => `<div class="ex"><p><b>Example ${k + 1}.</b> ${T(ex.q)}</p><details><summary>Show solution</summary><ol>${ex.steps.map((s) => `<li>${T(s)}</li>`).join('')}</ol></details></div>`).join('')}
      </section>
      <section class="card lsec warn"><h3>Watch out for</h3><ul>${ls.mistakes.map((m) => `<li>${T(m)}</li>`).join('')}</ul></section>
      <div class="lgo"><button class="primary big" id="lessonGo" type="button">I'm ready: start the game</button><span class="small">${l.n} questions, three hearts, hints available${prog.settings.timed || l.id === 'final' ? ', timed' : ''}.</span></div>`;
    $('lessonGo').onclick = () => { prog.read[l.id] = true; save(); start(i); };
    show('learn');
  }
  $('learnBack').onclick = () => goMap();

  // ---------- timer ----------
  let tick = null;
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }
  function startTimer() {
    stopTimer();
    const q = st.qs[st.i];
    st.t0 = performance.now();
    st.limit = st.timed ? (q.graph ? 90 : 60) : 0;
    $('tbar').className = 'tbar ' + (st.limit ? 'timed' : 'speed');
    const upd = () => {
      if (!st || st.answered) { stopTimer(); return; }
      const el = (performance.now() - st.t0) / 1000;
      if (st.limit) {
        const left = Math.max(0, st.limit - el);
        $('tfill').style.width = (left / st.limit * 100) + '%';
        $('tleft').textContent = `${Math.ceil(left)} s left` + (el <= 30 && !st.hintUsed ? `, speed bonus +${el <= 15 ? 50 : 25}` : '');
        $('tbar').classList.toggle('low', left <= 10);
        if (left <= 0) { stopTimer(); answer(-1, NaN, true); }
      } else {
        const sb = st.hintUsed ? 0 : el <= 15 ? 50 : el <= 30 ? 25 : 0;
        $('tfill').style.width = Math.max(0, (30 - el) / 30 * 100) + '%';
        $('tleft').textContent = sb ? `Speed bonus +${sb}` : 'No time limit: take your time';
        if (el > 30) stopTimer();
      }
    };
    upd(); tick = setInterval(upd, 250);
  }

  // ---------- play loop ----------
  function start(i) {
    const l = LV[i];
    countPlay(l);
    st = { li: i, qs: buildRound(l), i: 0, hearts: 3, score: 0, streak: 0, correct: 0, marks: [], missed: [], answered: false,
      hints: 0, speedCount: 0, timed: !!(prog.settings.timed || l.id === 'final'), newAch: [] };
    $('hudName').textContent = l.name + (st.timed ? ' (timed)' : '');
    show('play'); renderQ();
  }

  function renderHud() {
    $('hearts').innerHTML = [0, 1, 2].map((k) => heartSvg(k < st.hearts)).join('');
    $('hudScore').textContent = st.score.toLocaleString();
    $('hudStreak').textContent = st.streak >= 2 ? `${st.streak} in a row` : '';
    $('track').innerHTML = st.qs.map((_, k) => `<i class="${st.marks[k] || (k === st.i ? 'now' : '')}"></i>`).join('');
  }

  function renderQ() {
    const q = st.qs[st.i]; st.answered = false; st.hintUsed = false;
    $('hintBtn').hidden = !q.hint; $('hintBtn').disabled = false; $('hintBtn').textContent = 'Hint (half points)';
    $('hintBox').hidden = true; $('hintBox').innerHTML = q.hint ? '<b>Hint:</b> ' + T(q.hint) : '';
    $('qnum').textContent = `Question ${st.i + 1} of ${st.qs.length}`;
    $('prompt').innerHTML = T(q.prompt);
    $('feedback').hidden = true;
    $('qfig').hidden = !q.graph;
    const slope = q.kind === 'slope';
    $('slopectl').hidden = !slope; $('choices').hidden = slope;
    if (slope) { $('slope').value = 0; $('slope').disabled = false; $('slopeCheck').disabled = false; $('slopeOut').textContent = 'm = 0.0'; }
    else $('choices').innerHTML = q.choices.map((c, k) => `<button class="choice" type="button" data-k="${k}"><span class="key">${k + 1}</span><span>${M(c)}</span></button>`).join('');
    renderHud(); drawGraph(); startTimer();
  }

  function answer(pickK, slopeVal, timedOut) {
    if (!st || st.answered) return; st.answered = true; stopTimer();
    const q = st.qs[st.i];
    const el = (performance.now() - st.t0) / 1000;
    const ok = !timedOut && (q.kind === 'slope' ? Math.abs(slopeVal - q.answer) <= 0.3 + 1e-9 : pickK === q.answer);
    let gained = 0, speed = 0;
    if (ok) {
      gained = 100 + Math.min(st.streak, 4) * 25;
      if (st.hintUsed) gained = Math.round(gained / 2);
      else { speed = el <= 15 ? 50 : el <= 30 ? 25 : 0; if (speed) st.speedCount++; }
      gained += speed; st.score += gained; st.streak++; st.correct++; st.marks[st.i] = 'ok';
      sfx('ok');
      if (st.streak >= 5) unlock('streak5');
      if (q.kind === 'slope' && Math.abs(slopeVal - q.answer) <= 0.1 + 1e-9) unlock('tangent');
    } else { st.hearts--; st.streak = 0; st.marks[st.i] = 'no'; st.missed.push(q); sfx('bad'); }
    if (q.kind === 'slope') { $('slope').disabled = true; $('slopeCheck').disabled = true; }
    else document.querySelectorAll('.choice').forEach((b) => {
      const k = +b.dataset.k; b.disabled = true;
      if (k === q.answer) b.classList.add('right'); else if (k === pickK) b.classList.add('wrong');
    });
    $('hintBtn').disabled = true;
    const fb = $('feedback'); fb.classList.toggle('bad', !ok);
    let ansLine = '';
    if (!ok && q.kind === 'slope') ansLine = timedOut ? `The tangent slope is $${q.answer}$. ` : `The tangent slope is $${q.answer}$; you set $${slopeVal.toFixed(1)}$. `;
    const lost = st.hearts > 0 ? 'one heart lost' : 'out of hearts';
    $('verdict').textContent = ok ? `Correct${st.hintUsed ? ' with a hint' : ''}, +${gained} pts${speed ? ` (includes +${speed} speed bonus)` : ''}` : timedOut ? `Time's up, ${lost}` : st.hearts > 0 ? 'Not quite, one heart lost' : 'Not quite, out of hearts';
    $('explain').innerHTML = T(ansLine + q.explain);
    const last = st.i === st.qs.length - 1 || st.hearts === 0;
    $('next').textContent = last ? 'See results' : 'Next question';
    fb.hidden = false; renderHud();
    $('next').focus({ preventScroll: true });
    fb.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }

  $('choices').addEventListener('click', (e) => { const b = e.target.closest('.choice'); if (b) answer(+b.dataset.k); });
  $('slope').addEventListener('input', () => { $('slopeOut').textContent = 'm = ' + (+$('slope').value).toFixed(1); drawGraph(); });
  $('hintBtn').onclick = () => { if (!st || st.answered) return; st.hintUsed = true; st.hints++; $('hintBox').hidden = false; $('hintBtn').disabled = true; $('hintBtn').textContent = 'Hint shown'; };
  $('slopeCheck').onclick = () => answer(null, +$('slope').value);
  $('next').onclick = () => {
    if (st.i === st.qs.length - 1 || st.hearts === 0) finish();
    else { st.i++; renderQ(); window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }
  };
  $('quit').onclick = () => { stopTimer(); st = null; goMap(); };

  document.addEventListener('keydown', (e) => {
    if ($('play').hidden || !st || e.target.tagName === 'INPUT' || e.target.closest('#calc')) return;
    const q = st.qs[st.i];
    if (!st.answered && q.kind === 'mc' && /^[1-4]$/.test(e.key)) answer(+e.key - 1);
    else if (!st.answered && (e.key === 'h' || e.key === 'H') && q.hint) $('hintBtn').click();
    else if (st.answered && e.key === 'Enter' && e.target.tagName !== 'BUTTON') $('next').click();
  });

  function finish() {
    stopTimer();
    const l = LV[st.li], n = st.qs.length;
    const passed = st.hearts > 0 && st.correct >= Math.ceil(0.6 * n);
    const stars = !passed ? 0 : st.correct === n ? 3 : st.correct >= Math.ceil(0.7 * n) ? 2 : 1;
    const b = prog.best[l.id] || { score: 0, stars: 0 };
    prog.best[l.id] = { score: Math.max(b.score, st.score), stars: Math.max(b.stars, stars) };
    if (passed) prog.unlocked = Math.max(prog.unlocked, Math.min(st.li + 2, LV.length));
    save(); updateTotals();
    // achievements
    if (passed) unlock('first');
    if (stars === 3) unlock('perfect');
    if (passed && st.hints === 0) unlock('nohint');
    if (passed && st.hearts === 1) unlock('comeback');
    if (st.speedCount >= 5) unlock('speedy');
    if (passed && st.timed) unlock('clock');
    if (passed && l.id === 'final') unlock('summit');
    if (totals().stars === LV.length * 3) unlock('allstars');
    const newBadge = checkBadge();
    if (newBadge) gcCount('/badges', 'Badge earned: ' + prog.badge.tier);

    const answered = st.marks.filter(Boolean).length;
    $('rName').textContent = `Stop ${st.li + 1}: ${l.name}`;
    $('rTitle').textContent = newBadge && passed ? `${TIERS[prog.badge.tier].label} badge earned` : passed ? (st.li === LV.length - 1 ? 'Summit reached' : stars === 3 ? 'Perfect run' : 'Stop cleared') : st.hearts === 0 ? 'Out of hearts' : 'Almost there';
    $('rLine').textContent = `${st.correct} of ${answered} correct, ${st.score.toLocaleString()} points.` + (passed ? '' : ` You need ${Math.ceil(0.6 * n)} correct with a heart left to clear this stop.`);
    $('rStars').innerHTML = [0, 1, 2].map((k) => starSvg(k < stars)).join('');
    const t = totals();
    let extra = '';
    if (newBadge) extra += `<p class="bannerline">You cleared every stop of Tangentopia. Your <b>${TIERS[prog.badge.tier].label}</b> badge is ready.</p>`;
    else if (passed && t.cleared < LV.length) extra += `<p class="small">${t.cleared} of 7 stops cleared. Clear them all to earn your Tangentopia badge.</p>`;
    if (st.newAch.length) extra += `<div class="newach">${st.newAch.map((a) => `<span class="achpill"><span class="aicon">${esc(a.icon)}</span>${esc(a.name)}</span>`).join('')}</div>`;
    $('rExtra').innerHTML = extra;
    const nextL = LV[st.li + 1];
    $('rNext').hidden = !(passed && nextL);
    if (nextL) $('rNext').textContent = `Next stop: ${nextL.name}`;
    $('rBadge').hidden = !prog.badge;
    $('rBadge').className = newBadge ? 'primary' : 'ghost';
    $('review').innerHTML = st.missed.length
      ? `<div class="review"><h3>Review what you missed</h3>${st.missed.map((q) => `<div class="miss"><p>${T(q.prompt)}</p><p><b>Answer:</b> ${M(q.review)}</p><p>${T(q.explain)}</p></div>`).join('')}</div>`
      : '<p>No misses. Clean run.</p>';
    show('done');
    if (passed) { confetti(); sfx('win'); }
  }

  $('rNext').onclick = () => { const i = st.li + 1; sel = i; riderU = i; if (prog.read[LV[i].id]) start(i); else openLesson(i); };
  $('rRetry').onclick = () => start(st.li);
  $('rMap').onclick = () => goMap();
  $('rBadge').onclick = () => openBadges();

  function goMap() {
    stopTimer();
    sel = Math.min(sel, LV.length - 1);
    if (st && st.li + 1 < prog.unlocked && prog.best[LV[st.li].id] && prog.best[LV[st.li].id].stars > 0 && st.li + 1 < LV.length) sel = st.li + 1;
    show('map'); renderCard(); moveRider(sel);
  }

  // ---------- anonymous play counter (GoatCounter; no names, no cookies) ----------
  const CFG = window.TANGENTOPIA_CONFIG || {};
  const GC = String(CFG.goatcounter || '').trim().replace(/[^a-z0-9-]/gi, '');
  if (GC) {
    const sc = document.createElement('script');
    sc.async = true; sc.src = 'https://gc.zgo.at/count.js';
    sc.setAttribute('data-goatcounter', `https://${GC}.goatcounter.com/count`);
    document.head.appendChild(sc);
  }
  function gcCount(path, title) {
    if (!GC) return;
    let tries = 0;
    const go = () => {
      if (window.goatcounter && window.goatcounter.count) { try { window.goatcounter.count({ path, title }); } catch (e) { /* ignore */ } }
      else if (tries++ < 20) setTimeout(go, 500);
    };
    go();
  }
  function countPlay(l) {
    if (!prog.counted) { prog.counted = true; save(); gcCount('/players', 'New player'); }
    gcCount('/plays', 'Stop started: ' + l.name);
  }
  function loadPlayCount() {
    if (!GC || !window.fetch) return;
    fetch(`https://${GC}.goatcounter.com/counter/${encodeURIComponent('/players')}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j || !j.count) return;
        const n = String(j.count).trim();
        const txt = `${n} ${n === '1' ? 'person has' : 'people have'} played Tangentopia so far.`;
        $('playCount').textContent = txt; $('playCount').hidden = false;
        $('playCount2').textContent = txt; $('playCount2').hidden = false;
        $('statsLine').textContent = `${n} players so far. For daily visits, stops played and badges earned, open your dashboard at ${GC}.goatcounter.com.`;
      })
      .catch(() => { /* counter not enabled */ });
  }

  // ---------- teacher tools (only with #teacher or ?teacher in the address, plus PIN) ----------
  const teacherLink = () => /(^|[?&#])teacher\b/i.test(location.search + location.hash);
  const sha = async (s) => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  };
  let teacherOk = false;
  try { teacherOk = sessionStorage.getItem('tg-teacher') === '1'; } catch (e) { /* ignore */ }
  function renderTeacher() {
    const on = teacherLink();
    $('teacherBox').hidden = !on;
    $('pinForm').hidden = teacherOk;
    $('teacherTools').hidden = !teacherOk;
    if (GC && teacherOk && $('statsLine').textContent.startsWith('The anonymous')) $('statsLine').textContent = `Open your dashboard at ${GC}.goatcounter.com to see visits, players, stops played and badges earned.`;
  }
  window.addEventListener('hashchange', renderTeacher);
  $('pinForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!window.crypto || !crypto.subtle) { $('pinOut').textContent = 'This browser cannot check the PIN here. Open the game from its https:// address.'; return; }
    const h = await sha('tangentopia:' + $('pinIn').value);
    if (h === CFG.teacherPinHash) { teacherOk = true; try { sessionStorage.setItem('tg-teacher', '1'); } catch (err) { /* ignore */ } $('pinIn').value = ''; renderTeacher(); }
    else $('pinOut').textContent = 'That PIN is not right.';
  });
  $('newPin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pin = $('newPinIn').value;
    if (pin.length < 6) { $('newPinOut').hidden = false; $('newPinOut').textContent = 'Use at least 6 characters.'; return; }
    const h = await sha('tangentopia:' + pin);
    $('newPinOut').hidden = false; $('newPinOut').textContent = `  teacherPinHash: '${h}'`;
  });
  $('teacherOut').onclick = () => { teacherOk = false; try { sessionStorage.removeItem('tg-teacher'); } catch (e) { /* ignore */ } renderTeacher(); };
  $('unlockAll').onclick = () => { prog.unlocked = LV.length; save(); renderCard(); drawMap(); };
  $('resetAll').onclick = () => {
    const keep = { name: prog.name, settings: prog.settings, started: true };
    prog = Object.assign(fresh(), keep); save(); sel = 0; riderU = 0; updateTotals(); renderCard(); drawMap();
  };
  $('verify').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = badgeCode($('vName').value, +$('vStars').value, +$('vScore').value);
    const given = $('vCode').value.trim().toUpperCase();
    $('vOut').textContent = !given ? 'Enter the code shown on the badge.' : given === code ? 'Code matches. This badge was produced by Tangentopia with these numbers.' : 'Code does not match. The name, stars or points may have been changed.';
  });

  // ---------- boot ----------
  updateTotals(); renderTeacher(); loadPlayCount();
  if (prog.started) { show('map'); renderCard(); } else { renderCard(); openWelcome(); }
}

/* Tangentopia calculator: a small scientific calculator on every question.
   It parses the expression itself (no eval). Angles are in radians. */
(function () {
  const $ = (id) => document.getElementById(id);
  const CFG = window.TANGENTOPIA_CONFIG || {};
  const btn = $('calcBtn'), box = $('calc'), inp = $('calcIn'), out = $('calcOut');
  if (!btn || !box) return;
  if (CFG.calculator === false) { btn.hidden = true; return; }
  const KEY = 'tangentopia.calc';
  let ans = 0;

  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
    sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x), cot: (x) => 1 / Math.tan(x),
    ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp };
  function tokenize(s) {
    s = s.replace(/[×·*]/g, '*').replace(/[÷/]/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/\*\*/g, '^');
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (num) { t.push({ n: parseFloat(num[0]) }); i += num[0].length; continue; }
      const id = /^[a-z]+/i.exec(s.slice(i));
      if (id) {
        let w = id[0].toLowerCase(); i += w.length;
        // split runs like "pie" or "2pix" into known names
        while (w) {
          const m = /^(asin|acos|atan|sqrt|sin|cos|tan|sec|csc|cot|abs|exp|log|ln|ans|pi|e)/.exec(w);
          if (!m) throw new Error('name');
          t.push({ id: m[0] }); w = w.slice(m[0].length);
        }
        continue;
      }
      if ('+-*/^()!'.includes(c)) { t.push({ op: c }); i++; continue; }
      throw new Error('char');
    }
    return t;
  }
  function evaluate(s) {
    const t = tokenize(s); let p = 0;
    const peek = () => t[p], isOp = (o) => t[p] && t[p].op === o;
    const startsValue = (k) => k && (k.n !== undefined || k.id || k.op === '(');
    function expr() {
      let v = term();
      while (isOp('+') || isOp('-')) { const o = t[p++].op; const r = term(); v = o === '+' ? v + r : v - r; }
      return v;
    }
    function term() {
      let v = unary();
      for (;;) {
        if (isOp('*')) { p++; v *= unary(); }
        else if (isOp('/')) { p++; v /= unary(); }
        else if (startsValue(peek())) v *= unary(); // implicit: 2pi, 3(4), 2sin(1)
        else return v;
      }
    }
    function unary() {
      if (isOp('-')) { p++; return -unary(); }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      let v = postfix();
      if (isOp('^')) { p++; v = Math.pow(v, unary()); }
      return v;
    }
    function postfix() {
      let v = primary();
      while (isOp('!')) { p++; if (v < 0 || v > 170 || v % 1) throw new Error('fact'); let f = 1; for (let k = 2; k <= v; k++) f *= k; v = f; }
      return v;
    }
    function primary() {
      const k = t[p++];
      if (!k) throw new Error('end');
      if (k.n !== undefined) return k.n;
      if (k.op === '(') { const v = expr(); if (isOp(')')) p++; return v; } // a missing ")" is forgiven
      if (k.id === 'pi') return Math.PI;
      if (k.id === 'e') return Math.E;
      if (k.id === 'ans') return ans;
      if (FN[k.id]) {
        // sin^2(x) means (sin x)^2
        if (isOp('^')) { p++; const n = unary(); return Math.pow(FN[k.id](power()), n); }
        return FN[k.id](power());
      }
      throw new Error('token');
    }
    const v = expr();
    if (p < t.length) throw new Error('extra');
    return v;
  }
  function fmt(v) {
    if (!isFinite(v)) return isNaN(v) ? 'undefined' : (v > 0 ? '∞' : '−∞');
    if (Math.abs(v) < 1e-12) return '0';
    const a = Math.abs(v);
    if (a >= 1e12 || a < 1e-6) return v.toExponential(6).replace(/\.?0+e/, 'e');
    return String(Number(v.toPrecision(10))).replace('-', '−');
  }
  function run() {
    const s = inp.value.trim(); if (!s) return;
    try { const v = evaluate(s); ans = v; out.textContent = '= ' + fmt(v); out.classList.remove('err'); }
    catch (e) { out.textContent = 'Check the expression'; out.classList.add('err'); }
  }
  function insert(txt) {
    const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
    // after "=", typing an operator continues from the answer
    if (out.textContent.startsWith('=') && document.activeElement !== inp && a === inp.value.length && /^[+×÷−^]/.test(txt) && inp.dataset.done === '1') { inp.value = 'Ans'; }
    else if (inp.dataset.done === '1' && /^[0-9.(πe√slct]/.test(txt)) { inp.value = ''; }
    inp.dataset.done = '';
    const v = inp.value, s0 = Math.min(a, v.length), s1 = Math.min(b, v.length);
    inp.value = v.slice(0, s0) + txt + v.slice(s1);
    const c = s0 + txt.length; try { inp.setSelectionRange(c, c); } catch (e) { /* ignore */ }
  }
  function setOpen(open) {
    box.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('on', open);
    try { localStorage.setItem(KEY, open ? '1' : ''); } catch (e) { /* ignore */ }
  }
  btn.addEventListener('click', () => { setOpen(box.hidden); if (!box.hidden && matchMedia('(pointer: fine)').matches) inp.focus(); });
  $('calcClose').addEventListener('click', () => setOpen(false));
  $('calcKeys').addEventListener('click', (e) => {
    const k = e.target.closest('button'); if (!k) return;
    const act = k.dataset.act;
    if (act === 'eq') { run(); inp.dataset.done = '1'; inp.setSelectionRange(inp.value.length, inp.value.length); return; }
    if (act === 'clear') { inp.value = ''; out.innerHTML = '&nbsp;'; out.classList.remove('err'); inp.dataset.done = ''; return; }
    if (act === 'back') {
      const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
      if (a !== b) inp.value = inp.value.slice(0, a) + inp.value.slice(b);
      else if (a > 0) { inp.value = inp.value.slice(0, a - 1) + inp.value.slice(a); try { inp.setSelectionRange(a - 1, a - 1); } catch (er) { /* ignore */ } }
      inp.dataset.done = ''; return;
    }
    insert(k.dataset.in);
  });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); run(); inp.dataset.done = ''; }
    else if (e.key === 'Escape') setOpen(false);
  });
  inp.addEventListener('input', () => { inp.dataset.done = ''; });
  let saved = ''; try { saved = localStorage.getItem(KEY) || ''; } catch (e) { /* ignore */ }
  setOpen(saved === '1');
  window.TangentopiaCalc = { evaluate, fmt };
})();
