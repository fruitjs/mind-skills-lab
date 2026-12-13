// Site mode: 'therapy' (default) or 'education'. Changes framing text across the site.
const MODE = (() => { try { return localStorage.getItem('site-mode') === 'education' ? 'education' : 'therapy'; } catch { return 'therapy'; } })();
document.documentElement.setAttribute('data-mode', MODE);
const modeText = (therapy, education) => (MODE === 'education' ? education : therapy);

// Shared header, safety notice and footer for every page.
(function () {
  // Menu → submenu: group → page → activity (tab) on that page.
  const NAVICONS = {"🗂️": "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><path d=\"M8 13h8M8 16.5h5\"/>", "📋": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"m8.5 11 1.5 1.5 3-3M8.5 16.5h7\"/>", "🏠": "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M10 21v-6h4v6\"/>", "🩺": "<path d=\"M6 3v6a6 6 0 0 0 12 0V3\"/><path d=\"M12 15v2a4 4 0 0 0 8 0v-3\"/><circle cx=\"20\" cy=\"12\" r=\"2\"/>", "🧭": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>", "💭": "<path d=\"M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z\"/>", "🌊": "<path d=\"M2 8c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2\"/><path d=\"M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2\"/><path d=\"M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2\"/>", "🤝": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7\"/><path d=\"M18 14a6.5 6.5 0 0 1 3.5 6\"/>", "🪜": "<path d=\"M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10\"/>", "🍃": "<path d=\"M5 19c0-9 6-14 15-15-1 9-6 15-15 15z\"/><path d=\"M5 19 14 10\"/>", "📖": "<path d=\"M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z\"/><path d=\"M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z\"/>", "🧠": "<path d=\"M9.5 3A3 3 0 0 0 6.5 6 3 3 0 0 0 4 9a3 3 0 0 0 .5 5A3 3 0 0 0 7 19a2.5 2.5 0 0 0 5 0V5a2 2 0 0 0-2.5-2z\"/><path d=\"M14.5 3a3 3 0 0 1 3 3A3 3 0 0 1 20 9a3 3 0 0 1-.5 5 3 3 0 0 1-2.5 5 2.5 2.5 0 0 1-5 0\"/>", "📊": "<path d=\"M3 3v18h18\"/><path d=\"M8 17v-5M13 17V8M18 17v-8\"/>", "📈": "<path d=\"M3 17 9 11l4 4 8-8\"/><path d=\"M15 7h6v6\"/>", "✨": "<path d=\"M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"/>", "💞": "<path d=\"M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.6 12 20 12 20z\"/>", "ℹ️": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7.5v.5\"/>"};
  const navIcon = (e) => NAVICONS[e] ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${NAVICONS[e]}</svg>` : e;
  const groups = [
    ['Start', [['index.html', '🏠', 'Home'], ['foryou.html', '✨', 'For you'], ['symptoms.html', '🩺', 'Symptoms'], ['questionnaires.html', '📋', 'Questionnaires', [['p-phq', 'Depression'], ['p-gad', 'Anxiety'], ['p-hist', 'My scores']]], ['prescribe.html', '🧭', 'Find by need']]],
    ['Therapy skills', [
      ['cbt.html', '💭', 'CBT', [['p-game', 'Distortion Detective'], ['p-record', 'Thought record'], ['p-guide', 'Trap guide']]],
      ['dbt.html', '🌊', 'DBT', [['p-game', 'Skill Switchboard'], ['p-stop', 'STOP walkthrough'], ['p-tipp', 'TIPP and paced breathing']]],
      ['ipt.html', '🤝', 'IPT', [['p-game', 'Conversation Crossroads'], ['p-inv', 'My relationship map']]],
      ['couples.html', '💞', 'Couples counselling', [['p-check', 'Relationship check-ins'], ['p-talk', 'Guided conversations'], ['p-know', 'Know me better'], ['p-relay', 'Warmth relay'], ['p-ours', 'Our results']]],
      ['exposure.html', '🪜', 'Exposure & EMDR', [['p-ladder', 'Fear Ladder'], ['p-emdr', 'EMDR explained'], ['p-quiz', 'Myth or fact']]],
      ['mindfulness.html', '🍃', 'Mindfulness & ACT', [['p-breath', 'Breathing pacer'], ['p-stream', 'Leaves on a stream'], ['p-defuse', 'Unhooking from a thought'], ['p-ground', '5-4-3-2-1 grounding'], ['p-values', 'Values compass']]],
      ['story.html', '📖', 'Seven Days'],
    ]],
    ['Brain science', [
      ['brain.html', '🧠', 'Brain Lab', [['p-map', 'Brain map'], ['p-stroop', 'Stroop'], ['p-flanker', 'Flanker'], ['p-gonogo', 'Go / No-Go'], ['p-threat', 'Threat search'], ['p-orbit', 'Odd orbit'], ['p-nback', 'N-back'], ['p-span', 'Digit span'], ['p-pairs', 'Memory pairs'], ['p-trail', 'Trail Making A & B'], ['p-sort', 'Card sort switch'], ['p-rt', 'Reaction time'], ['p-screen', 'Practice screener'], ['p-workout', 'Brain Workout']]],
      ['results.html', '📊', 'Results'],
    ]],
    ['You', [['progress.html', '📈', 'My progress'], ['record.html', '🗂️', 'Record room']]],
    ['Info', [['clinicians.html', '🩺', 'For clinicians'], ['about.html', 'ℹ️', 'About']]],
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  // Embedded mode (?embed=1): the symptom pathway shows one activity inside its own page.
  // Only that activity is shown; the menu, header, notice and footer are hidden.
  const EMBED = new URLSearchParams(location.search).has('embed') && window.top !== window;
  if (EMBED) {
    document.documentElement.classList.add('embed');
    document.addEventListener('DOMContentLoaded', () => {
      const main = document.querySelector('main');
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (main && target && main.contains(target)) {
        for (let n = target; n !== main; n = n.parentElement) {
          [...n.parentElement.children].forEach((s) => { if (s !== n && s.tagName !== 'SCRIPT') s.classList.add('embed-hide'); });
        }
      } else main?.querySelector(':scope > .hero')?.classList.add('embed-hide');
    });
    // Links to other pages leave the embedded view and open in the full window.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (a && !a.getAttribute('href').startsWith('#') && !a.target) a.target = '_top';
    }, true);
  }

  const header = document.createElement('header');
  header.className = 'site';
  header.innerHTML =
    '<div class="wrap"><a class="brand" href="index.html">🌿 Mind Skills Lab</a>' +
    '<div class="theme-wrap notranslate" translate="no"><button class="cog-btn" type="button" aria-label="Settings: theme" aria-haspopup="true" aria-expanded="false" aria-controls="theme-pop" title="Settings">' +
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
    '<div class="theme-pop" id="theme-pop" hidden><div role="radiogroup" aria-label="Mode" class="mode-group"><b>Mode</b>' +
    '<label><input type="radio" name="site-mode" value="therapy"> 🩺 Therapy</label>' +
    '<label><input type="radio" name="site-mode" value="education"> 📘 Education</label>' +
    '<span class="meta">Therapy frames each exercise as therapeutic practice. Education frames it as learning about the approach.</span></div>' +
    '<div role="radiogroup" aria-label="Appearance" class="theme-group"><b>Appearance</b>' +
    [['system', '🖥️ System'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([v, l]) => `<label><input type="radio" name="theme" value="${v}"> ${l}</label>`).join('') +
    '<span class="meta">System follows your device setting.</span></div>' +
    '<label class="lang-row notranslate" translate="no"><b>Language</b><select id="langsel" aria-label="Language"></select></label>' +
    '<span class="meta" id="lang-note">Other languages use Google automatic translation, which may contain errors.</span></div></div>' +
    '</div>';
  header.querySelector('.wrap').prepend(Object.assign(document.createElement('button'), {
    className: 'menu-btn', type: 'button', innerHTML: '<span></span><span></span><span></span>',
  }));
  document.body.prepend(header);

  // Left navigation: a sidebar on desktop, a slide-in drawer on phones. The hamburger opens and closes it.
  const nav = document.createElement('nav');
  nav.id = 'main-nav'; nav.className = 'sidenav'; nav.setAttribute('aria-label', 'Main');
  const navCollapsedGroups = (() => { try { return JSON.parse(localStorage.getItem('nav-groups') || '[]'); } catch { return []; } })();
  nav.innerHTML = groups.map(([g, items], gi) => {
    const shut = navCollapsedGroups.includes(g) && !items.some(([h]) => h === here);
    return `<div class="nav-group${shut ? ' shut' : ''}"><button type="button" class="nav-head" aria-expanded="${!shut}" aria-controls="ng-${gi}">${g}<span class="caret" aria-hidden="true">▾</span></button><div class="nav-items" id="ng-${gi}">` +
      items.map(([href, ic, name, subs], ii) => {
        const cur = href === here;
        const link = `<a href="${href}"${cur ? ' aria-current="page"' : ''}><span class="nav-ic" aria-hidden="true">${navIcon(ic)}</span><span class="nav-name">${name}</span></a>`;
        if (!subs) return `<div class="nav-item">${link}</div>`;
        const id = `ns-${gi}-${ii}`;
        return `<div class="nav-item has-sub${cur ? ' open' : ''}"><div class="nav-row">${link}<button type="button" class="sub-toggle" aria-expanded="${cur}" aria-controls="${id}" aria-label="Show ${name} activities"><span aria-hidden="true">▸</span></button></div>` +
          `<div class="nav-sub" id="${id}">${subs.map(([sid, sname]) => `<a href="${href}#${sid}" data-sub="${sid}">${sname}</a>`).join('')}</div></div>`;
      }).join('') + '</div></div>';
  }).join('');
  nav.addEventListener('click', (e) => {
    const head = e.target.closest('.nav-head');
    if (head) {
      const grp = head.parentElement, shut = grp.classList.toggle('shut');
      head.setAttribute('aria-expanded', !shut);
      const name = head.firstChild.textContent;
      const list = navCollapsedGroups.filter((x) => x !== name); if (shut) list.push(name);
      navCollapsedGroups.splice(0, navCollapsedGroups.length, ...list);
      try { localStorage.setItem('nav-groups', JSON.stringify(list)); } catch {}
      return;
    }
    const tog = e.target.closest('.sub-toggle');
    if (tog) { const it = tog.closest('.nav-item'); tog.setAttribute('aria-expanded', it.classList.toggle('open')); }
  });
  const markSub = () => nav.querySelectorAll('.nav-sub a').forEach((a) => {
    const on = a.getAttribute('href').split('#')[0] === here && ('#' + a.dataset.sub === location.hash);
    if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
  window.addEventListener('hashchange', markSub);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-panel]')) setTimeout(() => {
    const b = e.target.closest('[data-panel]');
    nav.querySelectorAll('.nav-sub a').forEach((a) => { const on = a.getAttribute('href') === here + '#' + b.dataset.panel; if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  }, 0); });
  markSub();
  const scrim = document.createElement('div'); scrim.className = 'nav-scrim';
  header.after(nav, scrim);
  document.body.classList.add('has-sidenav');
  const mb = header.querySelector('.menu-btn');
  mb.setAttribute('aria-controls', 'main-nav');
  const desktop = window.matchMedia('(min-width: 861px)');
  let collapsed = false; try { collapsed = localStorage.getItem('nav-collapsed') === '1'; } catch {}
  const sync = () => {
    const open = desktop.matches ? !collapsed : nav.classList.contains('open');
    document.body.classList.toggle('nav-collapsed', desktop.matches && collapsed);
    document.body.classList.toggle('nav-drawer-open', !desktop.matches && nav.classList.contains('open'));
    mb.setAttribute('aria-expanded', open);
    mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const closeDrawer = () => { nav.classList.remove('open'); sync(); };
  mb.addEventListener('click', () => {
    if (desktop.matches) { collapsed = !collapsed; try { localStorage.setItem('nav-collapsed', collapsed ? '1' : '0'); } catch {} }
    else nav.classList.toggle('open');
    sync();
  });
  scrim.addEventListener('click', closeDrawer);
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && !desktop.matches) closeDrawer(); });
  desktop.addEventListener('change', () => { nav.classList.remove('open'); sync(); });
  sync();
  // Theme setting: system (default), light or dark.
  const cog = header.querySelector('.cog-btn'), pop = header.querySelector('.theme-pop');
  let theme = 'system'; try { theme = localStorage.getItem('theme') || 'system'; } catch {}
  const applyTheme = (t) => {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
    try { if (t === 'system') localStorage.removeItem('theme'); else localStorage.setItem('theme', t); } catch {}
  };
  // Language: English is the original. Other languages load Google Website Translator only when chosen.
  const LANGS = [['en', 'English'], ['hi', 'हिन्दी (Hindi)'], ['bn', 'বাংলা (Bengali)'], ['ta', 'தமிழ் (Tamil)'], ['te', 'తెలుగు (Telugu)'], ['mr', 'मराठी (Marathi)'], ['ur', 'اردو (Urdu)'], ['es', 'Español (Spanish)'], ['fr', 'Français (French)'], ['de', 'Deutsch (German)'], ['pt', 'Português (Portuguese)'], ['ar', 'العربية (Arabic)']];
  const langsel = pop.querySelector('#langsel');
  LANGS.forEach(([v, l]) => langsel.append(Object.assign(document.createElement('option'), { value: v, textContent: l })));
  const setTransCookie = (v) => { try { const h = location.hostname; ['', '; domain=' + h, '; domain=.' + h].forEach((d) => { document.cookie = 'googtrans=' + (v || '') + '; path=/' + d + (v ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT'); }); } catch {} };
  let lang = 'en';
  try { const q = new URLSearchParams(location.search).get('lang'); if (q && LANGS.some(([c]) => c === q)) { lang = q; localStorage.setItem('lang', q); } else lang = localStorage.getItem('lang') || 'en'; } catch {}
  if (!LANGS.some(([c]) => c === lang)) lang = 'en';
  langsel.value = lang;
  if (lang !== 'en') {
    setTransCookie('/en/' + lang);
    const holder = document.createElement('div'); holder.id = 'google_translate_element'; holder.className = 'notranslate'; holder.style.cssText = 'position:absolute;left:-9999px;top:0;height:0;overflow:hidden';
    document.body.append(holder);
    window.googleTranslateElementInit = () => { try { new google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: LANGS.slice(1).map(([c]) => c).join(','), autoDisplay: false }, 'google_translate_element'); } catch {} };
    const sc = document.createElement('script'); sc.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; sc.async = true;
    sc.onerror = () => { pop.querySelector('#lang-note').textContent = 'Translation could not load. Check your internet connection.'; };
    document.head.append(sc);
  } else setTransCookie('');
  langsel.addEventListener('change', () => {
    const c = langsel.value;
    try { localStorage.setItem('lang', c); } catch {}
    setTransCookie(c === 'en' ? '' : '/en/' + c);
    try { const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + location.hash); } catch {}
    location.reload();
  });
  pop.querySelectorAll('input[name=site-mode]').forEach((r) => { r.checked = r.value === MODE; r.addEventListener('change', () => { try { localStorage.setItem('site-mode', r.value); } catch {} location.reload(); }); });
  pop.querySelectorAll('input[name=theme]').forEach((r) => { r.checked = r.value === theme; r.addEventListener('change', () => applyTheme(r.value)); });
  const togglePop = (open) => { pop.hidden = !open; cog.setAttribute('aria-expanded', open); };
  cog.addEventListener('click', (e) => { e.stopPropagation(); togglePop(pop.hidden); if (!pop.hidden) pop.querySelector('input:checked')?.focus(); });
  document.addEventListener('click', (e) => { if (!pop.hidden && !pop.contains(e.target)) togglePop(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { togglePop(false); cog.focus(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeDrawer(); mb.focus(); } });

  const crisis = 'If you are in crisis or thinking about harming yourself, contact local emergency services or a helpline now: India Tele-MANAS <b>14416</b>, US <b>988</b>, UK Samaritans <b>116 123</b>, or find one near you at <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>.';

  const footer = document.createElement('footer');
  footer.className = 'site';
  footer.innerHTML = '<div class="wrap">' + modeText(
    'Mind Skills Lab is a free set of therapy practice exercises. Use them alongside a trained clinician. ',
    'Mind Skills Lab is a free learning resource. Content is simplified for learning, so please learn the full approach from a trained clinician. ') +
    'What you type and save stays in this browser, unless you choose to email your progress. Created by <a href="about.html">Vineet Kumar</a>. ' +
    '<a href="#" class="notice-link">Safety notice and crisis helplines</a></div>';
  document.body.append(footer);

  // Symptom pathway tracker: on a page that holds a step of the user's pathway, list every
  // step at the bottom with its status, so the other steps are one click away.
  const PATH_KEY = 'symptom-path';
  const PATH_LABEL = { done: '✓ Completed', progress: 'In progress', todo: 'Not started' };
  const readPath = () => { try { return JSON.parse(localStorage.getItem(PATH_KEY) || 'null'); } catch { return null; } };
  const pathHere = (p) => !!(p && p.sym && p.sym.length && Array.isArray(p.list) && p.list.some((s) => s.href.split('#')[0] === here));
  if (!EMBED && here !== 'symptoms.html' && pathHere(readPath())) {
    const strip = document.createElement('section');
    strip.className = 'wrap path-strip';
    strip.setAttribute('aria-label', 'Your symptom pathway');
    footer.before(strip);
    const logged = (p, s) => (s.logs || []).some((k) => { try { return JSON.parse(localStorage.getItem('brain-log-' + k) || '[]').some((e) => e.t >= p.start); } catch { return false; } });
    const drawStrip = () => {
      const p = readPath();
      if (!pathHere(p)) { strip.hidden = true; return; }
      strip.hidden = false;
      p.done = p.done || {}; p.started = p.started || {};
      const cur = p.list.find((s) => s.href === here + location.hash) || (!location.hash && p.list.find((s) => s.href.split('#')[0] === here)) || null;
      if (cur && !p.started[cur.id]) { p.started[cur.id] = Date.now(); localStorage.setItem(PATH_KEY, JSON.stringify(p)); }
      const st = (s) => (p.done[s.id] || logged(p, s) ? 'done' : p.started[s.id] ? 'progress' : 'todo');
      const n = p.list.filter((s) => st(s) === 'done').length;
      strip.innerHTML = '<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline">' +
        `<h2>Your pathway</h2><a href="symptoms.html">Back to the full pathway</a></div>` +
        `<p class="meta">${n} of ${p.list.length} steps complete</p>` +
        `<div class="progress" style="margin:4px 0 10px;height:8px"><div style="width:${p.list.length ? 100 * n / p.list.length : 0}%"></div></div><ol class="path-steps">` +
        p.list.map((s, i) => {
          const k = st(s), me = s === cur;
          const btn = logged(p, s) ? '' : `<button type="button" class="${k === 'done' ? 'ghost' : ''}" data-done="${s.id}" aria-pressed="${k === 'done'}">${k === 'done' ? '✓ Completed' : 'Mark complete'}</button>`;
          return `<li class="step${k === 'done' ? ' done' : ''}${me ? ' next' : ''}"><div class="step-num" aria-hidden="true">${k === 'done' ? '✓' : i + 1}</div>` +
            `<div class="step-body"><div class="rx-head"><a class="rx-title" href="${s.href}"${me ? ' aria-current="step"' : ''}>${s.t}</a>` +
            `<span class="chip st-${k}">${PATH_LABEL[k]}</span>${me ? '<span class="chip region">You are here</span>' : ''}${btn}</div></div></li>`;
        }).join('') + '</ol></div>';
    };
    strip.addEventListener('click', (e) => {
      const b = e.target.closest('[data-done]');
      if (!b) return;
      const p = readPath(); p.done = p.done || {};
      if (p.done[b.dataset.done]) delete p.done[b.dataset.done]; else p.done[b.dataset.done] = Date.now();
      localStorage.setItem(PATH_KEY, JSON.stringify(p));
      drawStrip();
    });
    // Keep statuses current: tab changes, other tabs, and results logged by the activity on this page.
    window.addEventListener('hashchange', drawStrip);
    window.addEventListener('storage', (e) => { if (e.key === PATH_KEY || (e.key || '').startsWith('brain-log-')) drawStrip(); });
    window.addEventListener('pageshow', drawStrip);
    ['click', 'keyup'].forEach((t) => document.addEventListener(t, (e) => { if (!strip.contains(e.target)) setTimeout(drawStrip, 60); }));
    drawStrip();
  }

  // Safety notice: a bar fixed to the bottom of the screen until the user acknowledges it.
  // The acknowledgement is remembered in this browser; the footer link shows the notice again.
  const NOTICE_KEY = 'msl-notice-ack';
  let notice = null;
  const pad = () => { document.body.style.paddingBottom = notice ? notice.offsetHeight + 'px' : ''; };
  function showNotice(focus) {
    if (notice) { notice.querySelector('.notice-ack').focus(); return; }
    notice = document.createElement('div');
    notice.className = 'notice-bar';
    notice.innerHTML = '<div class="notice" role="note">' + modeText(
      '<strong>Therapy practice.</strong> These are therapeutic exercises from evidence-based therapies, designed to be used as part of therapy with a qualified clinician, in session or as between-session practice. They do not diagnose and are not for use alone in a crisis. ',
      '<strong>Education mode.</strong> These exercises teach ideas from evidence-based therapies. They are not a diagnosis, treatment or a substitute for a qualified professional. ') + crisis +
      '<div class="notice-actions"><button type="button" class="notice-ack">I understand</button></div></div>';
    document.body.append(notice);
    pad();
    window.addEventListener('resize', pad);
    notice.querySelector('.notice-ack').addEventListener('click', () => {
      localStorage.setItem(NOTICE_KEY, '1');
      notice.remove();
      notice = null;
      window.removeEventListener('resize', pad);
      pad();
    });
    if (focus) notice.querySelector('.notice-ack').focus();
  }
  footer.querySelector('.notice-link').addEventListener('click', (e) => { e.preventDefault(); showNotice(true); });
  if (!EMBED && localStorage.getItem(NOTICE_KEY) !== '1') showNotice(false);
})();

// Small helpers used by the game scripts.
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const k of kids) n.append(k);
  return n;
};
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// Record room: each client's work kept as numbered sessions, found by a 10-digit phone number.
// While a session is open, the site works on that client's data; pausing or ending it saves the
// data back into the record and brings back what this browser had before. All of it stays in
// this browser.
const recordRoom = (() => {
  const KEY = 'record-room';
  // Device settings stay with the browser; every other saved key belongs to the client.
  const KEEP = new Set([KEY, 'theme', 'site-mode', 'msl-notice-ack', 'nav-collapsed', 'nav-groups', 'lang', 'std-mode', 'q-pick']);
  const load = () => store.get(KEY, null) || { clients: {}, active: null, idle: null };
  const save = (r) => store.set(KEY, r);
  const keys = () => { const out = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!KEEP.has(k)) out.push(k); } return out; };
  const snapshot = () => Object.fromEntries(keys().map((k) => [k, localStorage.getItem(k)]));
  const restore = (data) => { keys().forEach((k) => localStorage.removeItem(k)); Object.entries(data || {}).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch {} }); };
  const find = (r, phone, sid) => (r.clients[phone]?.sessions || []).find((s) => s.id === sid);
  const current = (r = load()) => (r.active ? { client: r.clients[r.active.phone], session: find(r, r.active.phone, r.active.sid) } : null);

  // Copy the open session's data into its record (called on leaving a page and before showing records).
  function sync() {
    const r = load(); if (!r.active) return;
    const s = find(r, r.active.phone, r.active.sid); if (!s) return;
    s.data = snapshot(); s.updated = Date.now(); save(r);
  }
  // Pause ('paused') or end ('completed') the open session.
  function close(status) {
    const r = load(); if (!r.active) return;
    const s = find(r, r.active.phone, r.active.sid);
    if (s) { s.data = snapshot(); s.updated = Date.now(); s.status = status; if (status === 'completed') s.ended = Date.now(); }
    restore(r.idle); r.active = null; r.idle = null; save(r);
  }
  // Open a session: its data becomes the site's working data.
  function open(phone, sid) {
    let r = load();
    if (r.active && !(r.active.phone === phone && r.active.sid === sid)) { close('paused'); r = load(); }
    const s = find(r, phone, sid); if (!s) return;
    if (!r.active) r.idle = snapshot();
    s.status = 'active'; s.ended = null; s.updated = Date.now();
    r.active = { phone, sid };
    restore(s.data); save(r);
  }
  // Start the client's next session. It carries on from the latest session, so scores and
  // progress build up over time; a new client starts empty, with their name filled in.
  function start(phone, name) {
    const r = load();
    const c = r.clients[phone] || (r.clients[phone] = { phone, name: name || '', created: Date.now(), sessions: [] });
    if (name && !c.name) c.name = name;
    const last = c.sessions[c.sessions.length - 1];
    if (last && r.active && r.active.phone === phone && r.active.sid === last.id) last.data = snapshot();
    const base = last ? { ...last.data } : (c.name ? { profile: JSON.stringify({ name: c.name }) } : {});
    const s = { id: Date.now().toString(36), n: (last ? last.n : 0) + 1, started: Date.now(), updated: Date.now(), ended: null, status: 'paused', base, data: { ...base }, notes: '' };
    c.sessions.push(s); save(r);
    open(phone, s.id);
    return s;
  }
  // Restart a session: back to how it was when it started.
  function restart(phone, sid) {
    const r = load(); const s = find(r, phone, sid); if (!s) return;
    s.data = { ...s.base }; s.started = Date.now(); s.updated = Date.now();
    const isOpen = r.active && r.active.phone === phone && r.active.sid === sid;
    save(r);
    if (isOpen) { restore(s.data); } else open(phone, sid);
  }
  return { KEY, load, save, sync, close, open, start, restart, current };
})();

// While a session is open: a bar at the top of every page shows whose session it is.
(function () {
  if (new URLSearchParams(location.search).has('embed')) return;
  const cur = recordRoom.current();
  if (!cur || !cur.session) return;
  const main = document.querySelector('main'); if (!main) return;
  const fmt = (p) => p.slice(0, 5) + ' ' + p.slice(5);
  const bar = el('div', { class: 'sess-bar', role: 'status' },
    el('span', { class: 'sess-dot', 'aria-hidden': 'true' }),
    el('span', {}, 'In session: ', el('b', {}, cur.client.name || 'Client'), ` · ${fmt(cur.client.phone)} · Session ${cur.session.n}`),
    el('span', { class: 'sess-actions' },
      el('a', { href: 'record.html' }, 'Record room'),
      el('button', { type: 'button', class: 'ghost', onclick: () => { recordRoom.close('paused'); location.href = 'record.html'; } }, 'Pause'),
      el('button', { type: 'button', onclick: (e) => {
        if (e.target.dataset.arm !== '1') { e.target.dataset.arm = '1'; e.target.textContent = 'Click again to end'; return; }
        recordRoom.close('completed'); location.href = 'record.html';
      } }, 'End session')));
  main.prepend(bar);
  window.addEventListener('pagehide', () => recordRoom.sync());
  document.addEventListener('visibilitychange', () => { if (document.hidden) recordRoom.sync(); });
})();

function setupTabs(root = document) {
  root.querySelectorAll('.tabs').forEach((tabs) => {
    const btns = [...tabs.querySelectorAll('button')];
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => { x.setAttribute('aria-selected', x === b); $('#' + x.dataset.panel).classList.toggle('hidden', x !== b); });
    }));
    const fromHash = () => { const want = btns.find((b) => '#' + b.dataset.panel === location.hash); if (want) want.click(); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  });
}
