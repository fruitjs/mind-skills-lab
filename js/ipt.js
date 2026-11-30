// Each story: list of beats. Each beat: context, their line, choices [text, connection delta, mood delta, feedback].
const STORIES = [
  {
    id: 'dispute', area: 'Role dispute', title: 'The chores standoff', who: 'Arjun, your flatmate',
    intro: 'You and Arjun have been arguing for weeks about the kitchen. Tonight the sink is full again.',
    beats: [
      { them: 'Arjun: "Why are you staring at the sink like that? Just say it."', choices: [
        ['"You never clean up. You\'re so selfish."', -20, -10, 'Blaming with "never" and a label usually makes people defend themselves rather than listen.'],
        ['"I\'m frustrated about the dishes. Can we talk about it for a minute?"', 15, 5, 'Naming your feeling and inviting a talk opens the door. This is the start of a clear request.'],
        ['"Nothing. It\'s fine." (It isn\'t.)', -5, -15, 'Avoiding the dispute keeps the peace for now, but resentment tends to grow and mood drops.'],
      ] },
      { them: 'Arjun: "I\'ve been working double shifts. I don\'t have time to do everything perfectly."', choices: [
        ['"That sounds exhausting. I didn\'t know your shifts had doubled."', 20, 5, 'Validating his side doesn\'t mean giving up yours. It lowers the temperature.'],
        ['"Everyone\'s busy. That\'s not an excuse."', -15, -5, 'Dismissing his stress turns this into a contest about who suffers more.'],
        ['"So it\'s my job then?"', -10, -5, 'Sarcasm signals hurt but hides the real request.'],
      ] },
      { them: 'Arjun: "So what do you actually want?"', choices: [
        ['"Could we each take three nights a week, and do a quick check-in on Sunday?"', 20, 15, 'A specific, fair proposal with room to adjust. IPT calls this renegotiating role expectations.'],
        ['"I want you to just be better."', -10, -5, 'Vague requests are hard to act on, so the dispute keeps cycling.'],
        ['"Forget it. I\'ll do it all myself."', -10, -15, 'Giving up resolves the argument but not the underlying role dispute.'],
      ] },
    ],
  },
  {
    id: 'transition', area: 'Role transition', title: 'First month in a new city', who: 'Meera, a coursemate',
    intro: 'You moved for your master\'s. Home feels far away, and you haven\'t made friends yet. Meera sits next to you after a lecture.',
    beats: [
      { them: 'Meera: "That lecture was a lot. Are you from around here?"', choices: [
        ['"No, I moved last month. It\'s been a big change, honestly."', 15, 10, 'Sharing a little about the transition invites connection. People often relate.'],
        ['"Yeah." (You pack up quickly.)', -10, -10, 'Withdrawing protects you from awkwardness but keeps you isolated, which feeds low mood during transitions.'],
        ['"No. I hate it here. Everything was better at home."', -5, -10, 'Grieving the old role is normal. Leading with it can make it harder to build the new one.'],
      ] },
      { them: 'Meera: "Same, I\'m from Pune. Some of us are getting chai on Friday. Want to come?"', choices: [
        ['"I\'d like that. Can you send me the details?"', 20, 15, 'Saying yes to small social steps builds the new role. It\'s like an exposure step for loneliness.'],
        ['"Maybe. I\'m pretty busy." (You\'re not.)', -10, -5, 'Avoidance feels safer but quietly closes doors.'],
        ['"Why are you inviting me?"', -10, -5, 'Suspicion often comes from anxiety. The invitation is probably just friendly.'],
      ] },
      { them: 'Friday. Someone asks: "So what do you miss most about home?"', choices: [
        ['"My family\'s Sunday lunches. I\'m figuring out what my weekends look like here."', 15, 15, 'Holding both the loss and the new chapter is the heart of working through a role transition.'],
        ['"Nothing, I\'m fine." (Change topic.)', -5, -5, 'Hiding the loss can make it harder for new friends to know you.'],
        ['(Talk for ten minutes about everything that\'s wrong here.)', -10, -10, 'Venting can help, but in a first meeting it can overwhelm people.'],
      ] },
    ],
  },
  {
    id: 'grief', area: 'Grief', title: 'After Nani', who: 'Your cousin Kabir',
    intro: 'Your grandmother died two months ago. You\'ve been keeping busy and not talking about it. Kabir calls.',
    beats: [
      { them: 'Kabir: "Hey. I\'ve been thinking about Nani a lot this week. How are you doing?"', choices: [
        ['"Honestly? I\'ve been avoiding thinking about her. It hurts."', 20, 10, 'Naming the avoidance is a big step. IPT helps people grieve by talking about the person and the relationship.'],
        ['"I\'m fine. Busy with college."', -10, -10, 'Keeping busy can delay grief, but it often shows up later as low mood or irritability.'],
        ['"Let\'s not talk about that."', -5, -5, 'It\'s okay to set limits. Shutting the topic every time can leave grief unprocessed.'],
      ] },
      { them: 'Kabir: "I keep remembering her mango pickle. Do you remember anything like that?"', choices: [
        ['"She used to tell me stories while she oiled my hair. I miss that."', 20, 15, 'Remembering specific moments, good and hard, is how grief moves. Tears are a normal part of it.'],
        ['"I don\'t want to remember. It makes it worse."', -5, -10, 'Memories can feel painful at first. Avoiding them entirely tends to keep the pain stuck.'],
        ['"She could be really strict too, you know."', 10, 5, 'Mixed feelings are part of real relationships. IPT encourages seeing the whole person.'],
      ] },
      { them: 'Kabir: "Want to visit her place together next weekend?"', choices: [
        ['"Yes. It\'ll be hard, but I think I need it."', 20, 15, 'Reconnecting with others who shared the loss rebuilds support. This is reinvesting in relationships.'],
        ['"Not yet. Can we talk again next week instead?"', 10, 5, 'Choosing your own pace while staying connected is a healthy middle path.'],
        ['"No." (You hang up soon after.)', -15, -15, 'Isolation after a loss is a common path into depression. Reaching back out later is always possible.'],
      ] },
    ],
  },
  {
    id: 'deficit', area: 'Interpersonal sensitivity', title: 'The group project', who: 'Your project group',
    intro: 'You find it hard to speak up in groups and often feel left out. Your team is dividing tasks on a call.',
    beats: [
      { them: 'Leader: "Okay, I\'ll do the intro, Sam does analysis. Anyone want the literature review?"', choices: [
        ['"I can take the literature review."', 15, 10, 'A short, clear statement is enough. Speaking once makes the next time easier.'],
        ['(Stay quiet and get assigned the part nobody wanted.)', -10, -10, 'Staying silent avoids discomfort now but builds resentment and the belief that you don\'t matter.'],
        ['(Message one friend privately to complain.)', -5, -5, 'Seeking support is good, but it doesn\'t change the group pattern.'],
      ] },
      { them: 'Sam: "Can you also do the slides? You\'re good at design."', choices: [
        ['"Thanks! I can do slides if someone else takes the references."', 15, 10, 'Accepting praise and negotiating fairly. This is assertive, not selfish.'],
        ['"Sure, I\'ll do everything." (Silently overwhelmed.)', 0, -15, 'Over-agreeing to be liked is common in interpersonal sensitivity. It costs you later.'],
        ['"No. Do it yourself."', -15, -5, 'Setting limits is important, but the tone here damages the relationship.'],
      ] },
      { them: 'After the call, the leader messages: "Thanks for speaking up today, that helped."', choices: [
        ['"Thanks for saying that. I\'m trying to share more in groups."', 15, 15, 'Letting people know you a little more deepens connection. Notice this evidence against "nobody wants me here".'],
        ['"I didn\'t really do much." ', -5, -5, 'Discounting positive feedback keeps old beliefs in place.'],
        ['(Leave it on read.)', -5, -5, 'Small replies build relationships over time.'],
      ] },
    ],
  },
];

