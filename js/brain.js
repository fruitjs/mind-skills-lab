// ---------- Brain map ----------
const LOBES = {
  frontal: ['Frontal lobe', 'Planning, decisions, personality and starting movement.', 'M62,175 C38,128 62,62 140,44 C160,40 178,38 192,38 L186,150 L150,166 C122,160 92,178 62,175 Z', [110, 105]],
  parietal: ['Parietal lobe', 'Combines touch, body position and a sense of space.', 'M192,38 C252,36 300,58 322,92 L282,142 L186,150 Z', [250, 90]],
  occipital: ['Occipital lobe', 'Vision: processes everything you see.', 'M322,92 C352,112 366,142 356,172 C340,182 312,176 292,166 L282,142 Z', [326, 140]],
  temporal: ['Temporal lobe', 'Hearing, understanding language and storing memories.', 'M150,166 L186,150 L282,142 L292,166 C272,202 222,216 172,206 C146,199 136,182 150,166 Z', [218, 182]],
  cerebellum: ['Cerebellum', 'Balance, coordination and fine-tuning movement and timing.', 'M262,190 C270,168 330,166 350,180 C362,196 340,222 305,224 C280,224 258,210 262,190 Z', [312, 206]],
  brainstem: ['Brainstem', 'Breathing, heart rate, alertness and sleep-wake cycles.', 'M232,196 L262,192 L258,284 L240,284 Z', [249, 250]],
};
const ell = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;
const AREAS = {
  prefrontal: ['Prefrontal cortex', 'Working memory, self-control and weighing up choices. CBT reappraisal and mindfulness exercise this region.', 'M62,175 C38,128 62,62 140,44 L150,42 C130,80 125,120 128,160 C110,162 88,178 62,175 Z', [92, 115]],
  motor: ['Primary motor cortex', 'Sends commands that move your muscles. It sits on a strip just in front of the central sulcus.', 'M170,40 L192,38 L186,150 L164,156 Z', [178, 70]],
  somato: ['Somatosensory cortex', 'Feels touch, pain, temperature and body position.', 'M192,38 L214,38 L208,148 L186,150 Z', [203, 100]],
  broca: ["Broca's area", 'Producing fluent speech. Damage causes halting, effortful speech.', ell(138, 150, 14, 10), [138, 150]],
  wernicke: ["Wernicke's area", 'Understanding language. Damage causes fluent speech that makes little sense.', ell(262, 150, 16, 10), [262, 150]],
  visual: ['Primary visual cortex (V1)', 'First stop in the cortex for signals from the eyes.', 'M330,100 C352,118 364,142 356,172 C346,176 334,174 326,170 C334,148 334,122 330,100 Z', [344, 138]],
  auditory: ['Primary auditory cortex (A1)', 'First stop in the cortex for sound.', ell(215, 165, 18, 8), [215, 165]],
};
const DEEP = {
  basal: ['Basal ganglia', 'Habits, choosing which action to take, and smooth movement. Linked to Parkinson\'s disease and OCD loops.', ell(168, 98, 28, 17), [168, 98]],
  thalamus: ['Thalamus', 'The relay station: passes sensory signals (except smell) on to the cortex.', ell(218, 118, 22, 14), [218, 118]],
  accumbens: ['Nucleus accumbens', 'Reward and motivation, driven by dopamine. Pleasant activities in behavioural activation engage it.', ell(146, 128, 9, 9), [146, 128]],
  hypothal: ['Hypothalamus', 'Hunger, thirst, body temperature and the stress-hormone (HPA) axis.', ell(196, 146, 13, 7), [196, 146]],
  amygdala: ['Amygdala', 'Detects threat and drives fear. Exposure therapy helps it learn that a cue is safe.', ell(180, 172, 9, 9), [180, 172]],
  hippo: ['Hippocampus', 'Forms new memories and tags them with time and place.', 'M194,176 C212,188 242,188 264,170 C268,164 260,158 254,162 C236,176 214,176 198,166 Z', [232, 182]],
};
const ALL = { ...LOBES, ...AREAS, ...DEEP };

