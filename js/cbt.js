const TRAPS = {
  allnothing: ['All-or-nothing thinking', 'Seeing things in only two categories, like total success or total failure.'],
  catastrophe: ['Catastrophising', 'Jumping to the worst possible outcome and treating it as likely.'],
  mindreading: ['Mind reading', 'Assuming you know what others think, usually something negative about you.'],
  fortune: ['Fortune telling', 'Predicting the future negatively as if it were already fact.'],
  overgeneral: ['Overgeneralising', 'Drawing a sweeping rule from one event, often with "always" or "never".'],
  filter: ['Mental filter', 'Focusing on one negative detail and ignoring the positives.'],
  discount: ['Discounting the positive', 'Deciding good things "don\'t count".'],
  should: ['"Should" statements', 'Rigid rules about how you or others must behave.'],
  label: ['Labelling', 'Attaching a global label to yourself or others from one action.'],
  personal: ['Personalisation', 'Blaming yourself for things outside your control.'],
  emotional: ['Emotional reasoning', 'Treating a feeling as proof: "I feel it, so it must be true."'],
  magnify: ['Magnifying or minimising', 'Blowing up mistakes and shrinking strengths.'],
};

const CASES = [
  // Level 1: one clear trap, 3 options
  { l: 1, t: 'I got one question wrong in the exam. I\'m a complete failure.', a: 'allnothing', why: 'One mistake is treated as total failure. Balanced: "I got most of it right and can review that topic."' },
  { l: 1, t: 'My heart is racing. Something terrible is about to happen.', a: 'catastrophe', why: 'A body sensation becomes a disaster story. Balanced: "My heart is racing because I\'m anxious. This feeling will pass."' },
  { l: 1, t: 'She yawned while I was talking. She thinks I\'m boring.', a: 'mindreading', why: 'You can\'t see her thoughts; she may simply be tired. Balanced: "I don\'t know why she yawned."' },
  { l: 1, t: 'I\'ll definitely mess up the interview tomorrow.', a: 'fortune', why: 'A prediction is stated as fact. Balanced: "I\'m nervous, and I\'ve prepared. I can\'t know how it will go."' },
  { l: 1, t: 'I missed the bus again. Nothing ever goes right for me.', a: 'overgeneral', why: '"Nothing ever" turns one event into a life rule. Balanced: "Missing the bus is annoying. Plenty has gone right this week."' },
  { l: 1, t: 'I should never feel nervous before speaking.', a: 'should', why: 'A rigid rule makes normal nerves feel like failure. Balanced: "Most people feel nervous. I can speak while nervous."' },
  // Level 2: subtler, 4 options
  { l: 2, t: 'The review had ten good points and one suggestion. All I can think about is the suggestion.', a: 'filter', why: 'One detail filters out the rest. Try listing the ten good points too.' },
  { l: 2, t: 'They only praised my work because they\'re being polite.', a: 'discount', why: 'Good feedback is explained away. Balanced: "Maybe they meant it."' },
  { l: 2, t: 'I forgot her birthday. I\'m a terrible friend.', a: 'label', why: 'One lapse becomes a global identity. Balanced: "I forgot, which I regret. I can apologise and make it up."' },
  { l: 2, t: 'My parents argued tonight. It\'s my fault for coming home late.', a: 'personal', why: 'You take responsibility for something with many causes. Ask: "What else contributed?"' },
  { l: 2, t: 'I feel guilty, so I must have done something wrong.', a: 'emotional', why: 'Feelings are real but not evidence. Check the facts separately from the feeling.' },
  { l: 2, t: 'My small typo ruined the whole presentation, and my research doesn\'t really matter.', a: 'magnify', why: 'The mistake is magnified and the strength minimised. Balanced: "A typo is minor. The research was solid."' },
  // Level 3: realistic, 5 options, sometimes two traps (accept either)
  { l: 3, t: 'My friend hasn\'t replied in three hours. She\'s angry with me and our friendship is over.', a: 'mindreading', also: ['catastrophe', 'fortune'], why: 'Mind reading (she\'s angry) plus catastrophising (friendship over). Many reasons explain a slow reply.' },
  { l: 3, t: 'If I don\'t get a perfect score, there\'s no point even applying to that programme.', a: 'allnothing', also: ['catastrophe'], why: 'Only "perfect" counts. Programmes consider far more than one score.' },
  { l: 3, t: 'My supervisor frowned when she read my report. I\'m going to be let go.', a: 'catastrophe', also: ['mindreading', 'fortune'], why: 'A frown leads straight to job loss. Balanced: "I don\'t know what the frown meant. I could ask for feedback."' },
  { l: 3, t: 'Everyone else at the party looked comfortable. I\'m just socially awkward and always will be.', a: 'label', also: ['overgeneral', 'fortune'], why: 'Labelling plus a permanent prediction. Others\' outsides are being compared with your insides.' },
  { l: 3, t: 'I should be over this breakup by now. Something is wrong with me.', a: 'should', also: ['label'], why: 'A timeline rule for grief. Healing has no fixed schedule.' },
  { l: 3, t: 'I passed, but only because the test was easy.', a: 'discount', why: 'Your effort is cancelled out. Balanced: "I passed and I prepared for it."' },
];
const LEVELS = { 1: ['Level 1 · Rookie', 3], 2: ['Level 2 · Investigator', 4], 3: ['Level 3 · Senior detective', 5] };

