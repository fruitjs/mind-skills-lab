// Groups of localStorage keys, with a summariser for each.
const GROUPS = [
  ['Questionnaires', ['q-phq9', 'q-bdi', 'q-gad7', 'q-draft-phq9', 'q-draft-bdi', 'q-draft-gad7', 'q-pick'], () => {
    const out = [];
    [['phq9', 'PHQ-9 (depression)', 27, 8], ['bdi', 'Beck Depression Inventory', 66, 8], ['gad7', 'GAD-7 (anxiety)', 21]].forEach(([k, n, m, risk]) => {
      const h = store.get('q-' + k, []); if (!h.length) return;
      const d = (e) => new Date(e.t).toLocaleDateString();
      const last = h[h.length - 1];
      out.push(`${n}: ${h.length} result${h.length > 1 ? 's' : ''}, first ${h[0].score}/${m} (${h[0].band}) on ${d(h[0])}, latest ${last.score}/${m} (${last.band}) on ${d(last)}`);
      out.push(`  · All scores: ${h.map((e) => `${d(e)} ${e.score}`).join(', ')}`);
      if (risk !== undefined && last.items[risk] > 0) out.push(`  · Latest ${n}: thoughts of death or self-harm reported (item 9)`);
    });
    return out;
  }],
  ['CBT', ['cbt-game', 'cbt-records'], () => {
    const g = store.get('cbt-game', null), r = store.get('cbt-records', []);
    const out = [];
    if (g && g.i) out.push(`Distortion Detective: ${g.i} of ${g.order ? g.order.length : 18} cases played, ${g.score} correct first try`);
    if (r.length) {
      out.push(`Thought records: ${r.length}`);
      r.slice(-5).forEach((x) => out.push(`  · ${x.date}: "${x.hot}" → "${x.bal}" (${x.emo || 'emotion'} ${x.e1} → ${x.e2})`));
    }
    return out;
  }],
  ['DBT', ['dbt-game'], () => { const g = store.get('dbt-game', null); return g && g.i ? [`Skill Switchboard: ${g.i} of ${g.order ? g.order.length : 15} moments, ${g.score} matched`] : []; }],
  ['IPT', ['ipt-done', 'ipt-inv'], () => {
    const d = store.get('ipt-done', {}), inv = store.get('ipt-inv', []); const out = [];
    const names = { dispute: 'Role dispute', transition: 'Role transition', grief: 'Grief', deficit: 'Interpersonal sensitivity' };
    Object.entries(d).forEach(([k, v]) => out.push(`Story finished: ${names[k] || k} (connection ${v.conn}, mood ${v.mood})`));
    if (inv.length) out.push(`Relationship map: ${inv.map((p) => `${p.n} (${['', 'very close', 'close', 'somewhat close'][p.c]}, ${p.f.toLowerCase()})`).join('; ')}`);
    return out;
  }],
  ['Couples', ['cp-names', 'cp-pick', 'cp-q-sat', 'cp-q-conf', 'cp-q-conn', 'cp-draft-sat-a', 'cp-draft-sat-b', 'cp-draft-conf-a', 'cp-draft-conf-b', 'cp-draft-conn-a', 'cp-draft-conn-b', 'cp-talk', 'cp-talk-notes', 'cp-talk-min', 'cp-know', 'cp-relay'], () => {
    const out = [];
    const nm = store.get('cp-names', {});
    const who = (w) => (nm[w] || '').trim() || (w === 'a' ? 'Partner A' : 'Partner B');
    [['sat', 'Relationship satisfaction', 32], ['conf', 'Conflict patterns', 36], ['conn', 'Connection and trust', 48]].forEach(([k, n, m]) => {
      const h = store.get('cp-q-' + k, []); if (!h.length) return;
      ['a', 'b'].forEach((w) => {
        const mine = h.filter((e) => e.who === w); if (!mine.length) return;
        const last = mine[mine.length - 1];
        out.push(`${n} (${who(w)}): ${mine.length} result${mine.length > 1 ? 's' : ''}, latest ${last.score}/${m} (${last.band}) on ${new Date(last.t).toLocaleDateString()}`);
      });
    });
    const t = store.get('cp-talk', {}); const done = Object.entries(t).filter(([, v]) => v.done).map(([k]) => k);
    if (done.length) out.push(`Guided conversations finished: ${done.join(', ')}`);
    const kn = store.get('cp-know', []); if (kn.length) { const l = kn[kn.length - 1]; out.push(`Know me better: ${kn.length} game${kn.length > 1 ? 's' : ''}, latest ${l.a + l.b} of ${l.n} guessed right`); }
    const r = store.get('cp-relay', {}); Object.entries(r).forEach(([k, v]) => out.push(`Warmth relay (${k}): best warmth ${v.best}%, played ${v.plays}×`));
    return out;
  }],
  ['Exposure', ['exp-ladder'], () => {
    const l = store.get('exp-ladder', []); if (!l.length) return [];
    const out = [`Fear ladder: ${l.filter((x) => x.done).length} of ${l.length} steps climbed`];
    l.forEach((x) => out.push(`  · [${x.s}] ${x.t}${x.done ? ' ✓' : ''}${x.log && x.log.length ? ' (' + x.log.map((s) => `${s.date}: peak ${s.peak} → end ${s.end}`).join('; ') + ')' : ''}`));
    return out;
  }],
  ['Mindfulness & ACT', ['mind-breaths', 'act-values', 'act-step'], () => {
    const out = []; const b = store.get('mind-breaths', 0), v = store.get('act-values', []), s = store.get('act-step', null);
    if (b) out.push(`Breathing sessions completed: ${b}`);
    if (v.length) out.push(`Top values: ${v.join(', ')}`);
    if (s && s.a) out.push(`Committed step (${s.v}): ${s.a}`);
    return out;
  }],
  ['Seven Days', ['story'], () => {
    const s = store.get('story', null); if (!s || !s.i) return [];
    return [`Seven Days: ${s.i} of 14 scenes; mood ${s.m}, energy ${s.e}, connection ${s.c}; skills used: ${Object.entries(s.skills).map(([k, v]) => `${k} ×${v}`).join(', ') || 'none'}`];
  }],
  ['Brain Lab', ['brain-history', 'brain-rt-best', 'brain-pairs-6', 'brain-pairs-8', 'brain-pairs-10', ...['stroop', 'estroop', 'flanker', 'gonogo', 'rt', 'nback', 'spanf', 'spanb', 'trail', 'sort', 'screen', 'pairs', 'threat', 'orbit'].map((k) => 'brain-log-' + k)], () => {
    const out = []; const h = store.get('brain-history', []);
    const TASKS = { stroop: ['Classic Stroop effect', 'interference', ' ms'], estroop: ['Emotional Stroop slowing', 'interference', ' ms'], gonogo: ['Go/No-Go false alarms', 'fa', '%'], rt: ['Reaction time', 'avg', ' ms'], nback: ['N-back accuracy', 'acc', '%'], flanker: ['Flanker effect', 'interference', ' ms'], spanf: ['Digit span forward', 'span', ''], spanb: ['Digit span backward', 'span', ''], trail: ['Trail Making Part B', 'b', ' s'], sort: ['Card sort perseverative errors', 'persev', ''], screen: ['Practice screener score', 'score', '/20'], pairs: ['Memory pairs moves', 'moves', ''], threat: ['Threat advantage', 'diff', ' ms'], orbit: ['Odd orbit search time', 'avg', ' ms'] };
    Object.entries(TASKS).forEach(([k, [n, m, u]]) => {
      const l = store.get('brain-log-' + k, []); if (!l.length) return;
      out.push(`${n}: ${l.length} session${l.length > 1 ? 's' : ''}, first ${l[0][m]}${u}, latest ${l[l.length - 1][m]}${u} (recent: ${l.slice(-6).map((e) => e[m]).join(', ')})`);
    });
    h.forEach((e) => out.push(`Workout ${e.date}: Stroop effect ${e.stroop} ms, Go/No-Go false alarms ${e.fa}%, 2-back ${e.nback}%, threat advantage ${e.threat} ms`));
    const rt = store.get('brain-rt-best', null); if (rt) out.push(`Best reaction time: ${rt} ms`);
    [6, 8, 10].forEach((k) => { const m = store.get('brain-pairs-' + k, null); if (m) out.push(`Memory pairs (${k * 2} cards) best: ${m} moves`); });
    return out;
  }],
];

