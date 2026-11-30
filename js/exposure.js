const EX = {
  dogs: [['Look at photos of small dogs', 20], ['Watch a video of dogs playing', 30], ['Stand across the street from a dog on a lead', 45], ['Stand 3 metres from a calm dog', 60], ['Pet a calm small dog with the owner holding it', 75], ['Walk past a dog off lead in a park', 90]],
  social: [['Ask a shopkeeper where something is', 20], ['Say hello to a classmate first', 30], ['Ask one question in class', 50], ['Share an opinion in a small group', 60], ['Disagree politely with someone', 75], ['Give a 3 minute talk to the class', 90]],
  lift: [['Stand next to a lift and watch it open', 15], ['Step inside a lift with the doors open', 35], ['Ride one floor with a friend', 50], ['Ride one floor alone', 65], ['Ride five floors alone', 80], ['Ride at a busy time when it is crowded', 90]],
};
let ladder = store.get('exp-ladder', []);
const save = () => store.set('exp-ladder', ladder);
const sudsCol = (s) => `hsl(${140 - s * 1.3} 55% 40%)`;

function renderLadder() {
  const ul = $('#ladder'); ul.innerHTML = '';
  ladder.sort((a, b) => a.s - b.s);
  const next = ladder.find((x) => !x.done);
  ladder.forEach((x) => {
    const best = x.log?.length ? Math.min(...x.log.map((l) => l.end)) : null;
    ul.append(el('li', { class: x.done ? 'done' : '' },
      el('span', { class: 'suds', style: `background:${sudsCol(x.s)}` }, x.s),
      el('span', { class: 'txt' }, x.t, el('br'), el('span', { class: 'meta' },
        (x.log?.length ? `${x.log.length} practice${x.log.length > 1 ? 's' : ''} · lowest end rating ${best}` : 'Not practised yet') + (x === next ? ' · next step' : ''))),
      el('button', { class: x === next ? '' : 'ghost', onclick: () => startSession(x) }, x.done ? 'Again' : 'Practise'),
      el('button', { class: 'ghost', 'aria-label': 'Remove step', onclick: () => { ladder = ladder.filter((y) => y !== x); save(); renderLadder(); } }, '✕')));
  });
  const d = ladder.filter((x) => x.done).length;
  $('#lstat').textContent = ladder.length ? `${d} of ${ladder.length} steps climbed. Start at the bottom, the lowest rung, and repeat a step until your end rating is 30 or less.` : 'Your ladder is empty.';
}
$('#add').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = $('#a-txt').value.trim(); if (!t) return;
  ladder.push({ t, s: Math.max(0, Math.min(100, +$('#a-suds').value || 0)), log: [], done: false });
  $('#a-txt').value = ''; save(); renderLadder();
});
document.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => {
  ladder = EX[b.dataset.ex].map(([t, s]) => ({ t, s, log: [], done: false })); save(); renderLadder();
}));
$('#clear').addEventListener('click', () => { ladder = []; save(); renderLadder(); });