let state = store.get('cbt-game', { i: 0, score: 0, order: null });
if (!state.order) state.order = [1, 2, 3].flatMap((l) => shuffle(CASES.map((c, i) => [c, i]).filter(([c]) => c.l === l).map(([, i]) => i)));

function render() {
  const g = $('#game');
  g.innerHTML = '';
  $('#score').textContent = state.score;
  $('#bar').style.width = (state.i / state.order.length) * 100 + '%';
  if (state.i >= state.order.length) {
    $('#lvl-name').textContent = 'Case files closed';
    g.append(
      el('p', {}, `You solved ${state.score} of ${state.order.length} cases on the first try.`),
      el('p', { class: 'lede' }, 'The real skill is catching these traps in your own head. Try the thought record tab next.'),
      el('button', { onclick: () => { state = { i: 0, score: 0, order: null }; store.set('cbt-game', state); location.reload(); } }, 'Play again'),
    );
    return;
  }
  const c = CASES[state.order[state.i]];
  const [name, n] = LEVELS[c.l];
  $('#lvl-name').textContent = name;
  const wrongPool = shuffle(Object.keys(TRAPS).filter((k) => k !== c.a && !(c.also || []).includes(k)));
  const opts = shuffle([c.a, ...wrongPool.slice(0, n - 1)]);
  g.append(el('p', { class: 'meta' }, `Case ${state.i + 1} of ${state.order.length}. Which thinking trap is strongest here?`), el('div', { class: 'thought' }, '"' + c.t + '"'));
  const box = el('div', { class: 'options' });
  let answered = false;
  opts.forEach((k) => {
    const b = el('button', {
      onclick: () => {
        if (answered) return;
        answered = true;
        const ok = k === c.a || (c.also || []).includes(k);
        if (ok) state.score++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.dataset.k === c.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        g.append(
          el('div', { class: 'feedback ' + (ok ? 'good' : 'warn') }, el('strong', {}, ok ? 'Good catch. ' : `This one is mainly ${TRAPS[c.a][0].toLowerCase()}. `), c.why),
          el('button', { onclick: () => { state.i++; store.set('cbt-game', state); render(); } }, 'Next case'),
        );
        $('#score').textContent = state.score;
        store.set('cbt-game', state);
      },
    }, el('strong', {}, TRAPS[k][0]), el('br'), el('span', { class: 'meta' }, TRAPS[k][1]));
    b.dataset.k = k;
    box.append(b);
  });
  g.append(box);
}

// Thought record
const sel = $('#tr-trap');
sel.append(el('option', { value: '' }, 'Not sure'));
Object.entries(TRAPS).forEach(([k, [n]]) => sel.append(el('option', { value: k }, n)));
['e1', 'e2'].forEach((id) => $('#tr-' + id).addEventListener('input', (e) => { $('#tr-' + id + 'o').textContent = e.target.value; }));
function renderRecords() {
  const list = store.get('cbt-records', []);
  const box = $('#tr-list');
  if (!list.length) { box.textContent = 'None yet.'; return; }
  box.innerHTML = '';
  list.slice().reverse().forEach((r) => box.append(el('details', {},
    el('summary', {}, `${r.date} · ${r.emo || 'emotion'} ${r.e1} → ${r.e2}`),
    el('p', {}, el('b', {}, 'Thought: '), r.hot), el('p', {}, el('b', {}, 'Balanced: '), r.bal))));
}
$('#tr').addEventListener('submit', (e) => {
  e.preventDefault();
  const r = { date: new Date().toLocaleDateString(), emo: $('#tr-emo').value, e1: $('#tr-e1').value, e2: $('#tr-e2').value, hot: $('#tr-hot').value, bal: $('#tr-bal').value };
  if (!r.hot.trim()) { $('#tr-msg').textContent = 'Add the automatic thought first.'; return; }
  const list = store.get('cbt-records', []); list.push(r); store.set('cbt-records', list);
  const d = r.e1 - r.e2;
  $('#tr-msg').textContent = d > 0 ? `Saved. Your rating dropped ${d} points.` : 'Saved. Even noticing the thought is a skill.';
  e.target.reset(); $('#tr-e1o').textContent = $('#tr-e2o').textContent = 60;
  renderRecords();
});

$('#guide').append(...Object.values(TRAPS).map(([n, d]) => el('details', {}, el('summary', {}, n), el('p', {}, d))));
setupTabs();
render();
renderRecords();
