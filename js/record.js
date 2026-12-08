// Record room page: find a client by phone number, and start, resume, restart or end their sessions.
(function () {
  recordRoom.sync(); // bring the open session's record up to date first
  let selected = recordRoom.load().active?.phone || null;

  const fmt = (p) => p.slice(0, 5) + ' ' + p.slice(5);
  const when = (t) => (t ? new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
  // Accept spaces, dashes and a +91 or leading 0; keep the 10 digits.
  const normal = (v) => {
    let d = String(v || '').replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return /^\d{10}$/.test(d) ? d : null;
  };
  const STATUS = { active: ['In progress', 'st-progress'], paused: ['Paused', 'st-todo'], completed: ['✓ Completed', 'st-done'] };
  const isOpen = (r, phone, sid) => r.active && r.active.phone === phone && r.active.sid === sid;
  const confirmClick = (btn, text, fn) => (e) => {
    if (btn.dataset.arm !== '1') { btn.dataset.arm = '1'; btn.textContent = text; return; }
    fn(e);
  };

  // What a session holds: questionnaire results taken during it, pathway progress and activity records.
  function summary(s) {
    const d = s.data || {}, j = (k) => { try { return JSON.parse(d[k]); } catch { return null; } };
    const out = [];
    const end = s.ended || Infinity;
    [['q-phq9', 'PHQ-9', 27], ['q-bdi', 'BDI', 63], ['q-gad7', 'GAD-7', 21]].forEach(([k, n, m]) => {
      (j(k) || []).filter((e) => e.t >= s.started && e.t <= end).forEach((e) => out.push(`${n} ${e.score}/${m} (${e.band})`));
    });
    const p = j('symptom-path');
    if (p && p.sym && p.sym.length && Array.isArray(p.list)) out.push(`Pathway ${p.list.filter((x) => p.done && p.done[x.id]).length} of ${p.list.length} steps done`);
    const acts = Object.keys(d).filter((k) => !/^(q-|profile|symptom-path|share-consent|pid)/.test(k)).length;
    if (acts) out.push(`${acts} saved activit${acts === 1 ? 'y' : 'ies'}`);
    return out;
  }

  function drawActive() {
    const host = $('#rr-active'); host.innerHTML = '';
    const cur = recordRoom.current(); if (!cur || !cur.session) return;
    host.append(el('section', { class: 'card rr-open' },
      el('h2', {}, 'Open session'),
      el('p', {}, el('b', {}, cur.client.name || 'Client'), ` · ${fmt(cur.client.phone)} · Session ${cur.session.n} · started ${when(cur.session.started)}`),
      el('p', { class: 'meta' }, 'Everything done on the site now is saved to this client. Go to:'),
      el('div', { class: 'row' },
        ...[['questionnaires.html', 'Questionnaires'], ['symptoms.html', 'Symptom pathway'], ['foryou.html', 'For you'], ['index.html', 'All activities'], ['progress.html', 'My progress']].map(([h, t]) => el('a', { class: 'btn ghost', href: h }, t)))));
  }

  function drawClient() {
    const host = $('#rr-client'); host.innerHTML = '';
    const r = recordRoom.load(), c = selected && r.clients[selected];
    if (!c) return;
    const name = el('input', { type: 'text', value: c.name || '', 'aria-label': 'Client name', placeholder: 'Name', class: 'rr-name' });
    name.addEventListener('change', () => { const r2 = recordRoom.load(); r2.clients[c.phone].name = name.value.trim(); recordRoom.save(r2); drawList(); drawActive(); });
    const last = c.sessions[c.sessions.length - 1];
    const startBtn = el('button', { type: 'button', onclick: () => { recordRoom.start(c.phone); location.reload(); } }, `Start session ${(last ? last.n : 0) + 1}`);
    const card = el('section', { class: 'card rr-client' },
      el('div', { class: 'row', style: 'justify-content:space-between;align-items:center' },
        el('div', {}, el('h2', { style: 'margin:0' }, fmt(c.phone)), el('span', { class: 'meta' }, `Client since ${when(c.created)} · ${c.sessions.length} session${c.sessions.length === 1 ? '' : 's'}`)),
        name),
      el('div', { class: 'row', style: 'margin:12px 0' }, startBtn,
        el('span', { class: 'meta' }, last ? 'A new session carries on from the last one, so scores and progress build up over time.' : 'The first session starts with a clean slate.')));
    const ol = el('ol', { class: 'rr-sessions' });
    c.sessions.slice().reverse().forEach((s) => ol.append(sessionRow(r, c, s)));
    if (!c.sessions.length) card.append(el('p', { class: 'meta' }, 'No sessions yet.'));
    card.append(ol);
    const del = el('button', { type: 'button', class: 'ghost danger' }, 'Delete this client');
    del.addEventListener('click', confirmClick(del, 'Click again to delete this client and all their sessions', () => {
      if (recordRoom.load().active?.phone === c.phone) recordRoom.close('paused');
      const r2 = recordRoom.load(); delete r2.clients[c.phone]; recordRoom.save(r2);
      selected = null; location.reload();
    }));
    card.append(el('div', { class: 'row', style: 'margin-top:14px' }, del));
    host.append(card);
  }

  function sessionRow(r, c, s) {
    const open = isOpen(r, c.phone, s.id);
    const st = open ? 'active' : s.status === 'active' ? 'paused' : s.status;
    const [label, cls] = STATUS[st];
    const sum = summary(s);
    const notes = el('textarea', { rows: '2', placeholder: 'Session notes (saved automatically)', 'aria-label': `Notes for session ${s.n}` });
    notes.value = s.notes || '';
    notes.addEventListener('input', () => { const r2 = recordRoom.load(); const x = r2.clients[c.phone].sessions.find((y) => y.id === s.id); x.notes = notes.value; recordRoom.save(r2); });

    const btns = [];
    if (open) {
      btns.push(el('a', { class: 'btn', href: 'index.html' }, 'Continue on the site'));
      btns.push(el('button', { type: 'button', class: 'ghost', onclick: () => { recordRoom.close('paused'); location.reload(); } }, 'Pause'));
    } else {
      btns.push(el('button', { type: 'button', onclick: () => { recordRoom.open(c.phone, s.id); location.reload(); } }, st === 'completed' ? 'Reopen' : 'Resume'));
    }
    if (st !== 'completed') {
      const rs = el('button', { type: 'button', class: 'ghost' }, 'Restart');
      rs.addEventListener('click', confirmClick(rs, "Click again: clear this session's work", () => { recordRoom.restart(c.phone, s.id); location.reload(); }));
      btns.push(rs);
      const end = el('button', { type: 'button', class: 'ghost' }, 'End session');
      end.addEventListener('click', confirmClick(end, 'Click again to end', () => {
        if (open) recordRoom.close('completed');
        else { const r2 = recordRoom.load(); const x = r2.clients[c.phone].sessions.find((y) => y.id === s.id); x.status = 'completed'; x.ended = Date.now(); recordRoom.save(r2); }
        location.reload();
      }));
      btns.push(end);
    }
    return el('li', { class: 'rr-session' + (open ? ' open' : '') },
      el('div', { class: 'rx-head' }, el('b', {}, `Session ${s.n}`), el('span', { class: 'chip ' + cls }, label),
        el('span', { class: 'meta' }, `Started ${when(s.started)}` + (s.ended ? ` · ended ${when(s.ended)}` : ` · last saved ${when(s.updated)}`))),
      sum.length ? el('ul', { class: 'rr-sum' }, ...sum.map((x) => el('li', {}, x))) : el('p', { class: 'meta' }, 'Nothing saved in this session yet.'),
      notes,
      el('div', { class: 'row', style: 'margin-top:6px' }, ...btns));
  }

  function drawList() {
    const host = $('#rr-list'); host.innerHTML = '';
    const r = recordRoom.load();
    const cs = Object.values(r.clients).sort((a, b) => Math.max(...b.sessions.map((s) => s.updated), b.created) - Math.max(...a.sessions.map((s) => s.updated), a.created));
    if (!cs.length) { host.append(el('p', { class: 'meta' }, 'No clients yet. Enter a phone number above to add one.')); return; }
    const tb = el('tbody');
    cs.forEach((c) => {
      const last = c.sessions[c.sessions.length - 1];
      const st = last ? (isOpen(r, c.phone, last.id) ? 'active' : last.status === 'active' ? 'paused' : last.status) : null;
      tb.append(el('tr', { class: c.phone === selected ? 'sel' : '' },
        el('td', {}, c.name || '—'), el('td', {}, fmt(c.phone)), el('td', {}, String(c.sessions.length)),
        el('td', {}, last ? `Session ${last.n}: ` : '', st ? el('span', { class: 'chip ' + STATUS[st][1] }, STATUS[st][0]) : 'No sessions'),
        el('td', {}, el('button', { type: 'button', class: 'ghost', onclick: () => { selected = c.phone; drawAll(); $('#rr-client').scrollIntoView({ behavior: 'smooth' }); } }, 'Open'))));
    });
    host.append(el('div', { class: 'q-table' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Name', 'Phone', 'Sessions', 'Latest', ''].map((h) => el('th', {}, h)))), tb)));
  }

  const drawAll = () => { drawActive(); drawClient(); drawList(); };

  // Find a client, or offer to create one.
  $('#rr-find').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('#rr-msg'); msg.textContent = '';
    const phone = normal($('#rr-phone').value);
    if (!phone) { msg.textContent = 'Please enter a 10-digit phone number.'; $('#rr-phone').focus(); return; }
    const r = recordRoom.load();
    if (r.clients[phone]) { selected = phone; drawAll(); $('#rr-client').scrollIntoView({ behavior: 'smooth' }); return; }
    const nm = $('#rr-name').value.trim();
    msg.textContent = '';
    msg.append(`No record for ${fmt(phone)}. `, el('button', { type: 'button', onclick: () => { recordRoom.start(phone, nm); location.reload(); } }, `Create record${nm ? ' for ' + nm : ''} and start session 1`));
  });

  // Backup: download every record as a file, or restore from one (adds clients and sessions it does not have).
  $('#rr-export').addEventListener('click', () => {
    recordRoom.sync();
    const r = recordRoom.load();
    const blob = new Blob([JSON.stringify({ app: 'mind-skills-lab', saved: Date.now(), clients: r.clients }, null, 1)], { type: 'application/json' });
    const a = el('a', { href: URL.createObjectURL(blob), download: `record-room-backup-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
    $('#rr-io').textContent = 'Backup downloaded.';
  });
  $('#rr-import').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || typeof data.clients !== 'object') throw new Error('not a backup');
      const r = recordRoom.load(); let added = 0;
      Object.values(data.clients).forEach((c) => {
        if (!normal(c.phone) || !Array.isArray(c.sessions)) return;
        const mine = r.clients[c.phone] || (r.clients[c.phone] = { ...c, sessions: [] });
        c.sessions.forEach((s) => { if (!mine.sessions.some((x) => x.id === s.id)) { mine.sessions.push({ ...s, status: s.status === 'active' ? 'paused' : s.status }); added++; } });
        mine.sessions.sort((a, b) => a.n - b.n);
      });
      recordRoom.save(r);
      $('#rr-io').textContent = `Restored ${added} session${added === 1 ? '' : 's'}.`;
      drawAll();
    } catch { $('#rr-io').textContent = 'That file is not a Record room backup.'; }
    e.target.value = '';
  });

  drawAll();
})();