let cur = null, beat = 0, conn = 50, mood = 50;
const done = () => store.get('ipt-done', {});

function picker() {
  $('#story').classList.add('hidden');
  const p = $('#picker'); p.classList.remove('hidden'); p.innerHTML = '';
  const d = done();
  p.append(el('p', { class: 'meta' }, `Stories finished: ${Object.keys(d).length} of ${STORIES.length}. Each one takes about 5 minutes; play all four for the full campaign.`));
  const grid = el('div', { class: 'grid' });
  STORIES.forEach((s) => grid.append(el('button', { class: 'tile', style: '--c:var(--ipt);text-align:left;font-weight:400', onclick: () => start(s) },
    el('span', { class: 'tag' }, s.area + (d[s.id] ? ' · done ✓' : '')), el('h3', {}, s.title), el('p', {}, 'With ' + s.who))));
  p.append(grid);
}
function meters() {
  $('#m-conn').style.width = conn + '%'; $('#m-mood').style.width = mood + '%';
}
function start(s) {
  cur = s; beat = 0; conn = 50; mood = 50;
  $('#picker').classList.add('hidden'); $('#story').classList.remove('hidden');
  $('#s-title').textContent = `${s.area}: ${s.title}`;
  $('#convo').innerHTML = ''; $('#convo').append(el('p', { class: 'lede' }, s.intro));
  meters(); showBeat();
}
function showBeat() {
  const ch = $('#choices'); ch.innerHTML = '';
  if (beat >= cur.beats.length) return finish();
  const b = cur.beats[beat];
  $('#convo').append(el('div', { class: 'bubble them' }, b.them));
  shuffle(b.choices).forEach(([t, c, m, fb]) => ch.append(el('button', { onclick: () => {
    conn = Math.max(0, Math.min(100, conn + c)); mood = Math.max(0, Math.min(100, mood + m)); meters();
    $('#convo').append(el('div', { class: 'bubble you' }, t), el('div', { class: 'feedback ' + (c > 0 ? 'good' : 'warn') }, fb));
    beat++; showBeat();
  } }, t)));
}
function finish() {
  const d = done(); d[cur.id] = { conn, mood }; store.set('ipt-done', d);
  const good = conn >= 75;
  $('#choices').append(el('div', { class: 'feedback ' + (good ? 'good' : '') },
    el('strong', {}, good ? 'Connection grew. ' : 'Story ended. '),
    good ? 'Your choices kept the relationship open and your mood lifted. ' : 'Try again and notice how different words change the path. ',
    'IPT\'s core idea: improving how we handle relationships often improves how we feel.'),
  el('div', { class: 'row' }, el('button', { onclick: () => start(cur) }, 'Replay'), el('button', { class: 'ghost', onclick: picker }, 'Choose another story')));
}
$('#back').addEventListener('click', picker);

