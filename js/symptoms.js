// Symptom pathway: symptoms → weighted needs → ordered steps with completion tracking.
(function () {
  const KEY = 'symptom-path';
  const ROLE_ORDER = ['learn', 'moment', 'practise', 'weeks', 'check'];
  const ROLE_SHORT = { learn: 'Learn', moment: 'Hard-moment skill', practise: 'Regular practice', weeks: 'Over weeks', check: 'Demonstration' };
  // Brain Lab tasks complete themselves when a result is logged after the pathway started.
  const LOGS = { stroop: ['stroop'], estroop: ['estroop'], flanker: ['flanker'], gonogo: ['gonogo'], nback: ['nback'], span: ['spanf', 'spanb'], trail: ['trail'], sort: ['sort'], screen: ['screen'], pairs: ['pairs'], threat: ['threat'], orbit: ['orbit'] };
  let state = store.get(KEY, { sym: [], start: Date.now(), done: {} });
  const save = () => store.set(KEY, state);
  let openId = null; // the step whose activity is playing inline on this page

  const autoDone = (id) => (LOGS[id] || []).some((k) => store.get('brain-log-' + k, []).some((e) => e.t >= state.start));
  const isDone = (id) => !!state.done[id] || autoDone(id);
  // Status of a step: completed, in progress (opened but not finished) or not started.
  const STATUS = { done: '✓ Completed', progress: 'In progress', todo: 'Not started' };
  const statusOf = (id) => (isDone(id) ? 'done' : (state.started || {})[id] ? 'progress' : 'todo');
  const markStarted = (id) => { state.started = state.started || {}; if (!state.started[id]) { state.started[id] = Date.now(); save(); } };
  // The activity page in embedded mode: only that activity, without the site's menu, header and footer.
  const embedSrc = (href) => href.replace(/(#|$)/, (m) => '?embed=1' + m);

  const box = $('#syms');
  SYMPTOMS.forEach(([id, label]) => {
    const cb = el('input', { type: 'checkbox', id: 'sy-' + id });
    cb.checked = state.sym.includes(id);
    cb.addEventListener('change', () => {
      state.sym = cb.checked ? [...state.sym, id] : state.sym.filter((x) => x !== id);
      if (!state.sym.length) { state.done = {}; state.started = {}; state.start = Date.now(); }
      save(); draw();
    });
    box.append(el('label', { class: 'sym' + (id === 'risk' ? ' risk' : ''), for: 'sy-' + id }, cb, el('span', {}, label)));
  });

  function draw() {
    const out = $('#path'); out.innerHTML = '';
    if (!state.sym.length) return;
    const weights = {};
    state.sym.forEach((s) => Object.entries(SYMPTOMS.find(([id]) => id === s)[2]).forEach(([n, w]) => { weights[n] = (weights[n] || 0) + w; }));

    if (weights.risk) out.append(el('div', { class: 'feedback warn', role: 'alert' }, el('b', {}, 'Your safety comes first. '),
      'If you are thinking about suicide or hurting yourself, please contact someone now: India Tele-MANAS 14416, US 988, UK Samaritans 116 123, or ',
      el('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener' }, 'findahelpline.com'),
      '. These activities are not a safety plan. The grounding and STOP steps below can help you through a hard moment while you reach out.'));
    const themes = { ...weights };
    if (weights.risk && Object.keys(weights).length === 1) { weights.emotion = 1; }

    const recs = recommendWeighted(weights);
    const rank = (r) => ROLE_ORDER.indexOf(ACTS[r.id].role);
    const main = recs.filter((r) => r.score >= 1.5).sort((a, b) => rank(a) - rank(b) || b.score - a.score).slice(0, 10);
    const extra = recs.filter((r) => !main.includes(r));
    const done = main.filter((r) => isDone(r.id)).length;
    const next = main.find((r) => !isDone(r.id));
    // Saved so activity pages can show the pathway and its statuses at the bottom.
    state.list = main.map((r) => ({ id: r.id, t: ACTS[r.id].t, href: ACTS[r.id].href, logs: LOGS[r.id] || [] }));
    save();

    const top = Object.entries(themes).filter(([k]) => k !== 'risk').sort((a, b) => b[1] - a[1]).map(([k]) => NEEDS.find((n) => n.id === k)?.l).filter(Boolean);
    const card = el('section', { class: 'card' },
      el('h2', {}, 'Your pathway'),
      top.length ? el('p', { class: 'lede' }, 'Main themes: ' + top.slice(0, 3).join(', ') + '.') : '',
      el('div', { class: 'row', style: 'justify-content:space-between' }, el('b', {}, `${done} of ${main.length} steps complete`), el('span', { class: 'meta' }, done === main.length ? '🎉 Pathway complete. Keep practising the skills that helped.' : 'Work through the steps in order.')),
      el('div', { class: 'progress', style: 'margin:8px 0 14px;height:10px', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': main.length, 'aria-valuenow': done }, el('div', { style: `width:${main.length ? (100 * done / main.length) : 0}%` })));
    const ol = el('ol', { class: 'path-steps' });
    main.forEach((r, i) => ol.append(step(r, i + 1, r === next)));
    card.append(ol);
    out.append(card);

    if (extra.length) {
      const d = el('details', { class: 'card' }, el('summary', {}, `Optional extras (${extra.length})`));
      const ul = el('ol', { class: 'path-steps extra' });
      extra.forEach((r) => ul.append(step(r, null, false)));
      d.append(ul); out.append(d);
    }

    const cautions = Object.keys(weights).map((k) => NEEDS.find((n) => n.id === k)).filter(Boolean);
    cautions.forEach((n) => {
      if (n.caution) out.append(el('div', { class: 'feedback' }, el('b', {}, n.l + ': '), n.caution));
      if (n.refer) out.append(el('div', { class: 'feedback warn' }, el('b', {}, 'When to get help: '), n.refer));
    });
    out.append(el('div', { class: 'row', style: 'margin:14px 0' },
      el('button', { type: 'button', class: 'ghost', onclick: (e) => {
        if (e.target.dataset.arm !== '1') { e.target.dataset.arm = '1'; e.target.textContent = 'Click again to clear ticks'; return; }
        state.done = {}; state.started = {}; state.start = Date.now(); openId = null; save(); draw();
      } }, 'Start the pathway again'),
      el('span', { class: 'meta' }, 'This pathway is a learning guide, not a diagnosis or treatment plan. A therapist can tailor it to you.')));
  }

  function step(r, n, isNext) {
    const a = ACTS[r.id];
    const d = isDone(r.id);
    const auto = !state.done[r.id] && autoDone(r.id);
    const st = statusOf(r.id), open = openId === r.id;
    const toggleDone = () => {
      if (state.done[r.id]) delete state.done[r.id]; else { state.done[r.id] = Date.now(); if (openId === r.id) openId = null; }
      save(); draw();
    };
    const btn = el('button', { type: 'button', class: d ? 'ghost' : '', 'aria-pressed': d, onclick: toggleDone }, d ? '✓ Completed' : 'Mark complete');
    if (auto) btn.disabled = true;
    // Start opens the activity here, inside the pathway, instead of going to another page.
    const play = (e) => {
      if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) return; // new tab still works
      if (e) e.preventDefault();
      openId = open ? null : r.id;
      if (openId) markStarted(r.id);
      draw();
      if (openId) document.getElementById('play-' + r.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    return el('li', { class: 'step' + (d ? ' done' : '') + (isNext ? ' next' : '') + (open ? ' playing' : '') },
      el('div', { class: 'step-num', 'aria-hidden': 'true' }, d ? '✓' : (n ?? '•')),
      el('div', { class: 'step-body' },
        el('div', { class: 'rx-head' }, el('a', { href: a.href, class: 'rx-title', onclick: play }, a.t), el('span', { class: 'chip' }, ROLE_SHORT[a.role]), el('span', { class: 'meta' }, '🕒 ' + a.time),
          el('span', { class: 'chip st-' + st }, STATUS[st]), isNext ? el('span', { class: 'chip region' }, 'Next up') : ''),
        el('ul', { class: 'rx-why' }, ...r.why.map(([l, w]) => el('li', {}, el('b', {}, l + ': '), w))),
        el('div', { class: 'row', style: 'margin-top:6px' },
          el('button', { type: 'button', class: (d || open) ? 'ghost' : '', 'aria-expanded': open, 'aria-controls': 'play-' + r.id, onclick: () => play() },
            open ? 'Close activity' : d ? 'Open again' : st === 'progress' ? 'Continue' : 'Start'),
          btn, auto ? el('span', { class: 'meta' }, 'Completed automatically from your Brain Lab result') : ''),
        open ? player(r, a, d, toggleDone) : ''));
  }

  // The activity itself, shown inline under its step.
  function player(r, a, d, toggleDone) {
    const f = el('iframe', { src: embedSrc(a.href), title: a.t, class: 'play-frame', loading: 'eager' });
    f.addEventListener('load', () => {
      try {
        const doc = f.contentDocument;
        const fit = () => { f.style.height = Math.max(320, Math.ceil(doc.body.getBoundingClientRect().height) + 8) + 'px'; };
        new ResizeObserver(fit).observe(doc.body); fit();
      } catch { f.style.height = '80vh'; }
    });
    return el('div', { class: 'player', id: 'play-' + r.id },
      el('div', { class: 'player-bar' },
        el('b', {}, a.t),
        el('span', { class: 'row', style: 'gap:8px' },
          el('a', { href: a.href, class: 'meta' }, 'Open full page ↗'),
          el('button', { type: 'button', class: 'ghost', onclick: () => { openId = null; draw(); } }, 'Close'))),
      f);
  }

  // Coming back from an activity page (also via the Back button): reload statuses.
  window.addEventListener('pageshow', (e) => { if (e.persisted) { state = store.get(KEY, state); draw(); } });
  window.addEventListener('focus', () => { if (!openId) { state = store.get(KEY, state); draw(); } });
  draw();
})();
