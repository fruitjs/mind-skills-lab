const SKILLS = {
  wise: ['Wise mind', 'Mindfulness', 'Find the balance between emotion mind and reasonable mind before deciding.'],
  observe: ['Observe and describe', 'Mindfulness', 'Notice and put words to what is happening, without judging it.'],
  tipp: ['TIPP', 'Distress tolerance', 'Cold water, intense exercise, paced breathing or paired relaxation to bring extreme arousal down fast.'],
  stop: ['STOP', 'Distress tolerance', 'Stop, Take a step back, Observe, Proceed mindfully.'],
  accepts: ['ACCEPTS (distract)', 'Distress tolerance', 'Activities, Contributing, Comparisons, Emotions, Pushing away, Thoughts, Sensations.'],
  soothe: ['Self-soothe with senses', 'Distress tolerance', 'Comfort yourself through sight, sound, smell, taste and touch.'],
  radical: ['Radical acceptance', 'Distress tolerance', 'Fully accept a reality you cannot change, to reduce suffering on top of the pain.'],
  facts: ['Check the facts', 'Emotion regulation', 'Ask whether the emotion and its intensity fit the actual facts.'],
  opposite: ['Opposite action', 'Emotion regulation', 'When an emotion doesn\'t fit the facts, act opposite to its urge.'],
  please: ['PLEASE', 'Emotion regulation', 'Reduce vulnerability: treat illness, balanced eating, avoid mood-altering drugs, sleep, exercise.'],
  abc: ['Build positive experiences', 'Emotion regulation', 'Schedule small pleasant events and work toward values-based goals.'],
  dearman: ['DEAR MAN', 'Interpersonal effectiveness', 'Describe, Express, Assert, Reinforce; stay Mindful, Appear confident, Negotiate.'],
  give: ['GIVE', 'Interpersonal effectiveness', 'Be Gentle, act Interested, Validate, use an Easy manner, to protect a relationship.'],
  fast: ['FAST', 'Interpersonal effectiveness', 'Be Fair, no excess Apologies, Stick to values, be Truthful, to keep self-respect.'],
};
const MODCOL = { 'Mindfulness': 'var(--mind)', 'Distress tolerance': 'var(--dbt)', 'Emotion regulation': 'var(--cbt)', 'Interpersonal effectiveness': 'var(--ipt)' };

const SCEN = [
  { r: 1, s: 'You just got an upsetting text and feel a rush of rage. You\'re about to fire off a harsh reply.', a: ['stop'], why: 'STOP creates a gap between the urge and the action. Reply later from wise mind.' },
  { r: 1, s: 'Panic is at 9 out of 10. Your thoughts are racing too fast to reason with.', a: ['tipp'], why: 'At very high arousal, body-based TIPP works faster than thinking skills.' },
  { r: 1, s: 'You\'re lonely on a Sunday evening and nothing is urgent. You want to feel a bit more comforted.', a: ['soothe', 'accepts'], why: 'A warm drink, soft music or a familiar smell can soothe, or a short distraction can carry you through.' },
  { r: 1, s: 'You need to ask your roommate to stop borrowing your things without asking.', a: ['dearman'], why: 'DEAR MAN structures a clear, respectful request.' },
  { r: 1, s: 'You\'ve been sleeping four hours a night, skipping meals, and you snap at everyone.', a: ['please'], why: 'PLEASE targets the body factors that make emotions harder to manage.' },
  { r: 2, s: 'You feel intense fear before giving a class presentation, even though it is safe, and your urge is to skip it.', a: ['opposite', 'facts'], why: 'The fear is out of proportion to real danger. Opposite action means going and standing tall.' },
  { r: 2, s: 'A friend is upset and you want to stay close while you disagree with them.', a: ['give'], why: 'GIVE keeps the relationship the priority: gentle, interested, validating.' },
  { r: 2, s: 'You notice you\'ve been ruminating for an hour about a mistake at work and can\'t tell what\'s real any more.', a: ['observe', 'facts'], why: 'Naming what is happening ("I\'m having worry thoughts") is a first step out of rumination; then check the facts.' },
  { r: 2, s: 'Someone pressures you to lie for them. You want to keep your self-respect.', a: ['fast'], why: 'FAST protects your values: stay truthful and don\'t over-apologise.' },
  { r: 2, s: 'You\'re stuck at the airport after a cancelled flight. Nothing you do will change it.', a: ['radical'], why: 'Radical acceptance stops the "this shouldn\'t be happening" fight, which frees energy for next steps.' },
  { r: 3, s: 'You feel ashamed because a friend didn\'t laugh at your joke. You want to hide for days.', a: ['facts', 'opposite'], why: 'Check the facts: did you break a value? If not, opposite action means staying engaged.' },
  { r: 3, s: 'Your mood has been flat for weeks. Small pleasures have vanished from your schedule.', a: ['abc'], why: 'Building positive experiences adds back rewarding moments, one at a time.' },
  { r: 3, s: 'You must make a big decision about changing courses and feel pulled between panic and spreadsheets.', a: ['wise'], why: 'Wise mind integrates feelings and facts. Pause and ask what you know deep down.' },
  { r: 3, s: 'You\'re waiting two hours for medical test results and can\'t do anything about them yet.', a: ['accepts', 'soothe'], why: 'Distracting with activities or helping someone can carry you through a wait you can\'t control.' },
  { r: 3, s: 'Your manager keeps adding tasks. You want to say no to one, keep the job, and stay on good terms.', a: ['dearman', 'give'], why: 'Use DEAR MAN for the request with a GIVE tone to protect the relationship.' },
];