// Relationship map: add, edit, drag between circles, delete. Saved in this browser.
const RINGS = { 1: 65, 2: 120, 3: 170 };
const CLOSE = { 1: 'Very close', 2: 'Close', 3: 'Somewhat' };
const FEEL = ['Supportive', 'Mixed', 'Strained'];
const ROLE = ['', 'Partner', 'Family', 'Friend', 'Work or study', 'Other'];
const FEELCOL = { Supportive: 'var(--good)', Mixed: 'var(--cbt)', Strained: 'var(--warn)' };
const invGet = () => store.get('ipt-inv', []);
const invSet = (l) => store.set('ipt-inv', l);
const SVGNS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs, text) => { const n = document.createElementNS(SVGNS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); if (text != null) n.textContent = text; return n; };

function positions(list) {
  const by = { 1: [], 2: [], 3: [] };
  list.forEach((p, i) => by[p.c].push(i));
  const pos = [];
  Object.entries(by).forEach(([c, idx]) => idx.forEach((i, k) => {
    const a = list[i].a ?? ((k / idx.length) * Math.PI * 2 - Math.PI / 2 + c * 0.4);
    pos[i] = [200 + RINGS[c] * Math.cos(a), 200 + RINGS[c] * Math.sin(a)];
  }));
  return pos;
}
function svgPoint(svg, e) { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }

function drawMap() {
  const list = invGet();
  const svg = $('#inv-map');
  svg.innerHTML = '';
  [170, 120, 65].forEach((r) => svg.append(sv('circle', { cx: 200, cy: 200, r, fill: 'none', stroke: 'var(--border)', 'stroke-width': 2 })));
  svg.append(sv('circle', { cx: 200, cy: 200, r: 20, fill: 'var(--accent)' }), sv('text', { x: 200, y: 205, 'text-anchor': 'middle', fill: 'var(--bg)', 'font-size': 13, 'font-weight': 700 }, 'You'));
  const pos = positions(list);
  list.forEach((p, i) => {
    const [x, y] = pos[i];
    const g = sv('g', { class: 'inv-node', tabindex: 0, role: 'button', 'aria-label': `${p.n}, ${CLOSE[p.c]}, ${p.f}. Drag to change closeness, or press Enter to edit.`, transform: `translate(${x} ${y})` });
    g.append(sv('circle', { r: 16, fill: FEELCOL[p.f], stroke: 'var(--surface)', 'stroke-width': 2 }), sv('text', { y: 30, 'text-anchor': 'middle', fill: 'var(--text)', 'font-size': 12 }, p.n));
    let drag = null;
    g.addEventListener('pointerdown', (e) => { drag = { moved: false }; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const pt = svgPoint(svg, e);
      drag.moved = drag.moved || Math.hypot(pt.x - x, pt.y - y) > 6;
      if (drag.moved) { g.setAttribute('transform', `translate(${pt.x} ${pt.y})`); drag.pt = pt; g.classList.add('dragging'); }
    });
    g.addEventListener('pointerup', () => {
      if (!drag) return;
      const d = drag; drag = null;
      if (!d.moved) { editFocus(i); return; }
      const dx = d.pt.x - 200, dy = d.pt.y - 200, r = Math.hypot(dx, dy);
      const l = invGet();
      l[i].c = r < 92 ? 1 : r < 145 ? 2 : 3;
      l[i].a = Math.atan2(dy, dx);
      invSet(l); drawMap(); drawEdit();
    });
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); editFocus(i); } });
    svg.append(g);
  });
  const tip = $('#inv-tip');
  if (!list.length) { tip.classList.add('hidden'); return; }
  tip.classList.remove('hidden');
  const strained = list.filter((p) => p.f === 'Strained').length, close = list.filter((p) => p.c == 1).length;
  tip.textContent = close === 0 ? 'Your inner circle is empty right now. In IPT, building even one closer connection is a common goal.'
    : strained ? `${strained} relationship(s) feel strained. A therapist might explore what each of you expects from the other.`
    : 'You have supportive people close by. Notice who you could lean on this week.';
}

