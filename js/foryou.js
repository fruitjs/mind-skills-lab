// For you page: life-stage profile → groups → remedies, games and common symptoms.
(function () {
  const APPR_C = { CBT: 'var(--cbt)', DBT: 'var(--dbt)', IPT: 'var(--ipt)', Couples: 'var(--couple)', 'Exposure & EMDR': 'var(--exp)', 'Mindfulness & ACT': 'var(--mind)', 'All five': 'var(--accent)', 'Brain science': 'var(--brain)' };

  // Short form with only the fields this page uses.
  const about = $('#about');
  const form = el('form', { class: 'pform' });
  const fields = PROFILE_FIELDS.filter(([k]) => LIFE_FIELDS.includes(k)).sort((a, b) => LIFE_FIELDS.indexOf(a[0]) - LIFE_FIELDS.indexOf(b[0]));
  const p0 = getProfile() || {};
  fields.forEach(([k, label, type, opt]) => {
    const id = 'fy-' + k;
    const input = type === 'select'
      ? el('select', { id }, ...opt.map((o) => el('option', o === (p0[k] || '') ? { value: o, selected: '' } : { value: o }, o || '—')))
      : el('input', { id, type, value: p0[k] ?? '', ...(opt || {}) });
    form.append(el('div', {}, el('label', { for: id }, label), input));
  });
  // Conditions: diagnosed or suspected. Kept only in this browser.
  const condBox = el('div', { class: 'sym-grid cond-grid' });
  CONDITIONS.forEach((c) => {
    const cb = el('input', { type: 'checkbox', id: 'fc-' + c.id, value: c.id });
    cb.checked = (p0.conditions || []).includes(c.id);
    condBox.append(el('label', { class: 'sym', for: 'fc-' + c.id }, cb, el('span', {}, c.icon + ' ' + c.t)));
  });
  form.append(el('fieldset', { class: 'cond-set', style: 'grid-column:1/-1' },
    el('legend', {}, 'Conditions you have been diagnosed with, or think you may have'),
    el('p', { class: 'meta', style: 'margin:0 0 8px' }, 'Optional. Ticking one does not diagnose anything. This stays only in this browser: it is never sent to the research sheet or added to your progress summary.'),
    condBox));
  const msg = el('span', { class: 'meta', role: 'status' });
  form.append(el('div', { class: 'row', style: 'grid-column:1/-1;margin-top:6px' }, el('button', { type: 'submit' }, 'Show my suggestions'), msg));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = { ...(getProfile() || {}), updated: Date.now() };
    fields.forEach(([k, , type]) => { const v = $('#fy-' + k, form).value.trim(); if (v !== '') out[k] = type === 'number' ? +v : v; else delete out[k]; });
    const conds = [...condBox.querySelectorAll('input:checked')].map((c) => c.value);
    if (conds.length) out.conditions = conds; else delete out.conditions;
    store.set('profile', out);
    msg.textContent = 'Saved on this device.';
    draw();
    $('#out').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  about.append(form);
  document.addEventListener('profile-saved', () => location.reload());

  function draw() {
    const out = $('#out'); out.innerHTML = '';
    const p = getProfile() || {};
    const groups = lifeGroups(p);
    if (!groups.length) {
      out.append(el('p', { class: 'meta' }, 'Add your age, or tick a condition above, to see suggestions.'));
      return;
    }

    // Who this is matched to
    out.append(el('section', { class: 'card' },
      el('h2', {}, p.name ? `Suggestions for ${p.name}` : 'Your suggestions'),
      el('p', { class: 'lede' }, 'Matched to:'),
      el('div', { class: 'chips' }, ...groups.map((g) => el('a', { class: 'chip', href: '#lg-' + g.id }, g.icon + ' ' + g.t))),
      el('p', { class: 'meta', style: 'margin-top:10px' }, 'These are patterns that are common in groups, not assumptions about you. Use what fits and skip what does not.')));

    // Top games across all groups
    const recs = lifeRecommend(groups).slice(0, 6);
    const grid = el('div', { class: 'grid' });
    recs.forEach((r) => {
      const a = ACTS[r.id];
      grid.append(el('a', { class: 'tile', href: a.href, style: `--c:${APPR_C[a.a]}` },
        el('span', { class: 'tag' }, a.a), el('h3', {}, a.t), el('p', {}, r.why[0][1]),
        el('p', { class: 'meta', style: 'margin-top:8px' }, '🕒 ' + a.time)));
    });
    out.append(el('h2', { style: 'margin-top:24px' }, '🎯 Games and exercises for you'), el('p', { class: 'meta' }, 'Ranked across everything that matched you.'), grid);

    // Common symptoms → symptom pathway
    const syms = lifeSymptoms(groups).filter((s) => s !== 'risk');
    const path = store.get('symptom-path', { sym: [], start: Date.now(), done: {} });
    const box = el('div', { class: 'sym-grid' });
    syms.forEach((id) => {
      const s = SYMPTOMS.find(([x]) => x === id);
      if (!s) return;
      const cb = el('input', { type: 'checkbox', id: 'fs-' + id, value: id });
      cb.checked = path.sym.includes(id);
      box.append(el('label', { class: 'sym', for: 'fs-' + id }, cb, el('span', {}, s[1])));
    });
    out.append(el('section', { class: 'card', style: 'margin-top:24px' },
      el('h2', {}, '🩺 Is any of this happening for you?'),
      el('p', { class: 'lede' }, 'These are common for people in your situation. Tick what you have noticed in the last two weeks to get a step-by-step pathway.'),
      box,
      el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { type: 'button', onclick: () => {
        const picked = [...box.querySelectorAll('input:checked')].map((c) => c.value);
        const others = path.sym.filter((s) => !syms.includes(s));
        const sym = [...others, ...picked];
        store.set('symptom-path', { sym, start: path.sym.length ? path.start : Date.now(), done: sym.length ? path.done : {} });
        location.href = 'symptoms.html';
      } }, 'Build my symptom pathway'), el('a', { href: 'symptoms.html' }, 'See all symptoms'))));

    // One section per group: what comes up, remedies, games, cautions
    out.append(el('h2', { style: 'margin-top:28px' }, '💡 Remedies and games by life stage'));
    groups.forEach((g, i) => {
      const d = el('details', { class: 'card lg', id: 'lg-' + g.id }, el('summary', {}, el('span', { class: 'lg-kind' }, g.kind), ' ', g.icon + ' ' + g.t));
      if (i === 0) d.open = true;
      d.append(el('p', { class: 'lede' }, g.intro),
        el('div', { class: 'lg-cols' },
          el('div', {}, el('h3', {}, 'What can come up'), el('ul', {}, ...g.face.map((f) => el('li', {}, f)))),
          el('div', {}, el('h3', {}, 'Remedies to try'), el('ul', { class: 'lg-rem' }, ...g.remedies.map((f) => el('li', {}, f))))),
        el('h3', {}, 'Games that help'),
        el('ul', { class: 'rx-why lg-games' }, ...g.games.filter(([a]) => ACTS[a]).map(([a, why]) => el('li', {}, el('a', { href: ACTS[a].href }, el('b', {}, ACTS[a].t)), ' · ', why, el('span', { class: 'meta' }, ' (' + ACTS[a].time + ')')))));
      if (g.caution) d.append(el('div', { class: 'feedback' }, el('b', {}, 'Note: '), g.caution));
      if (g.refer) d.append(el('div', { class: 'feedback warn' }, el('b', {}, 'When to get help: '), g.refer));
      out.append(d);
    });

    out.append(el('p', { class: 'meta', style: 'margin:18px 0' }, 'These suggestions are a learning guide, not a diagnosis or treatment plan. A therapist can tailor them to you.'));
  }
  draw();
})();
