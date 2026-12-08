// Symptom pathway: symptoms → weighted needs → ordered steps with completion tracking.
(function () {
  const KEY = 'symptom-path';
  const ROLE_ORDER = ['learn', 'moment', 'practise', 'weeks', 'check'];
  const ROLE_SHORT = { learn: 'Learn', moment: 'Hard-moment skill', practise: 'Regular practice', weeks: 'Over weeks', check: 'Demonstration' };
  // Brain Lab tasks complete themselves when a result is logged after the pathway started.
  const LOGS = { stroop: ['stroop'], estroop: ['estroop'], flanker: ['flanker'], gonogo: ['gonogo'], nback: ['nback'], span: ['spanf', 'spanb'], trail: ['trail'], sort: ['sort'], screen: ['screen'], pairs: ['pairs'], threat: ['threat'], orbit: ['orbit'] };
  const state = store.get(KEY, { sym: [], start: Date.now(), done: {} });
  const save = () => store.set(KEY, state);

  const autoDone = (id) => (LOGS[id] || []).some((k) => store.get('brain-log-' + k, []).some((e) => e.t >= state.start));
  const isDone = (id) => !!state.done[id] || autoDone(id);

  const box = $('#syms');
  SYMPTOMS.forEach(([id, label]) => {
    const cb = el('input', { type: 'checkbox', id: 'sy-' + id });
    cb.checked = state.sym.includes(id);
    cb.addEventListener('change', () => {
      state.sym = cb.checked ? [...state.sym, id] : state.sym.filter((x) => x !== id);
      if (!state.sym.length) { state.done = {}; state.start = Date.now(); }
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
        state.done = {}; state.start = Date.now(); save(); draw();
      } }, 'Start the pathway again'),
      el('span', { class: 'meta' }, 'This pathway is a learning guide, not a diagnosis or treatment plan. A therapist can tailor it to you.')));
  }

  function step(r, n, isNext) {
    const a = ACTS[r.id];
    const d = isDone(r.id);
    const auto = !state.done[r.id] && autoDone(r.id);
    const btn = el('button', { type: 'button', class: d ? 'ghost' : '', 'aria-pressed': d, onclick: () => {
      if (state.done[r.id]) delete state.done[r.id]; else state.done[r.id] = Date.now();
      save(); draw();
    } }, d ? '✓ Completed' : 'Mark complete');
    if (auto) btn.disabled = true;
    return el('li', { class: 'step' + (d ? ' done' : '') + (isNext ? ' next' : '') },
      el('div', { class: 'step-num', 'aria-hidden': 'true' }, d ? '✓' : (n ?? '•')),
      el('div', { class: 'step-body' },
        el('div', { class: 'rx-head' }, el('a', { href: a.href, class: 'rx-title' }, a.t), el('span', { class: 'chip' }, ROLE_SHORT[a.role]), el('span', { class: 'meta' }, '🕒 ' + a.time), isNext ? el('span', { class: 'chip region' }, 'Next up') : ''),
        el('ul', { class: 'rx-why' }, ...r.why.map(([l, w]) => el('li', {}, el('b', {}, l + ': '), w))),
        el('div', { class: 'row', style: 'margin-top:6px' }, el('a', { class: 'btn' + (d ? ' ghost' : ''), href: a.href }, d ? 'Open again' : 'Start'), btn, auto ? el('span', { class: 'meta' }, 'Completed automatically from your Brain Lab result') : '')));
  }

  draw();
})();
