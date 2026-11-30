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
    '<button class="menu-btn" aria-expanded="false" aria-controls="main-nav" aria-label="Menu"><span></span><span></span><span></span></button>' +
    '<nav aria-label="Main" id="main-nav">' +
    pages.map(([href, name]) =>
      `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a>`).join('') +
    '</nav></div>';
  document.body.prepend(header);
  const mb = header.querySelector('.menu-btn'), nav = header.querySelector('nav');
  mb.addEventListener('click', () => { const open = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', open); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.focus(); } });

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
    'approach from a trained clinician.</div>';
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