let st = store.get('dbt-game', { i: 0, score: 0, order: null });
if (!st.order) st.order = [1, 2, 3].flatMap((r) => shuffle(SCEN.map((s, i) => [s, i]).filter(([s]) => s.r === r).map(([, i]) => i)));

$('#modules').append(...Object.entries(MODCOL).map(([m, c]) => el('span', { class: 'chip', style: `border-color:${c}` }, m)));

function render() {
  const g = $('#game'); g.innerHTML = '';
  $('#score').textContent = st.score;
  $('#bar').style.width = (st.i / st.order.length) * 100 + '%';
  if (st.i >= st.order.length) {
    $('#round').textContent = 'Switchboard complete';
    g.append(el('p', {}, `You matched ${st.score} of ${st.order.length} moments with a fitting skill.`),
      el('p', { class: 'lede' }, 'In real life, more than one skill often fits. The skill you will actually use is the best one.'),
      el('button', { onclick: () => { store.set('dbt-game', { i: 0, score: 0, order: null }); location.reload(); } }, 'Play again'));
    return;
  }
  const s = SCEN[st.order[st.i]];
  $('#round').textContent = `Round ${s.r} of 3 · Moment ${st.i + 1} of ${st.order.length}`;
  const pool = shuffle(Object.keys(SKILLS).filter((k) => !s.a.includes(k))).slice(0, 2 + s.r);
  const opts = shuffle([s.a[0], ...pool]);
  g.append(el('div', { class: 'thought', style: 'font-style:normal' }, s.s), el('p', { class: 'meta' }, 'Which skill fits best?'));
  const box = el('div', { class: 'options' });
  opts.forEach((k) => {
    const [n, mod, d] = SKILLS[k];
    const b = el('button', { style: `border-left:5px solid ${MODCOL[mod]}`, onclick: () => {
      if (b.disabled) return;
      const ok = s.a.includes(k);
      if (ok) st.score++;
      [...box.children].forEach((x) => { x.disabled = true; if (s.a.includes(x.dataset.k)) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      g.append(el('div', { class: 'feedback ' + (ok ? 'good' : 'warn') }, el('strong', {}, ok ? 'Fits well. ' : `Try ${SKILLS[s.a[0]][0]}. `), s.why),
        el('button', { onclick: () => { st.i++; store.set('dbt-game', st); render(); } }, 'Next moment'));
      $('#score').textContent = st.score; store.set('dbt-game', st);
    } }, el('strong', {}, n), ' ', el('span', { class: 'meta' }, '· ' + mod), el('br'), el('span', { class: 'meta' }, d));
    b.dataset.k = k; box.append(b);
  });
  g.append(box);
}

// STOP walkthrough
const STOP = [
  ['S', 'Stop', 'Freeze. Don\'t move a muscle, don\'t say a word. Your emotions may try to make you act; you are in charge.'],
  ['T', 'Take a step back', 'Step back physically or mentally. Take one slow breath. You don\'t have to act right now.'],
  ['O', 'Observe', 'What is happening inside you? What is happening around you? What are others doing? Just notice.'],
  ['P', 'Proceed mindfully', 'Ask wise mind: what action will make this better or worse? What matters most to me here?'],
];
let si = 0;
function renderStop() {
  const box = $('#stop'); box.innerHTML = '';
  if (si >= STOP.length) {
    box.append(el('p', {}, 'You made it through STOP. Practising it when calm makes it easier to reach for when you\'re not.'),
      el('button', { class: 'ghost', onclick: () => { si = 0; renderStop(); } }, 'Start again'));
    return;
  }
  const [l, t, d] = STOP[si];
  box.append(el('div', { class: 'row' }, el('div', { class: 'big-letter' }, l), el('h3', { style: 'margin:0' }, t)),
    el('p', { style: 'margin-top:10px' }, d),
    el('textarea', { placeholder: si === 2 ? 'I notice...' : 'Optional notes for yourself', 'aria-label': 'Notes' }),
    el('div', { class: 'row', style: 'margin-top:10px' }, el('button', { onclick: () => { si++; renderStop(); } }, si < 3 ? 'Next step' : 'Finish')));
}

makePacer({ orb: $('#orb'), label: $('#plabel'), button: $('#pstart'), pattern: () => [['Breathe in', 4, 1], ['Breathe out', 6, 0.4]], total: 120 });
setupTabs(); render(); renderStop();