function summary() {
  const who = $('#who').value.trim() || (store.get('profile', {}) || {}).name || '';
  const lines = [`Mind Skills Lab progress${who ? ' for ' + who : ''}`, `Generated ${new Date().toLocaleString()}`, ''];
  const pr = store.get('profile', null);
  if (pr) lines.push(`Name: ${pr.name || '-'} | Occupation: ${pr.occupation || '-'} | Qualification: ${pr.eduLevel || '-'}`);
  if (pr) lines.push(`Profile: age ${pr.age ?? '-'}, ${pr.gender || '-'}, ${pr.eduYears ?? '-'} yrs education (${pr.eduLevel || '-'}), ${pr.hand ? pr.hand + '-handed' : 'handedness -'}, first language ${pr.lang || '-'}, device ${pr.device || '-'}, sleep ${pr.sleep ?? '-'} h`, '');
  let any = false;
  GROUPS.forEach(([name, , fn]) => { const l = fn(); if (l.length) { any = true; lines.push(name.toUpperCase(), ...l, ''); } });
  if (!any) lines.push('No activity saved yet.', '');
  lines.push(modeText('Therapy practice record. Not a clinical assessment.', 'Educational practice only, not a clinical assessment.'), location.href.replace(/progress\.html.*$/, ''));
  return lines.join('\n');
}
function render() {
  $('#summary').textContent = summary();
  const list = $('#reset-list'); list.innerHTML = '';
  GROUPS.forEach(([name, keys, fn]) => {
    const has = fn().length > 0;
    const b = el('button', { onclick: () => confirmReset(b, name, keys) }, `Reset ${name}`, el('span', { class: 'meta' }, has ? '' : ' · nothing saved'));
    if (!has) b.disabled = true;
    list.append(b);
  });
}
function confirmReset(btn, name, keys) {
  if (btn.dataset.armed) {
    keys.forEach((k) => { try { localStorage.removeItem(k); } catch {} });
    $('#reset-msg').textContent = `${name} progress cleared.`;
    render();
    return;
  }
  btn.dataset.armed = 1;
  btn.classList.add('wrong');
  btn.firstChild.textContent = `Click again to permanently clear ${name}`;
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.classList.remove('wrong'); btn.firstChild.textContent = `Reset ${name}`; } }, 4000);
}
const all = $('#reset-all');
all.addEventListener('click', () => {
  if (all.dataset.armed) {
    GROUPS.forEach(([, keys]) => keys.forEach((k) => { try { localStorage.removeItem(k); } catch {} }));
    delete all.dataset.armed; all.textContent = 'Reset everything';
    $('#reset-msg').textContent = 'All progress cleared.'; render(); return;
  }
  all.dataset.armed = 1; all.textContent = 'Click again to clear ALL progress';
  setTimeout(() => { delete all.dataset.armed; all.textContent = 'Reset everything'; }, 4000);
});

