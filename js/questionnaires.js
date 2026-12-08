// PHQ-9 and GAD-7: answered online, scored automatically, saved in this browser.
(function () {
  const OPTS = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'];
  const DIFF = ['Not difficult at all', 'Somewhat difficult', 'Very difficult', 'Extremely difficult'];
  const CRISIS = 'India Tele-MANAS 14416, US 988, UK Samaritans 116 123, or find a helpline near you at ';

  // Each item: [text, symptoms on the Symptoms page that it points to when scored 2 or more].
  const Q = {
    phq9: {
      name: 'PHQ-9', topic: 'low mood', panel: 'p-phq', max: 27,
      stem: 'Over the last 2 weeks, how often have you been bothered by any of the following problems?',
      items: [
        ['Little interest or pleasure in doing things', ['anhedonia']],
        ['Feeling down, depressed, or hopeless', ['sad', 'hopeless']],
        ['Trouble falling or staying asleep, or sleeping too much', ['night']],
        ['Feeling tired or having little energy', ['energy']],
        ['Poor appetite or overeating', []],
        ['Feeling bad about yourself, or that you are a failure or have let yourself or your family down', ['critic']],
        ['Trouble concentrating on things, such as reading the newspaper or watching television', ['distract']],
        ['Moving or speaking so slowly that other people could have noticed. Or the opposite: being so fidgety or restless that you have been moving around a lot more than usual', ['slow']],
        ['Thoughts that you would be better off dead, or of hurting yourself in some way', ['risk']],
      ],
      bands: [[4, 'Minimal', 'b0'], [9, 'Mild', 'b1'], [14, 'Moderate', 'b2'], [19, 'Moderately severe', 'b3'], [27, 'Severe', 'b4']],
      meaning: {
        Minimal: 'Few or no signs of depression right now. Keep doing what helps, and check in again if things change.',
        Mild: 'Some signs of low mood. Self-help skills, routine, activity and sleep often help. Repeat the PHQ-9 in two weeks to see the trend.',
        Moderate: 'A moderate level of depressive symptoms. It is worth talking this through with a doctor, counsellor or psychologist, alongside practising the skills here.',
        'Moderately severe': 'A high level of depressive symptoms. Please arrange to see a doctor or mental health professional soon. Therapy, and sometimes medication, help a lot at this level.',
        Severe: 'A very high level of depressive symptoms. Please contact a doctor or mental health professional as soon as possible. You do not need to manage this alone.',
      },
    },
    gad7: {
      name: 'GAD-7', topic: 'anxiety', panel: 'p-gad', max: 21,
      stem: 'Over the last 2 weeks, how often have you been bothered by the following problems?',
      items: [
        ['Feeling nervous, anxious, or on edge', ['tense']],
        ['Not being able to stop or control worrying', ['worry']],
        ['Worrying too much about different things', ['worry', 'overthink']],
        ['Trouble relaxing', ['tense']],
        ['Being so restless that it is hard to sit still', ['tense']],
        ['Becoming easily annoyed or irritable', ['tense', 'anger']],
        ['Feeling afraid, as if something awful might happen', ['worry']],
      ],
      bands: [[4, 'Minimal', 'b0'], [9, 'Mild', 'b1'], [14, 'Moderate', 'b2'], [21, 'Severe', 'b4']],
      meaning: {
        Minimal: 'Few or no signs of anxiety right now. Keep doing what helps.',
        Mild: 'Some anxiety. Breathing, grounding and worry-management skills often help. Repeat the GAD-7 in two weeks to see the trend.',
        Moderate: 'A moderate level of anxiety, at the level where a fuller assessment is usually advised. Consider talking to a doctor or psychologist, alongside practising the skills here.',
        Severe: 'A high level of anxiety. Please arrange to see a doctor or mental health professional soon. Anxiety responds well to treatment such as CBT.',
      },
    },
  };
  const band = (q, s) => q.bands.find(([hi]) => s <= hi);
  const histKey = (id) => 'q-' + id, draftKey = (id) => 'q-draft-' + id;

  function form(id) {
    const q = Q[id], host = $('#' + q.panel);
    const draft = store.get(draftKey(id), { a: [], diff: null });
    const a = q.items.map((_, i) => (Number.isInteger(draft.a[i]) ? draft.a[i] : null));
    let diff = draft.diff;

    host.innerHTML = '';
    host.append(el('h2', {}, `${q.name}: ${q.topic}`), el('p', { class: 'lede' }, q.stem));
    const live = el('div', { class: 'q-live', 'aria-live': 'polite' });
    const alert = el('div', { class: 'feedback warn', role: 'alert', hidden: '' }, el('b', {}, 'Your safety comes first. '),
      'You said you have had thoughts of being better off dead or of hurting yourself. Please talk to someone today: a doctor, someone you trust, or a helpline: ' + CRISIS,
      el('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener' }, 'findahelpline.com'),
      '. If you might act on these thoughts, call your local emergency number now.');
    const list = el('ol', { class: 'q-items' });
    q.items.forEach(([text], i) => {
      const name = `${id}-${i}`;
      const opts = el('div', { class: 'q-opts', role: 'radiogroup', 'aria-labelledby': name + '-t' });
      OPTS.forEach((o, v) => {
        const r = el('input', { type: 'radio', name, value: v, id: `${name}-${v}` });
        if (a[i] === v) r.checked = true;
        r.addEventListener('change', () => { a[i] = v; update(); });
        opts.append(el('label', { for: `${name}-${v}` }, r, el('span', {}, o), el('small', {}, String(v))));
      });
      list.append(el('li', { class: 'q-item' + (id === 'phq9' && i === 8 ? ' q-risk' : '') }, el('p', { id: name + '-t' }, text), opts));
    });
    const dOpts = el('div', { class: 'q-opts', role: 'radiogroup', 'aria-labelledby': id + '-dt' });
    DIFF.forEach((o, v) => {
      const r = el('input', { type: 'radio', name: id + '-diff', value: v, id: `${id}-d${v}` });
      if (diff === v) r.checked = true;
      r.addEventListener('change', () => { diff = v; update(); });
      dOpts.append(el('label', { for: `${id}-d${v}` }, r, el('span', {}, o)));
    });
    const diffBox = el('div', { class: 'q-item q-diff' }, el('p', { id: id + '-dt' }, 'If you ticked any problems, how difficult have they made it for you to do your work, take care of things at home, or get along with other people?', el('span', { class: 'meta' }, ' (optional, not scored)')), dOpts);

    const save = el('button', { type: 'button' }, 'Save my result');
    const clear = el('button', { type: 'button', class: 'ghost' }, 'Clear answers');
    const out = el('div');
    const hint = el('span', { class: 'meta' }, 'Answer every question to save.');
    host.append(live, list, diffBox, alert, el('div', { class: 'row', style: 'margin-top:12px' }, save, clear, hint), out);

    function update() {
      store.set(draftKey(id), { a, diff });
      const n = a.filter((x) => x !== null).length, s = a.reduce((t, x) => t + (x || 0), 0);
      const done = n === q.items.length, b = done ? band(q, s) : null;
      live.innerHTML = '';
      live.append(
        el('div', { class: 'q-score' }, el('span', { class: 'meta' }, 'Score'), el('b', {}, `${s}`), el('span', { class: 'meta' }, ` / ${q.max}`)),
        el('div', { class: 'q-meter' }, ...q.bands.map(([hi, l, c], k) => {
          const lo = k ? q.bands[k - 1][0] + 1 : 0;
          return el('span', { class: 'q-seg ' + c + (b && b[1] === l ? ' on' : ''), style: `flex:${hi - lo + 1}`, title: `${l}: ${lo} to ${hi}` });
        }), el('i', { class: 'q-pin', style: `left:${(100 * s) / q.max}%` })),
        el('div', {}, done ? el('span', { class: 'q-band ' + b[2] }, b[1]) : el('span', { class: 'meta' }, `${n} of ${q.items.length} answered`)));
      alert.hidden = !(id === 'phq9' && a[8] > 0);
      save.disabled = !done; hint.hidden = done;
    }

    save.addEventListener('click', () => {
      const s = a.reduce((t, x) => t + x, 0), b = band(q, s);
      const h = store.get(histKey(id), []);
      h.push({ t: Date.now(), score: s, band: b[1], items: a.slice(), diff });
      store.set(histKey(id), h);
      store.set(draftKey(id), { a: [], diff: null });
      form(id); // fresh form for next time
      result(id, h[h.length - 1], h.length > 1 ? h[h.length - 2] : null);
      drawHistory();
    });
    clear.addEventListener('click', () => { store.set(draftKey(id), { a: [], diff: null }); form(id); });
    update();
  }

  // Result card shown after saving: score, band, meaning, change and what to do next.
  function result(id, r, prev) {
    const q = Q[id], host = $('#' + q.panel);
    const b = band(q, r.score);
    const syms = [...new Set(q.items.flatMap(([, s], i) => (r.items[i] >= 2 || (s.includes('risk') && r.items[i] > 0) ? s : [])))];
    const change = prev ? r.score - prev.score : null;
    const card = el('div', { class: 'q-result', tabindex: '-1' },
      el('h3', {}, `Your ${q.name} result`),
      el('div', { class: 'row', style: 'align-items:baseline;gap:12px' }, el('span', { class: 'q-big' }, `${r.score}`), el('span', { class: 'meta' }, `out of ${q.max}`), el('span', { class: 'q-band ' + b[2] }, b[1])),
      change !== null ? el('p', { class: 'meta' }, change === 0 ? `Same as last time (${prev.score}).` : `${change < 0 ? 'Down' : 'Up'} ${Math.abs(change)} point${Math.abs(change) === 1 ? '' : 's'} since last time (${prev.score}).${Math.abs(change) >= 5 ? ' A change of 5 or more points is usually a meaningful one.' : ''}`) : '',
      el('p', {}, q.meaning[b[1]]),
      id === 'phq9' && r.items[8] > 0 ? el('div', { class: 'feedback warn' }, el('b', {}, 'Please reach out today. '), 'You reported thoughts of death or self-harm. Whatever your total score, this matters on its own. Contact ' + CRISIS, el('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener' }, 'findahelpline.com'), ', or tell a doctor or someone you trust.') : '',
      el('div', { class: 'row', style: 'margin-top:10px' },
        syms.length ? el('button', { type: 'button', onclick: () => {
          const p = store.get('symptom-path', { sym: [], start: Date.now(), done: {} });
          const sym = [...new Set([...(p.sym || []), ...syms])];
          store.set('symptom-path', { ...p, sym, start: (p.sym || []).length ? p.start : Date.now() });
          location.href = 'symptoms.html';
        } }, 'Build a practice pathway from my answers') : '',
        el('a', { class: 'btn ghost', href: '#p-hist', onclick: () => $('[data-panel=p-hist]').click() }, 'See all my scores')),
      syms.length ? el('p', { class: 'meta' }, 'The pathway ticks the problems you scored at "more than half the days" or higher, and suggests activities in order.') : '');
    host.prepend(card);
    card.focus();
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // History: a small chart and a table for each questionnaire.
  function chart(q, h) {
    const W = 560, H = 150, P = 28, n = h.length;
    const x = (i) => P + (n === 1 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (n - 1));
    const y = (s) => H - P + 4 - (s * (H - P - 10)) / q.max;
    const bandsSvg = q.bands.map(([hi, l, c], k) => {
      const lo = k ? q.bands[k - 1][0] + 1 : 0;
      const top = y(Math.min(q.max, hi + 0.5)), bottom = y(Math.max(0, lo - 0.5));
      return `<rect class="q-bg ${c}" x="${P}" width="${W - 2 * P}" y="${top}" height="${bottom - top}"><title>${l}: ${lo} to ${hi}</title></rect>`;
    }).join('');
    const pts = h.map((e, i) => `${x(i)},${y(e.score)}`).join(' ');
    const dots = h.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.score)}" r="4"><title>${new Date(e.t).toLocaleDateString()}: ${e.score} (${e.band})</title></circle>`).join('');
    const axis = [0, q.max].map((s) => `<text x="${P - 6}" y="${y(s) + 4}" text-anchor="end">${s}</text>`).join('');
    const wrap = el('div', { class: 'q-chart' });
    wrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${q.name} scores over time">${bandsSvg}${axis}<polyline points="${pts}" fill="none"/>${dots}</svg>`;
    return wrap;
  }
  function drawHistory() {
    const host = $('#p-hist'); host.innerHTML = '';
    host.append(el('h2', {}, 'My scores'), el('p', { class: 'lede' }, 'Saved only in this browser. Repeat each questionnaire every two weeks to see the trend. A drop of 5 or more points usually means real improvement. You can include these scores when you email your progress to a therapist from My progress.'));
    let any = false;
    Object.entries(Q).forEach(([id, q]) => {
      const h = store.get(histKey(id), []);
      const sec = el('div', { class: 'q-hist' }, el('h3', {}, `${q.name} · ${q.topic}`));
      if (!h.length) { sec.append(el('p', { class: 'meta' }, 'No results yet. ', el('a', { href: '#' + q.panel, onclick: () => $(`[data-panel=${q.panel}]`).click() }, `Fill in the ${q.name}`), '.')); host.append(sec); return; }
      any = true;
      sec.append(chart(q, h));
      const tb = el('tbody');
      h.slice().reverse().forEach((e) => tb.append(el('tr', {}, el('td', {}, new Date(e.t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })), el('td', {}, el('b', {}, String(e.score)), ` / ${q.max}`), el('td', {}, el('span', { class: 'q-band ' + band(q, e.score)[2] }, e.band)),
        el('td', { class: 'meta' }, id === 'phq9' && e.items[8] > 0 ? '⚠ thoughts of self-harm reported' : (e.diff !== null && e.diff !== undefined ? DIFF[e.diff] : '')))));
      sec.append(el('div', { class: 'q-table' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, 'Date'), el('th', {}, 'Score'), el('th', {}, 'Level'), el('th', {}, 'Notes'))), tb)));
      host.append(sec);
    });
    if (any) {
      const b = el('button', { type: 'button', class: 'ghost', onclick: () => {
        if (b.dataset.arm !== '1') { b.dataset.arm = '1'; b.textContent = 'Click again to delete all saved scores'; return; }
        Object.keys(Q).forEach((id) => localStorage.removeItem(histKey(id))); drawHistory();
      } }, 'Delete my saved scores');
      host.append(el('div', { class: 'row', style: 'margin-top:12px' }, b));
    }
  }

  form('phq9'); form('gad7'); drawHistory();
  setupTabs();
})();