const MAPLEVELS = [
  { name: 'Level 1 · The lobes', layer: 'lobes', q: Object.keys(LOBES) },
  { name: 'Level 2 · Cortical areas', layer: 'areas', q: Object.keys(AREAS) },
  { name: 'Level 3 · Subcortical structures', layer: 'deep', q: Object.keys(DEEP) },
];
const CLINICAL = [
  ['During a panic attack, which structure sounds the alarm while the prefrontal cortex struggles to calm it?', 'amygdala', ['hippo', 'thalamus', 'occipital']],
  ['Mindfulness practice is linked to stronger activity in which region that supports attention and self-control?', 'prefrontal', ['cerebellum', 'occipital', 'brainstem']],
  ['In PTSD, memories can feel as if they are happening now because they lack time-and-place context. Which structure adds that context?', 'hippo', ['basal', 'motor', 'accumbens']],
  ['DBT\'s TIPP uses cold water to trigger the dive reflex and slow the heart. Which part controls heart rate?', 'brainstem', ['parietal', 'wernicke', 'hippo']],
  ['Long-term stress keeps the HPA axis switched on. Which structure starts that hormone cascade?', 'hypothal', ['thalamus', 'accumbens', 'broca']],
  ['Compulsions and strong habits in OCD are linked to loops through which deep structures?', 'basal', ['hypothal', 'occipital', 'amygdala']],
  ['Behavioural activation schedules rewarding activities for depression. Which area is central to reward?', 'accumbens', ['cerebellum', 'somato', 'visual']],
  ['A person understands speech but struggles to produce fluent sentences after a stroke. Which area is likely affected?', 'broca', ['wernicke', 'auditory', 'thalamus']],
];

function brainSVG(layer, showLabels) {
  const faint = (o) => Object.values(o).map(([, , d]) => `<path d="${d}" class="bg"/>`).join('');
  const click = (o) => Object.entries(o).map(([k, [n, , d]]) => `<path d="${d}" class="rg" data-id="${k}" tabindex="0" role="button" aria-label="${n.replace(/'/g, '&#39;')}"/>`).join('');
  const labels = (o) => showLabels ? Object.values(o).map(([n, , , [x, y]]) => `<text x="${x}" y="${y + 4}" text-anchor="middle" class="lbl">${n.replace(/ \(.*\)/, '').replace(/'/g, '&#39;')}</text>`).join('') : '';
  let body = '';
  if (layer === 'lobes') body = click({ brainstem: LOBES.brainstem, cerebellum: LOBES.cerebellum }) + click(Object.fromEntries(Object.entries(LOBES).slice(0, 4))) + labels(LOBES);
  if (layer === 'areas') body = faint(LOBES) + click(AREAS) + labels(AREAS);
  if (layer === 'deep') body = faint(LOBES) + click(DEEP) + labels(DEEP);
  return `<svg viewBox="20 20 360 275" class="brain" role="group" aria-label="Brain diagram, front of head on the left">${body}
    <text x="40" y="285" class="cap">◀ front</text></svg>`;
}

