// Shared header, safety notice and footer for every page.
(function () {
  const pages = [
    ['index.html', 'Home'],
    ['symptoms.html', 'Symptoms'],
    ['prescribe.html', 'Find by need'],
    ['cbt.html', 'CBT'],
    ['dbt.html', 'DBT'],
    ['ipt.html', 'IPT'],
    ['exposure.html', 'Exposure & EMDR'],
    ['mindfulness.html', 'Mindfulness & ACT'],
    ['story.html', 'Seven Days'],
    ['brain.html', 'Brain Lab'],
    ['results.html', 'Results'],
    ['progress.html', 'My progress'],
    ['clinicians.html', 'For clinicians'],
    ['about.html', 'About'],
  ];
  const here = location.pathname.split('/').pop() || 'index.html';

  const header = document.createElement('header');
  header.className = 'site';
  header.innerHTML =
    '<div class="wrap"><a class="brand" href="index.html">🌿 Mind Skills Lab</a>' +
    '<div class="theme-wrap"><button class="cog-btn" type="button" aria-label="Settings: theme" aria-haspopup="true" aria-expanded="false" aria-controls="theme-pop" title="Settings">' +
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
    '<div class="theme-pop" id="theme-pop" hidden role="radiogroup" aria-label="Appearance"><b>Appearance</b>' +
    [['system', '🖥️ System'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([v, l]) => `<label><input type="radio" name="theme" value="${v}"> ${l}</label>`).join('') +
    '<span class="meta">System follows your device setting.</span></div></div>' +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu" title="Menu"><span></span><span></span><span></span></button>' +
    '<div class="nav-backdrop" hidden></div>' +
    '<nav aria-label="Main" id="main-nav" class="drawer">' +
    '<div class="drawer-head"><span class="brand">🌿 Mind Skills Lab</span><button class="drawer-x" type="button" aria-label="Close menu">✕</button></div>' +
    pages.map(([href, name]) =>
      `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('') +
    '</nav></div>';
  document.body.prepend(header);
  const mb = header.querySelector('.menu-btn'), nav = header.querySelector('nav');
  // Left slide-out drawer, opened by the hamburger on every screen size.
  const backdrop = header.querySelector('.nav-backdrop');
  const setNav = (open, refocus) => {
    nav.classList.toggle('open', open); backdrop.hidden = !open;
    mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
    if (open) (nav.querySelector('a[aria-current]') || nav.querySelector('a')).focus();
    else if (refocus) mb.focus();
  };
  mb.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  header.querySelector('.drawer-x').addEventListener('click', () => setNav(false, true));
  backdrop.addEventListener('click', () => setNav(false, true));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  // Theme setting: system (default), light or dark.
  const cog = header.querySelector('.cog-btn'), pop = header.querySelector('.theme-pop');
  let theme = 'system'; try { theme = localStorage.getItem('theme') || 'system'; } catch {}
  const applyTheme = (t) => {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
    try { if (t === 'system') localStorage.removeItem('theme'); else localStorage.setItem('theme', t); } catch {}
  };
  pop.querySelectorAll('input').forEach((r) => { r.checked = r.value === theme; r.addEventListener('change', () => applyTheme(r.value)); });
  const togglePop = (open) => { pop.hidden = !open; cog.setAttribute('aria-expanded', open); };
  cog.addEventListener('click', (e) => { e.stopPropagation(); togglePop(pop.hidden); if (!pop.hidden) pop.querySelector('input:checked')?.focus(); });
  document.addEventListener('click', (e) => { if (!pop.hidden && !pop.contains(e.target)) togglePop(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { togglePop(false); cog.focus(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) setNav(false, true); });

  const notice = document.createElement('div');
  notice.className = 'wrap';
  notice.innerHTML =
    '<div class="notice" role="note"><strong>Educational practice, not therapy.</strong> ' +
    'These exercises teach ideas from evidence-based therapies. They are not a diagnosis, treatment or a ' +
    'substitute for a qualified professional. If you are in crisis or thinking about harming yourself, contact ' +
    'local emergency services or a helpline now: India Tele-MANAS <b>14416</b>, US <b>988</b>, UK Samaritans ' +
    '<b>116 123</b>, or find one near you at <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a>.</div>';
  header.after(notice);

  const footer = document.createElement('footer');
  footer.className = 'site';
  footer.innerHTML =
    '<div class="wrap">Mind Skills Lab is a free learning resource. What you type and save stays in this browser, ' +
    'unless you choose to email your progress. Content is simplified for learning, so please learn the full ' +
    'approach from a trained clinician. Created by <a href="about.html">Vineet Kumar</a>.</div>';
  document.body.append(footer);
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
