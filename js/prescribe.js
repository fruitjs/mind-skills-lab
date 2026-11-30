// Needs-based finder, clinician plan builder and client plan view.
(function () {
  const FREQ = ['Daily', 'Most days', '3 times a week', 'Weekly', 'When needed', 'Once, then review in session'];
  const DEFAULT_FREQ = { learn: 'Once, then review in session', moment: 'When needed', practise: 'Most days', weeks: '3 times a week', check: 'Once, then review in session' };
  const ROLE_ORDER = ['learn', 'moment', 'practise', 'weeks', 'check'];
  const enc = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
  const byId = Object.fromEntries(NEEDS.map((n) => [n.id, n]));
  const today = () => new Date().toISOString().slice(0, 10);

  // Score activities for the chosen needs. Core items weigh 3, supportive 1.
  function recommend(ids) {
    const rec = {};
    ids.map((id) => byId[id]).filter(Boolean).forEach((n) => n.items.forEach(([a, why, w]) => {
      rec[a] = rec[a] || { id: a, score: 0, why: [] };
      rec[a].score += w === 1 ? 3 : 1;
      rec[a].why.push([n.l, why]);
    }));
    return Object.values(rec).sort((x, y) => y.score - x.score);
  }

  function notes(ids) {
    const box = el('div');
    if (ids.includes('risk')) box.append(el('div', { class: 'feedback warn', role: 'alert' },
      el('b', {}, 'Your safety comes first. '),
      'If you are thinking about suicide or hurting yourself, please contact someone now: India Tele-MANAS 14416, US 988, UK Samaritans 116 123, or ',
      el('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener' }, 'findahelpline.com'),
      '. These activities are not a safety plan. A professional can help you make one. The grounding and STOP skills below can help you get through a hard moment while you reach out.'));
    ids.map((id) => byId[id]).filter(Boolean).forEach((n) => {
      if (n.caution) box.append(el('div', { class: 'feedback' }, el('b', {}, n.l + ': '), n.caution));
      if (n.refer) box.append(el('div', { class: 'feedback warn' }, el('b', {}, 'When to get help: '), n.refer));
    });
    return box;
  }

  function actCard(r, opts = {}) {
    const a = ACTS[r.id];
    const c = el('div', { class: 'rx-item' + (r.score >= 3 ? ' core' : '') });
    const head = el('div', { class: 'rx-head' });
    if (opts.pick) head.append(opts.pick);
    head.append(el('a', { href: a.href, class: 'rx-title' }, a.t), el('span', { class: 'chip' }, a.a), el('span', { class: 'meta' }, '🕒 ' + a.time));
    c.append(head);
    if (r.score >= 3) c.append(el('span', { class: 'chip region', style: 'margin:4px 0' }, 'Core'));
    c.append(el('ul', { class: 'rx-why' }, ...r.why.map(([l, w]) => el('li', {}, r.why.length > 1 || opts.showNeed ? el('b', {}, l + ': ') : '', w))));
    if (opts.extra) c.append(opts.extra);
    return c;
  }

  // Finder
  let mode = 'self';
  const sel = new Set();
  const needsBox = $('#needs');
  [...NEEDS, RISK].forEach((n) => {
    const b = el('button', { type: 'button', class: 'need' + (n.id === 'risk' ? ' risk' : ''), 'aria-pressed': 'false', onclick: () => {
      sel.has(n.id) ? sel.delete(n.id) : sel.add(n.id);
      b.setAttribute('aria-pressed', sel.has(n.id));
      draw();
    } }, el('b', {}, n.l), el('span', {}, n.s));
    needsBox.append(b);
  });
  document.querySelectorAll('#mode button').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    document.querySelectorAll('#mode button').forEach((x) => x.setAttribute('aria-selected', x === b));
    draw();
  }));

  function draw() {
    const out = $('#out'); out.innerHTML = '';
    const ids = [...sel];
    if (!ids.length) return;
    out.append(notes(ids));
    const recs = recommend(ids);
    if (!recs.length) return;
    if (ids.length > 3) out.append(el('p', { class: 'meta' }, 'You picked more than three. The list is long, so start with the items marked Core.'));
    if (mode === 'self') {
      ROLE_ORDER.forEach((role) => {
        const rs = recs.filter((r) => ACTS[r.id].role === role);
        if (!rs.length) return;
        out.append(el('section', { class: 'card' }, el('h2', {}, ROLES[role][0]), el('p', { class: 'lede' }, ROLES[role][1]), ...rs.map((r) => actCard(r))));
      });
      out.append(el('p', { class: 'meta' }, 'This matches activities to what you described. It is a learning guide, not a diagnosis or a treatment plan. A therapist can tailor it to you.'));
      return;
    }
    // Clinician: editable plan.
    const rows = [];
    const list = el('div');
    const addRow = (r, checked) => {
      const cb = el('input', { type: 'checkbox', 'aria-label': 'Include ' + ACTS[r.id].t });
      cb.checked = checked;
      const fq = el('select', { 'aria-label': 'How often' }, ...FREQ.map((f) => el('option', {}, f)));
      fq.value = DEFAULT_FREQ[ACTS[r.id].role];
      rows.push({ id: r.id, cb, fq });
      list.append(actCard(r, { pick: cb, showNeed: true, extra: el('label', { class: 'row meta', style: 'margin-top:6px' }, 'How often ', fq) }));
    };
    recs.forEach((r) => addRow(r, r.score >= 3));
    const others = Object.keys(ACTS).filter((k) => !recs.some((r) => r.id === k));
    const addSel = el('select', { 'aria-label': 'Add another activity' }, el('option', { value: '' }, 'Add another activity…'), ...others.map((k) => el('option', { value: k }, ACTS[k].t)));
    addSel.addEventListener('change', () => { if (!addSel.value) return; addRow({ id: addSel.value, score: 0, why: [['Added by your clinician', 'Chosen for you in session.']] }, true); addSel.querySelector(`option[value="${addSel.value}"]`).remove(); addSel.value = ''; });
    const note = el('textarea', { rows: '3', maxlength: '400', placeholder: 'Optional note to the client, for example the goal for this week. Do not include names or identifying details.' });
    const linkOut = el('div');
    const make = el('button', { type: 'button', onclick: () => {
      const items = rows.filter((r) => r.cb.checked).map((r) => [r.id, FREQ.indexOf(r.fq.value)]);
      if (!items.length) { linkOut.replaceChildren(el('p', { class: 'feedback warn' }, 'Tick at least one activity.')); return; }
      const url = location.href.split(/[?#]/)[0] + '?plan=' + enc({ v: 1, d: today(), w: ids.filter((i) => i !== 'risk'), n: note.value.trim(), i: items });
      const inp = el('input', { type: 'text', readonly: '', value: url, style: 'flex:1;min-width:0' });
      linkOut.replaceChildren(el('p', { class: 'feedback good' }, 'Plan link ready. Nothing is stored on a server: the plan lives in the link itself.'),
        el('div', { class: 'row' }, inp,
          el('button', { type: 'button', onclick: (e) => { navigator.clipboard?.writeText(url).then(() => { e.target.textContent = 'Copied'; }).catch(() => { inp.select(); }); } }, 'Copy link'),
          el('a', { class: 'btn ghost', href: url, target: '_blank', rel: 'noopener' }, 'Preview plan')));
    } }, 'Create plan link');
    out.append(el('section', { class: 'card' }, el('h2', {}, 'Build the plan'),
      el('p', { class: 'lede' }, 'Core items are ticked. Untick, add or change how often, then create a link to send by message or email. The client opens it and can tick off practice in their browser.'),
      list, el('div', { class: 'row', style: 'margin:12px 0' }, addSel), el('label', {}, el('b', {}, 'Note to client'), note),
      el('div', { class: 'row', style: 'margin-top:12px' }, make), linkOut));
  }

  // Plan view
  const q = new URLSearchParams(location.search).get('plan');
  if (!q) return;
  let plan;
  try { plan = dec(q); } catch { $('#plan').append(el('div', { class: 'feedback warn' }, 'This plan link looks incomplete. Ask your clinician to send it again.')); $('#plan').classList.remove('hidden'); $('#finder').classList.add('hidden'); return; }
  $('#finder').classList.add('hidden');
  $('#hero').replaceChildren(el('span', { class: 'meta' }, 'From your clinician · ' + (plan.d || '')), el('h1', {}, 'Your practice plan'),
    el('p', {}, 'Your clinician chose these activities for you. Tick each one off when you practise. Your ticks are saved only in this browser.'));
  const P = $('#plan'); P.classList.remove('hidden');
  if (plan.n) P.append(el('div', { class: 'feedback' }, el('b', {}, 'Note from your clinician: '), plan.n));
  const needLabels = (plan.w || []).map((id) => byId[id]?.l).filter(Boolean);
  if (needLabels.length) P.append(el('p', { class: 'lede' }, 'Working on: ' + needLabels.join(', ') + '.'));
  const key = 'plan-' + q.slice(0, 40);
  const log = store.get(key, {});
  const last7 = (id) => { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); if ((log[d] || []).includes(id)) n++; } return n; };
  const recs = recommend(plan.w || []);
  ROLE_ORDER.forEach((role) => {
    const items = plan.i.filter(([id]) => ACTS[id] && ACTS[id].role === role);
    if (!items.length) return;
    const sec = el('section', { class: 'card' }, el('h2', {}, ROLES[role][0]), el('p', { class: 'lede' }, ROLES[role][1]));
    items.forEach(([id, f]) => {
      const r = recs.find((x) => x.id === id) || { id, score: 0, why: [['Chosen for you', 'Your clinician added this in session.']] };
      const count = el('span', { class: 'meta' });
      const btn = el('button', { type: 'button', class: 'ghost' });
      const upd = () => { const done = (log[today()] || []).includes(id); btn.textContent = done ? '✓ Done today' : 'Mark done today'; btn.setAttribute('aria-pressed', done); count.textContent = `Practised on ${last7(id)} of the last 7 days`; };
      btn.addEventListener('click', () => { const t = today(); log[t] = log[t] || []; log[t] = log[t].includes(id) ? log[t].filter((x) => x !== id) : [...log[t], id]; store.set(key, log); upd(); });
      upd();
      sec.append(actCard({ ...r, score: 0 }, { extra: el('div', { class: 'row', style: 'margin-top:6px' }, el('span', { class: 'chip' }, FREQ[f] || 'As agreed'), btn, count) }));
    });
    P.append(sec);
  });
  P.append(notes(plan.w || []), el('p', { class: 'meta' }, 'This plan supports your sessions and does not replace them. ', el('a', { href: 'prescribe.html' }, 'Browse activities by need'), '.'));
})();