let M = { lvl: 0, i: 0, score: 0, order: null, labels: false };
const mapTotal = MAPLEVELS.reduce((a, l) => a + l.q.length, 0) + CLINICAL.length;
function mapDone() { return MAPLEVELS.slice(0, M.lvl).reduce((a, l) => a + l.q.length, 0) + M.i; }
function renderMap() {
  $('#map-score').textContent = M.score;
  $('#map-bar').style.width = (mapDone() / mapTotal) * 100 + '%';
  const stage = $('#map-stage'), fb = $('#map-fb'), q = $('#map-q');
  fb.innerHTML = ''; stage.innerHTML = ''; delete stage.dataset.done;
  if (M.lvl >= MAPLEVELS.length) return renderClinical();
  const L = MAPLEVELS[M.lvl];
  if (!M.order) M.order = shuffle(L.q);
  if (M.i >= M.order.length) { M.lvl++; M.i = 0; M.order = null; return renderMap(); }
  $('#map-level').textContent = L.name;
  const target = M.order[M.i];
  q.innerHTML = `<span class="meta">Click the region that does this:</span><br>${ALL[target][1]}`;
  stage.innerHTML = brainSVG(L.layer, M.labels);
  stage.append(el('div', { class: 'row', style: 'justify-content:center' },
    el('button', { class: 'ghost', onclick: () => { M.labels = !M.labels; renderMap(); } }, M.labels ? 'Hide labels' : 'Show labels (study mode)')));
  let tries = 0;
  stage.querySelectorAll('.rg').forEach((p) => {
    const pick = () => {
      if (stage.dataset.done) return;
      const id = p.dataset.id; tries++;
      if (id === target) {
        stage.dataset.done = 1; p.classList.add('ok');
        if (tries === 1 && !M.labels) M.score++;
        $('#map-score').textContent = M.score;
        fb.innerHTML = '';
        fb.append(el('div', { class: 'feedback good' }, el('strong', {}, ALL[id][0] + '. '), tries === 1 ? 'First try!' : `Found it in ${tries} tries.`),
          el('button', { onclick: () => { M.i++; renderMap(); } }, 'Next'));
      } else {
        p.classList.add('bad'); setTimeout(() => p.classList.remove('bad'), 700);
        fb.innerHTML = '';
        fb.append(el('div', { class: 'feedback warn' }, el('strong', {}, `That's the ${ALL[id][0]}: `), ALL[id][1].toLowerCase(), ' Try again.'));
      }
    };
    p.addEventListener('click', pick);
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
}
function renderClinical() {
  const ci = M.i;
  $('#map-level').textContent = 'Level 4 · Brain meets therapy';
  const stage = $('#map-stage'), fb = $('#map-fb'), q = $('#map-q');
  if (!M.corder) M.corder = shuffle(CLINICAL);
  if (ci >= M.corder.length) {
    q.textContent = `Map complete: ${M.score} of ${mapTotal} on the first try.`;
    stage.append(el('p', { class: 'lede' }, 'You have toured the cortex and the structures beneath it. Therapies such as CBT, DBT and exposure work partly by strengthening prefrontal control over fast subcortical alarms.'),
      el('button', { onclick: () => { M = { lvl: 0, i: 0, score: 0, order: null, labels: false }; renderMap(); } }, 'Play again'));
    $('#map-bar').style.width = '100%';
    return;
  }
  const [question, ans, wrong] = M.corder[ci];
  q.textContent = question;
  const box = el('div', { class: 'options' });
  shuffle([ans, ...wrong]).forEach((k) => {
    const b = el('button', { onclick: () => {
      if (box.dataset.done) return; box.dataset.done = 1;
      const ok = k === ans; if (ok) M.score++;
      [...box.children].forEach((x) => { x.disabled = true; if (x.dataset.k === ans) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      $('#map-score').textContent = M.score;
      fb.append(el('div', { class: 'feedback ' + (ok ? 'good' : 'warn') }, el('strong', {}, ALL[ans][0] + '. '), ALL[ans][1]),
        el('button', { onclick: () => { M.i++; renderMap(); } }, 'Next'));
    } }, el('strong', {}, ALL[k][0]));
    b.dataset.k = k; box.append(b);
  });
  stage.append(box);
}

// ---------- Shared task helpers ----------
let keyHandler = null;
document.addEventListener('keydown', (e) => {
  if (!keyHandler || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  if (e.key === ' ') e.preventDefault();
  keyHandler(e);
});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const mean = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
function intro(box, text, label, go) {
  box.innerHTML = '';
  box.append(el('div', { class: 'stage' }, el('p', {}, text), el('button', { onclick: go }, label)));
}
const stageEl = (box) => { box.innerHTML = ''; const s = el('div', { class: 'stage' }); box.append(s); return s; };
// Stop running tasks when the user switches tab
let runId = 0;
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => { runId++; keyHandler = null; }));

// ---------- Stroop ----------
const INK = [['RED', '#d64545'], ['GREEN', '#2e9d5a'], ['BLUE', '#3a73d6'], ['YELLOW', '#c99a00']];
function stroop(box, done, n = 24) {
  intro(box, `${n} words. Answer with the ink colour as fast and accurately as you can.`, 'Start Stroop', async () => {
    const my = ++runId;
    const trials = shuffle(Array.from({ length: n }, (_, i) => {
      const ink = i % 4, word = i % 2 ? ink : (ink + 1 + Math.floor(Math.random() * 3)) % 4;
      return { ink, word, cong: ink === word };
    }));
    const res = [];
    for (const t of trials) {
      if (my !== runId) return;
      const s = stageEl(box);
      s.append(el('div', { class: 'stim', style: 'opacity:.3' }, '+'));
      await wait(400);
      if (my !== runId) return;
      s.innerHTML = '';
      s.append(el('div', { class: 'stim', style: `color:${INK[t.ink][1]}` }, INK[t.word][0]));
      const btns = el('div', { class: 'row', style: 'justify-content:center' });
      s.append(btns);
      const t0 = performance.now();
      const ans = await new Promise((r) => {
        INK.forEach(([nm, c], i) => btns.append(el('button', { class: 'ghost', style: `border-color:${c};min-width:80px`, onclick: () => r(i) }, `${i + 1} ${nm[0] + nm.slice(1).toLowerCase()}`)));
        keyHandler = (e) => { const k = +e.key; if (k >= 1 && k <= 4) r(k - 1); };
      });
      keyHandler = null;
      res.push({ cong: t.cong, ok: ans === t.ink, rt: performance.now() - t0 });
    }
    const c = mean(res.filter((r) => r.cong && r.ok).map((r) => r.rt)), ic = mean(res.filter((r) => !r.cong && r.ok).map((r) => r.rt));
    const acc = Math.round((res.filter((r) => r.ok).length / res.length) * 100);
    const out = { interference: ic - c, acc };
    box.innerHTML = '';
    box.append(el('div', { class: 'results' },
      stat('Matching words', c + ' ms'), stat('Clashing words', ic + ' ms'), stat('Stroop effect', (ic - c) + ' ms'), stat('Accuracy', acc + '%')),
      el('div', { class: 'feedback' }, ic > c ? `Clashing words took you ${ic - c} ms longer. That delay is the cost of your prefrontal cortex and anterior cingulate overriding automatic reading.` : 'No slowing on clashing words this time, which is unusual. Try again and see if it holds.'));
    done ? done(out) : box.append(el('button', { onclick: () => stroop(box) }, 'Try again'));
  });
}
const stat = (label, v) => el('div', { class: 'stat' }, el('div', { class: 'v' }, String(v)), el('div', { class: 'meta' }, label));

// ---------- Go / No-Go ----------
function gonogo(box, done, n = 40) {
  intro(box, `${n} shapes. Respond quickly to green circles, hold back on red squares.`, 'Start Go / No-Go', async () => {
    const my = ++runId;
    const trials = shuffle(Array.from({ length: n }, (_, i) => i < n * 0.75));
    let hits = 0, misses = 0, fa = 0; const rts = [];
    for (const go of trials) {
      if (my !== runId) return;
      const s = stageEl(box); s.classList.add('tap');
      await wait(500 + Math.random() * 500);
      if (my !== runId) return;
      s.append(el('div', { class: go ? 'shape go' : 'shape nogo' }));
      const t0 = performance.now();
      const pressed = await new Promise((r) => {
        const tm = setTimeout(() => r(false), 750);
        const hit = () => { clearTimeout(tm); r(true); };
        keyHandler = (e) => { if (e.key === ' ') hit(); };
        s.addEventListener('pointerdown', hit, { once: true });
      });
      keyHandler = null;
      if (go && pressed) { hits++; rts.push(performance.now() - t0); }
      else if (go) misses++;
      else if (pressed) fa++;
      if (pressed) { s.innerHTML = ''; s.append(el('div', { class: 'meta' }, go ? '✓' : '✗ that was a red square')); await wait(250); }
    }
    const nogo = n - Math.round(n * 0.75);
    const out = { fa: Math.round((fa / nogo) * 100), rt: mean(rts) };
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Go hits', `${hits}/${hits + misses}`), stat('Mean speed', out.rt + ' ms'), stat('False alarms', `${fa}/${nogo}`)),
      el('div', { class: 'feedback' }, fa === 0 ? 'No false alarms: your brake circuit held every time.' : `You pressed on ${fa} red square${fa > 1 ? 's' : ''}. When "go" is common, the urge builds up, and stopping takes active inhibition from the right inferior frontal cortex and basal ganglia. Impulsivity in ADHD and addiction involves this circuit.`));
    done ? done(out) : box.append(el('button', { onclick: () => gonogo(box) }, 'Try again'));
  });
}

// ---------- Reaction time ----------
function reaction(box) {
  intro(box, 'Five rounds. Wait for green. Pressing too early restarts that round.', 'Start', async () => {
    const my = ++runId; const rts = [];
    while (rts.length < 5) {
      if (my !== runId) return;
      const s = stageEl(box); s.classList.add('tap', 'wait'); s.append(el('div', { class: 'stim', style: 'font-size:1.4rem' }, `Wait for green… (${rts.length + 1}/5)`));
      let early = false;
      const res = await new Promise((r) => {
        let t0 = null;
        const tm = setTimeout(() => { s.classList.replace('wait', 'now'); s.firstChild.textContent = 'TAP!'; t0 = performance.now(); }, 1500 + Math.random() * 2500);
        const press = () => { if (t0 === null) { clearTimeout(tm); early = true; r(null); } else r(performance.now() - t0); };
        keyHandler = (e) => { if (e.key === ' ') press(); };
        s.addEventListener('pointerdown', press);
      });
      keyHandler = null;
      if (early) { s.firstChild.textContent = 'Too soon! Wait for green.'; await wait(900); continue; }
      rts.push(Math.round(res));
      s.firstChild.textContent = Math.round(res) + ' ms'; await wait(700);
    }
    const best = Math.min(...rts), avg = mean(rts);
    const bestSaved = store.get('brain-rt-best', null);
    if (!bestSaved || best < bestSaved) store.set('brain-rt-best', best);
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Average', avg + ' ms'), stat('Best', best + ' ms'), stat('Personal best', Math.min(best, bestSaved || best) + ' ms')),
      el('div', { class: 'feedback' }, 'Typical simple reaction times are around 200 to 300 ms. About 50 to 100 ms of that is the signal reaching the visual cortex; the rest is deciding and sending the command from motor cortex down the spinal cord.'),
      el('button', { onclick: () => reaction(box) }, 'Try again'));
  });
}

// ---------- 2-back ----------
function nback(box, done, n = 24) {
  intro(box, `${n} letters. Press Match when the letter equals the one 2 steps back. About a third are matches.`, 'Start 2-back', async () => {
    const my = ++runId;
    const L = 'BCDFGHJKLMNPQRST'.split('');
    const seq = [];
    for (let i = 0; i < n + 2; i++) {
      if (i >= 2 && Math.random() < 0.33) seq.push(seq[i - 2]);
      else { let c; do { c = L[Math.floor(Math.random() * L.length)]; } while (i >= 2 && c === seq[i - 2]); seq.push(c); }
    }
    let hits = 0, misses = 0, fa = 0, cr = 0;
    for (let i = 0; i < seq.length; i++) {
      if (my !== runId) return;
      const s = stageEl(box);
      const letter = el('div', { class: 'stim' }, seq[i]);
      const mb = el('button', { class: 'ghost' }, 'Match');
      s.append(letter, el('div', { class: 'meta' }, `${i + 1} / ${seq.length}`), mb);
      const pressed = await new Promise((r) => {
        let p = false;
        const hit = () => { if (!p) { p = true; mb.classList.remove('ghost'); } };
        keyHandler = (e) => { if (e.key === ' ') hit(); };
        mb.addEventListener('click', hit);
        setTimeout(() => { letter.style.visibility = 'hidden'; }, 600);
        setTimeout(() => r(p), 2500);
      });
      keyHandler = null;
      if (i < 2) continue;
      const target = seq[i] === seq[i - 2];
      if (target && pressed) hits++; else if (target) misses++; else if (pressed) fa++; else cr++;
    }
    const acc = Math.round(((hits + cr) / n) * 100);
    const out = { acc };
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Matches caught', `${hits}/${hits + misses}`), stat('False alarms', fa), stat('Accuracy', acc + '%')),
      el('div', { class: 'feedback' }, 'Most people find 2-back hard; 70 to 85 percent is common. Brain scans of n-back tasks consistently show the dorsolateral prefrontal and posterior parietal cortex working harder as the load goes up.'));
    done ? done(out) : box.append(el('button', { onclick: () => nback(box) }, 'Try again'));
  });
}