function editFocus(i) {
  const row = document.querySelector(`#inv-edit [data-i="${i}"]`);
  if (!row) return;
  row.open = true;
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  row.querySelector('input')?.focus({ preventScroll: true });
}

function drawEdit() {
  const host = $('#inv-edit'); host.innerHTML = '';
  const list = invGet();
  if (!list.length) return;
  host.append(el('h3', { style: 'margin-top:18px' }, `Edit your map (${list.length} ${list.length === 1 ? 'person' : 'people'})`));
  list.forEach((p, i) => {
    const upd = (k, v) => { const l = invGet(); l[i][k] = v; if (k === 'c') delete l[i].a; invSet(l); drawMap(); };
    const sel = (opts, val, k, label, lab = (o) => o || '—') => {
      const s = el('select', { 'aria-label': label }, ...opts.map((o) => el('option', { value: o }, lab(o))));
      s.value = String(val ?? ''); s.addEventListener('change', () => { upd(k, k === 'c' ? +s.value : s.value); sumUpd(); }); return s;
    };
    const name = el('input', { type: 'text', value: p.n, maxlength: '14', 'aria-label': 'Name or initials' });
    name.addEventListener('input', () => { if (name.value.trim()) { upd('n', name.value.trim()); sumUpd(); } });
    const note = el('textarea', { rows: '2', maxlength: '300', placeholder: 'Notes: what you value, what is hard, what you would like to change' });
    note.value = p.note || '';
    note.addEventListener('input', () => upd('note', note.value));
    const del = el('button', { type: 'button', class: 'ghost', onclick: (e) => {
      if (e.target.dataset.arm !== '1') { e.target.dataset.arm = '1'; e.target.textContent = 'Click again to remove'; return; }
      const l = invGet(); l.splice(i, 1); invSet(l); drawMap(); drawEdit();
    } }, 'Remove');
    const summary = el('summary', { class: 'inv-sum' });
    const sumUpd = () => { const q = invGet()[i]; summary.replaceChildren(el('span', { class: 'inv-dot', style: `background:${FEELCOL[q.f]}` }), el('b', {}, q.n), el('span', { class: 'meta' }, ` · ${CLOSE[q.c]} · ${q.f}${q.r ? ' · ' + q.r : ''}`)); };
    sumUpd();
    host.append(el('details', { class: 'inv-row', 'data-i': i }, summary,
      el('div', { class: 'inv-fields' },
        el('label', {}, 'Name', name),
        el('label', {}, 'Closeness', sel(['1', '2', '3'], p.c, 'c', 'Closeness', (o) => CLOSE[o])),
        el('label', {}, 'How it feels', sel(FEEL, p.f, 'f', 'How it feels')),
        el('label', {}, 'Relationship', sel(ROLE, p.r, 'r', 'Relationship')),
        el('label', { style: 'grid-column:1/-1' }, 'Notes', note)),
      el('div', { class: 'row', style: 'margin-top:8px' }, del, el('span', { class: 'meta' }, 'Changes save automatically.'))));
  });
  host.append(el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { type: 'button', class: 'ghost', onclick: (e) => {
    if (e.target.dataset.arm !== '1') { e.target.dataset.arm = '1'; e.target.textContent = 'Click again to clear the whole map'; return; }
    invSet([]); drawMap(); drawEdit();
  } }, 'Clear map')));
}

$('#inv-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = $('#inv-name').value.trim().slice(0, 14); if (!n) return;
  const list = invGet(); list.push({ n, c: +$('#inv-close').value, f: $('#inv-feel').value, r: $('#inv-role').value }); invSet(list);
  $('#inv-name').value = ''; drawMap(); drawEdit();
});

setupTabs(); picker(); drawMap(); drawEdit();