const EJ = window.EMAILJS_CONFIG || {};
const useEmailJS = !!(EJ.publicKey && EJ.serviceId && EJ.templateId && window.emailjs);
const openMailApp = () => {
  let body = summary();
  if (body.length > 1800) body = body.slice(0, 1800) + '\n\n[Shortened. Full summary attached as a file.]';
  const to = $('#to').value.trim().replace(/[^\w.@+\-]/g, '');
  location.href = `mailto:${to}?subject=${encodeURIComponent('My Mind Skills Lab progress')}&body=${encodeURIComponent(body)}`;
  $('#share-msg').textContent = 'Opening your mail app…';
};
if (useEmailJS) {
  emailjs.init({ publicKey: EJ.publicKey });
  $('#email').textContent = '✉️ Send email';
  $('#email-note').innerHTML = 'Clicking <b>Send email</b> sends this summary straight to the address above through the EmailJS service, so it leaves your browser. Only send it to someone you trust, such as your therapist. <a href="#" id="mailapp">Use my own mail app instead</a>.';
  $('#mailapp').addEventListener('click', (e) => { e.preventDefault(); openMailApp(); });
} else {
  $('#email-note').textContent = 'Email opens your own mail app with the summary filled in, and you choose whether to send it. Very long summaries are shortened, so attach the downloaded file instead.';
}
let sending = false;
$('#email').addEventListener('click', async () => {
  if (!useEmailJS) return openMailApp();
  const to = $('#to').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) { $('#share-msg').textContent = 'Enter a valid email address in "Send to" first.'; $('#to').focus(); return; }
  if (sending) return;
  sending = true; $('#email').disabled = true; $('#share-msg').textContent = 'Sending…';
  try {
    await emailjs.send(EJ.serviceId, EJ.templateId, {
      to_email: to,
      from_name: $('#who').value.trim() || 'A Mind Skills Lab user',
      subject: 'My Mind Skills Lab progress',
      message: summary(),
    });
    $('#share-msg').textContent = `Sent to ${to}.`;
  } catch (err) {
    $('#share-msg').textContent = 'Sending failed' + (err && err.text ? ` (${err.text})` : '') + '. Try "Use my own mail app instead" or download the file.';
  } finally {
    sending = false; setTimeout(() => { $('#email').disabled = false; }, 5000);
  }
});
$('#dl').addEventListener('click', () => {
  const a = el('a', { href: URL.createObjectURL(new Blob([summary()], { type: 'text/plain' })), download: `mind-skills-progress-${new Date().toISOString().slice(0, 10)}.txt` });
  document.body.append(a); a.click(); a.remove();
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(summary()); $('#share-msg').textContent = 'Copied.'; } catch { $('#share-msg').textContent = 'Copy failed; select the summary text instead.'; }
});
$('#who').addEventListener('input', () => { $('#summary').textContent = summary(); });
render();