// ---------- Memory pairs ----------
const ICONS = ['🧠', '🌙', '⭐', '🍎', '🎵', '🌊', '🔥', '🌸', '🐟', '🍀'];
function pairs() {
  const box = $('#pairs'); box.innerHTML = '';
  const k = +$('#pairs-size').value;
  const deck = shuffle([...ICONS.slice(0, k), ...ICONS.slice(0, k)]);
  let open = [], found = 0, moves = 0, t0 = null, lock = false;
  const grid = el('div', { class: 'cards', style: `grid-template-columns:repeat(${k === 6 ? 4 : k === 8 ? 4 : 5},1fr)` });
  const upd = () => { $('#pairs-stat').textContent = `Moves ${moves} · Pairs ${found}/${k}`; };
  deck.forEach((icon) => {
    const c = el('button', { class: 'cardx', 'aria-label': 'Hidden card' }, '');
    c.addEventListener('click', () => {
      if (lock || c.classList.contains('up')) return;
      if (!t0) t0 = Date.now();
      c.classList.add('up'); c.textContent = icon; c.setAttribute('aria-label', icon); open.push([c, icon]);
      if (open.length === 2) {
        moves++; const [[a, x], [b, y]] = open; open = [];
        if (x === y) { found++; a.classList.add('got'); b.classList.add('got'); if (found === k) finish(); }
        else { lock = true; setTimeout(() => { [a, b].forEach((z) => { z.classList.remove('up'); z.textContent = ''; z.setAttribute('aria-label', 'Hidden card'); }); lock = false; }, 800); }
      }
      upd();
    });
    grid.append(c);
  });
  function finish() {
    const secs = Math.round((Date.now() - t0) / 1000);
    const key = 'brain-pairs-' + k, best = store.get(key, null);
    if (!best || moves < best) store.set(key, moves);
    box.append(el('div', { class: 'feedback good' }, el('strong', {}, `Done in ${moves} moves and ${secs} s. `),
      best && moves >= best ? `Your best is ${best} moves. ` : 'New personal best! ',
      `A perfect game is ${k} moves. Remembering where you saw each card relies on the hippocampus, which builds a map of "what was where". Sleep after learning helps it consolidate memories.`));
  }
  box.append(grid); upd();
}

