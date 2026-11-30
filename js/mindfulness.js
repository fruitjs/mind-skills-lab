const PATTERNS = {
  coh: [['Breathe in', 5, 1], ['Breathe out', 5, 0.4]],
  box: [['Breathe in', 4, 1], ['Hold', 4, 1], ['Breathe out', 4, 0.4], ['Hold', 4, 0.4]],
  long: [['Breathe in', 4, 1], ['Breathe out', 6, 0.4]],
};
makePacer({
  orb: $('#orb'), label: $('#plabel'), button: $('#pstart'),
  pattern: () => PATTERNS[$('#pat').value], total: () => +$('#dur').value,
  onDone: () => { const n = store.get('mind-breaths', 0) + 1; store.set('mind-breaths', n); },
});

// Leaves
let leaves = 0;
$('#leaf-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = $('#leaf-txt').value.trim(); if (!t) return;
  const s = $('#stream');
  const leaf = el('div', { class: 'leaf', style: `top:${20 + Math.random() * 180}px;--dur:${12 + Math.random() * 6}s` }, t);
  leaf.addEventListener('animationend', () => leaf.remove());
  s.append(leaf);
  $('#leaf-txt').value = '';
  leaves++;
  $('#leaf-count').textContent = leaves === 1 ? 'One thought placed. Notice: you are the one watching, not the thought.'
    : `${leaves} thoughts have floated by. Thoughts come and go; you stay.`;
});

// Defusion
const FRAMES = [
  (t) => t,
  (t) => `I'm having the thought that ${t.charAt(0).toLowerCase() + t.slice(1)}.`,
  (t) => `I notice I'm having the thought that ${t.charAt(0).toLowerCase() + t.slice(1)}.`,
  (t) => `Ah, there's my mind again, telling the old "${t}" story. Thanks, mind.`,
];
const NOTES = [
  'Read it as you usually think it. How much does it grip you?',
  'Adding a frame creates a little distance between you and the thought.',
  'Now you are observing yourself having it.',
  'Naming the story, with a little warmth or humour, helps you hold it lightly. The thought may still be there, and that is okay.',
];
let di = 0, grips = [];
function defuse() {
  const box = $('#defuse'); box.innerHTML = '';
  const t = $('#d-txt').value.trim();
  if (!t) { box.append(el('p', { class: 'meta' }, 'Type a thought above to begin.')); return; }
  if (di >= FRAMES.length) {
    box.append(el('div', { class: 'feedback good' }, el('strong', {}, `Grip: ${grips.join(' → ')}. `), 'Defusion doesn\'t argue with the thought or try to delete it. It changes your relationship to it.'),
      el('button', { class: 'ghost', onclick: () => { di = 0; grips = []; defuse(); } }, 'Try again'));
    return;
  }
  box.append(el('p', { class: 'meta' }, `Step ${di + 1} of ${FRAMES.length}. ${NOTES[di]}`), el('div', { class: 'thought' }, FRAMES[di](t)),
    el('label', {}, 'How much does it grip you? (0 to 10)'));
  const row = el('div', { class: 'row' });
  for (let i = 0; i <= 10; i++) row.append(el('button', { class: 'ghost', style: 'padding:6px 10px', onclick: () => { grips.push(i); di++; defuse(); } }, String(i)));
  box.append(row);
}
$('#d-txt').addEventListener('input', () => { if (di === 0) defuse(); });

// Grounding
const SENSES = [[5, 'things you can see'], [4, 'things you can touch'], [3, 'things you can hear'], [2, 'things you can smell'], [1, 'thing you can taste']];
let gi = 0;
function ground() {
  const box = $('#ground'); box.innerHTML = '';
  if (gi >= SENSES.length) {
    box.append(el('p', {}, 'You are here, now. Take one slow breath before you move on.'), el('button', { class: 'ghost', onclick: () => { gi = 0; ground(); } }, 'Start again')); return;
  }
  const [n, s] = SENSES[gi];
  box.append(el('div', { class: 'row' }, el('div', { class: 'big-letter' }, n), el('h3', { style: 'margin:0' }, s)));
  const inputs = el('div', { class: 'options' });
  for (let i = 0; i < n; i++) inputs.append(el('input', { type: 'text', 'aria-label': `${s} ${i + 1}` }));
  box.append(inputs, el('button', { onclick: () => { gi++; ground(); } }, gi < 4 ? 'Next sense' : 'Finish'));
}

// Values
const VALUES = ['Kindness', 'Courage', 'Honesty', 'Learning', 'Family', 'Friendship', 'Health', 'Creativity', 'Adventure', 'Fairness', 'Faith or spirituality', 'Independence', 'Contribution', 'Patience', 'Fun', 'Nature', 'Loyalty', 'Growth', 'Calm', 'Justice'];
let picked = store.get('act-values', []);
function values() {
  const v = $('#vals'); v.innerHTML = '';
  VALUES.forEach((x) => {
    const on = picked.includes(x);
    v.append(el('button', { class: on ? '' : 'ghost', 'aria-pressed': on, style: 'padding:6px 12px;border-radius:999px', onclick: () => {
      if (on) picked = picked.filter((y) => y !== x); else if (picked.length < 5) picked.push(x);
      store.set('act-values', picked); values();
    } }, x));
  });
  const s = $('#vstep'); s.innerHTML = '';
  if (!picked.length) return;
  const saved = store.get('act-step', {});
  const sel = el('select', { id: 'vsel', 'aria-label': 'Value' }, ...picked.map((p) => el('option', p === saved.v ? { selected: '' } : {}, p)));
  const inp = el('input', { type: 'text', id: 'vin', placeholder: 'Call my brother on Thursday evening', value: saved.a || '' });
  s.append(el('label', {}, 'This week, one small step toward'), sel, el('label', {}, 'My step'), inp,
    el('p', { class: 'meta' }, 'Expect difficult thoughts and feelings to come along. ACT asks: can you make room for them and take the step anyway?'),
    el('button', { onclick: () => { store.set('act-step', { v: sel.value, a: inp.value }); s.append(el('p', { class: 'score' }, 'Saved. Come back next week and see how it went.')); } }, 'Save my step'));
}

setupTabs(); defuse(); ground(); values();