// Practice session
let ratings = [], t0 = 0, tick = null;
function chart() {
  const svg = $('#chart');
  if (!ratings.length) { svg.innerHTML = ''; return; }
  const maxT = Math.max(5, ...ratings.map((r) => r[0]));
  const pts = ratings.map(([t, s]) => [(t / maxT) * 290 + 5, 95 - s * 0.9]);
  svg.innerHTML = '<line x1="0" x2="300" y1="68" y2="68" stroke="var(--border)" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>' +
    `<polyline fill="none" stroke="var(--exp)" stroke-width="2.5" vector-effect="non-scaling-stroke" points="${pts.map((p) => p.join(',')).join(' ')}"/>` +
    pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="var(--exp)"/>`).join('');
}
function slider(id, v) {
  return el('div', {}, el('div', { class: 'row' }, el('input', { type: 'range', id, min: 0, max: 100, value: v, 'aria-label': 'SUDS rating', style: 'flex:1', oninput: (e) => { $('#' + id + 'o').textContent = e.target.value; } }), el('output', { id: id + 'o', style: 'min-width:3ch;font-weight:700' }, v)));
}
function startSession(step) {
  $('#builder').classList.add('hidden'); $('#session').classList.remove('hidden');
  ratings = []; chart(); clearInterval(tick);
  $('#ses-title').textContent = step.t;
  $('#ses-intro').textContent = 'Before you begin, write down what you fear will happen. Then rate your anxiety right now.';
  const b = $('#ses-body'); b.innerHTML = '';
  b.append(el('label', { for: 'pred' }, 'My prediction'), el('textarea', { id: 'pred', placeholder: 'What do you fear will happen?' }),
    el('label', {}, 'Anxiety now (SUDS)'), slider('s0', step.s),
    el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { onclick: () => run(step) }, 'I\'m starting the exposure'), el('button', { class: 'ghost', onclick: back }, 'Back to ladder')));
}
function run(step) {
  const pred = $('#pred').value;
  ratings = [[0, +$('#s0').value]]; t0 = Date.now(); chart();
  const b = $('#ses-body'); b.innerHTML = '';
  const clock = el('div', { class: 'big-letter', style: 'font-size:2rem' }, '0:00');
  $('#ses-intro').textContent = 'Exposure in progress.';
  b.append(el('p', {}, 'Stay with the situation. Breathe normally, avoid distracting yourself or using safety behaviours. Every minute or two, log how anxious you feel.'),
    clock, el('label', {}, 'Anxiety right now'), slider('s1', ratings[0][1]),
    el('div', { class: 'row', style: 'margin-top:12px' },
      el('button', { onclick: () => { ratings.push([(Date.now() - t0) / 60000, +$('#s1').value]); chart(); } }, 'Log rating'),
      el('button', { class: 'ghost', onclick: () => end(step, pred) }, 'Finish session')));
  tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
}
function end(step, pred) {
  clearInterval(tick);
  if (ratings.length === 1 || ratings[ratings.length - 1][0] < (Date.now() - t0) / 60000 - 0.2) { ratings.push([(Date.now() - t0) / 60000, +$('#s1').value]); chart(); }
  const start = ratings[0][1], peak = Math.max(...ratings.map((r) => r[1])), fin = ratings[ratings.length - 1][1];
  const mins = Math.round((Date.now() - t0) / 60000);
  step.log.push({ date: new Date().toLocaleDateString(), start, peak, end: fin, mins });
  if (fin <= 30) step.done = true;
  save();
  $('#ses-intro').textContent = 'Session complete.';
  const b = $('#ses-body'); b.innerHTML = '';
  const drop = peak - fin;
  b.append(el('div', { class: 'feedback ' + (fin <= 30 ? 'good' : '') },
    el('strong', {}, `Peak ${peak}, ending ${fin}. `),
    drop >= 20 ? `Your anxiety fell ${drop} points while you stayed. That is your brain learning. ` : 'Your anxiety didn\'t drop much this time, and that\'s okay. Showing up is still learning. ',
    fin <= 30 ? 'This rung is climbed. Try the next one when you\'re ready.' : 'Repeat this step on another day until it ends at 30 or less.'),
    el('label', { for: 'learn' }, 'What actually happened, compared with your prediction?'),
    el('div', { class: 'thought', style: 'font-size:1rem' }, pred ? `You predicted: "${pred}"` : 'You didn\'t write a prediction.'),
    el('textarea', { id: 'learn', placeholder: 'What happened, what you noticed, and what you learned.' }),
    el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { onclick: back }, 'Back to ladder')));
}
function back() { clearInterval(tick); $('#session').classList.add('hidden'); $('#builder').classList.remove('hidden'); renderLadder(); }

// EMDR
const PHASES = [
  ['History and planning', 'The therapist learns your history and chooses which memories, current triggers and future goals to work on.'],
  ['Preparation', 'You learn coping skills such as a calm-place exercise, so you can settle strong feelings during and between sessions.'],
  ['Assessment', 'You identify an image of the memory, a negative belief about yourself ("I\'m powerless"), a preferred belief, and rate distress.'],
  ['Desensitisation', 'While holding the memory in mind, you follow sets of bilateral stimulation. You notice whatever comes up, then report briefly.'],
  ['Installation', 'The preferred belief ("I survived, I\'m safe now") is strengthened until it feels true.'],
  ['Body scan', 'You notice any remaining tension in the body while thinking of the memory, and process it.'],
  ['Closure', 'Every session ends with you returning to a calm state, whether or not the memory is fully processed.'],
  ['Re-evaluation', 'The next session checks what has changed and what still needs work.'],
];
$('#phases').append(...PHASES.map(([t, d], i) => el('details', {}, el('summary', {}, `Phase ${i + 1}: ${t}`), el('p', {}, d))));

const QUIZ = [
  ['Exposure therapy means being thrown straight into your worst fear.', false, 'Most exposure is graded: you start low on the ladder and climb at a pace you agree to.'],
  ['Avoiding a feared situation makes the fear stronger over time.', true, 'Avoidance brings short-term relief, which teaches the brain the situation really was dangerous.'],
  ['EMDR is something you can safely do alone using a video of moving dots.', false, 'EMDR needs a trained clinician to prepare you, pace the work and help you close each session safely.'],
  ['Exposure can still work even if anxiety doesn\'t drop much during a session.', true, 'Newer research suggests learning that feared outcomes don\'t happen matters more than the drop itself.'],
  ['EMDR requires you to describe your trauma in full detail out loud.', false, 'EMDR asks you to hold the memory in mind but does not require detailed retelling.'],
  ['Safety behaviours, like gripping a rail or carrying a lucky charm, can slow exposure progress.', true, 'They stop the brain from learning that you can cope without them.'],
  ['Exposure is used for phobias, panic, OCD, social anxiety and PTSD.', true, 'Different forms exist for each, such as exposure and response prevention for OCD and prolonged exposure for PTSD.'],
  ['EMDR is recommended by the World Health Organization for PTSD.', true, 'The WHO included trauma-focused CBT and EMDR in its 2013 guidelines for PTSD.'],
];
let qi = 0, qs = 0;
const qorder = shuffle(QUIZ);
function quiz() {
  const q = $('#quiz'); q.innerHTML = ''; $('#q-score').textContent = qs;
  if (qi >= qorder.length) {
    q.append(el('p', {}, `You got ${qs} of ${qorder.length}.`), el('button', { onclick: () => { qi = 0; qs = 0; quiz(); } }, 'Play again')); return;
  }
  const [s, ans, why] = qorder[qi];
  q.append(el('p', { class: 'meta' }, `Statement ${qi + 1} of ${qorder.length}`), el('div', { class: 'thought', style: 'font-style:normal' }, s));
  const row = el('div', { class: 'row' });
  [['Myth', false], ['Fact', true]].forEach(([l, v]) => row.append(el('button', { class: 'ghost', onclick: () => {
    if (row.dataset.done) return; row.dataset.done = 1;
    const ok = v === ans; if (ok) qs++; $('#q-score').textContent = qs;
    q.append(el('div', { class: 'feedback ' + (ok ? 'good' : 'warn') }, el('strong', {}, (ans ? 'Fact. ' : 'Myth. ')), why),
      el('button', { onclick: () => { qi++; quiz(); } }, 'Next'));
  } }, l)));
  q.append(row);
}

setupTabs(); renderLadder(); quiz();