// ---------- Threat search ----------
function threat(box, done, n = 12) {
  intro(box, `${n} grids of faces. Click the one face that is different.`, 'Start threat search', async () => {
    const my = ++runId; const res = [];
    const types = shuffle(Array.from({ length: n }, (_, i) => i % 2 === 0));
    for (const angryTarget of types) {
      if (my !== runId) return;
      const s = stageEl(box);
      s.append(el('div', { class: 'stim', style: 'opacity:.3' }, '+')); await wait(500);
      if (my !== runId) return;
      s.innerHTML = '';
      const pos = Math.floor(Math.random() * 9);
      const g = el('div', { class: 'faces' });
      const t0 = performance.now(); let wrong = 0;
      await new Promise((r) => {
        for (let i = 0; i < 9; i++) {
          const isT = i === pos;
          const face = isT ? (angryTarget ? '😠' : '🙂') : (angryTarget ? '🙂' : '😠');
          g.append(el('button', { class: 'face', 'aria-label': isT ? 'odd face' : 'face', onclick: (e) => { if (isT) r(); else { wrong++; e.currentTarget.style.opacity = .3; } } }, face));
        }
        s.append(g);
      });
      res.push({ angryTarget, rt: performance.now() - t0, wrong });
    }
    const a = mean(res.filter((r) => r.angryTarget).map((r) => r.rt)), h = mean(res.filter((r) => !r.angryTarget).map((r) => r.rt));
    const out = { diff: h - a };
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Angry face among happy', a + ' ms'), stat('Happy face among angry', h + ' ms'), stat('Threat advantage', (h - a) + ' ms')),
      el('div', { class: 'feedback' }, h > a ? 'You found angry faces faster. This "threat advantage" is linked to a fast route from the thalamus to the amygdala. In anxiety, this bias toward threat is often stronger, and some therapies train attention away from it.' : 'You were not faster with angry faces this time. Findings on this effect are mixed, and it depends a lot on the images used.'));
    done ? done(out) : box.append(el('button', { onclick: () => threat(box) }, 'Try again'));
  });
}

// ---------- Brain Workout ----------
function workout() {
  const box = $('#workout'); const res = {};
  const steps = [
    ['Stroop', 'Prefrontal cortex and anterior cingulate', (b, d) => stroop(b, d), 'stroop'],
    ['Go / No-Go', 'Inferior frontal cortex and basal ganglia', (b, d) => gonogo(b, d), 'gonogo'],
    ['2-back', 'Dorsolateral prefrontal and parietal cortex', (b, d) => nback(b, d), 'nback'],
    ['Threat search', 'Amygdala and visual cortex', (b, d) => threat(b, d), 'threat'],
  ];
  let i = 0;
  const next = () => {
    if (i >= steps.length) return finish();
    const [name, region, fn, key] = steps[i];
    box.innerHTML = '';
    box.append(el('p', { class: 'meta' }, `Part ${i + 1} of ${steps.length}`), el('h3', {}, name), el('span', { class: 'chip region' }, region));
    const inner = el('div', { style: 'margin-top:10px' }); box.append(inner);
    fn(inner, (r) => { res[key] = r; i++; inner.append(el('button', { onclick: next }, i < steps.length ? 'Next task' : 'See summary')); });
  };
  const finish = () => {
    const entry = { date: new Date().toLocaleDateString(), stroop: res.stroop.interference, acc: res.stroop.acc, fa: res.gonogo.fa, go: res.gonogo.rt, nback: res.nback.acc, threat: res.threat.diff };
    const hist = store.get('brain-history', []); hist.push(entry); store.set('brain-history', hist);
    box.innerHTML = '';
    box.append(el('h3', {}, 'Workout complete'), el('p', {}, 'Nice work. Compare your results across days below; small day-to-day swings are normal and often reflect sleep, stress and practice.'),
      el('button', { onclick: () => intro(box, 'Ready for another round?', 'Start Brain Workout', () => workout()) }, 'Done'));
    history();
  };
  next();
}
function history() {
  const hist = store.get('brain-history', []); const h = $('#history');
  if (!hist.length) { h.textContent = 'No sessions yet.'; return; }
  h.innerHTML = '';
  const t = el('table', { class: 'hist' });
  t.innerHTML = '<thead><tr><th>Date</th><th>Stroop effect</th><th>Go/No-Go false alarms</th><th>2-back accuracy</th><th>Threat advantage</th></tr></thead>';
  const tb = el('tbody');
  hist.slice(-10).reverse().forEach((e) => { const r = el('tr'); r.innerHTML = `<td>${e.date}</td><td>${e.stroop} ms</td><td>${e.fa}%</td><td>${e.nback}%</td><td>${e.threat} ms</td>`; tb.append(r); });
  t.append(tb);
  h.append(el('div', { style: 'overflow-x:auto' }, t), el('p', { class: 'meta' }, 'Lower Stroop effect and fewer false alarms suggest stronger inhibitory control on that day. Higher 2-back accuracy suggests stronger working memory.'));
}

// ---------- Init ----------
setupTabs();
renderMap();
stroop($('#stroop'));
gonogo($('#gonogo'));
reaction($('#rt'));
nback($('#nback'));
threat($('#threat'));
pairs();
$('#pairs-new').addEventListener('click', pairs);
$('#pairs-size').addEventListener('change', pairs);
intro($('#workout'), 'Four tasks, about 12 to 15 minutes. Find a quiet spot and use a keyboard if you can.', 'Start Brain Workout', workout);
history();
