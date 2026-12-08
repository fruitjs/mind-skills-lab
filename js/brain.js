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
// ---------- Standardised mode, practice, seeding, sharing ----------
let STD = store.get('std-mode', false), PRACTICE = false, CUR = null, FPS = null;
const NATIVE_RANDOM = Math.random;
function seeded(str) {
  let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const cap = (n) => (PRACTICE ? Math.min(n, 6) : n);
(function measureFrames() {
  const ts = []; const f = (t) => { ts.push(t); if (ts.length < 40) requestAnimationFrame(f); else { const d = ts.slice(1).map((x, i) => x - ts[i]).sort((a, b) => a - b); FPS = Math.round(1000 / d[d.length >> 1]); } };
  requestAnimationFrame(f);
})();
const coarseOnly = () => matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
function intro(box, text, label, go, practice) {
  box.innerHTML = '';
  const start = (isPractice) => () => {
    PRACTICE = isPractice;
    CUR = { box, go: start(false) };
    Math.random = STD ? seeded(label + (isPractice ? ':practice' : '')) : NATIVE_RANDOM;
    if (STD && !isPractice && document.fullscreenEnabled && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    go();
  };
  const btns = el('div', { class: 'row', style: 'justify-content:center' });
  practice = practice || /^Start (Stroop|Emotional|Flanker|Go \/ No-Go|\d-back|threat|odd orbit)/.test(label);
  if (STD && practice) btns.append(el('button', { class: 'ghost', onclick: start(true) }, 'Practice first (not scored)'));
  btns.append(el('button', { onclick: start(false) }, label));
  const warn = STD && coarseOnly() ? el('p', { class: 'meta', style: 'color:var(--warn)' }, 'Standardised mode expects a keyboard or mouse. Touch timing is less precise, so this session will be flagged.') : '';
  box.append(el('div', { class: 'stage' }, STD ? el('span', { class: 'chip region' }, 'Standardised protocol') : '', el('p', {}, text), warn, btns));
}
function practiceDone() {
  const c = CUR; if (!c) return;
  setTimeout(() => {
    PRACTICE = false;
    c.box.innerHTML = '';
    c.box.append(el('div', { class: 'stage' }, el('h3', {}, 'Practice finished'), el('p', {}, 'That round was not saved. When you are ready, start the real test. It has more trials and will be scored.'), el('button', { onclick: c.go }, 'Start the real test')));
  }, 0);
}
function shareResult(k, entry) {
  const cfg = window.SHEET_CONFIG || {};
  if (!cfg.endpoint || store.get('share-consent', null) !== 'yes') return;
  const { t, p, ...metrics } = entry;
  const body = { pid: participantId(), task: k, time: new Date(t).toISOString(), std: !!entry.std, fps: entry.fps || '', profile: researchProfile(), metrics };
  try { fetch(cfg.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).catch(() => {}); } catch {}
}
// Only the fields that help interpret task scores go to the research sheet.
// Name, relationship, family, caring and health conditions never leave this browser.
const RESEARCH_FIELDS = ['age', 'gender', 'occupation', 'eduYears', 'eduLevel', 'hand', 'lang', 'taskLang', 'device', 'sleep', 'colour'];
function researchProfile() { const p = getProfile() || {}; return Object.fromEntries(RESEARCH_FIELDS.filter((k) => p[k] !== undefined).map((k) => [k, p[k]])); }
function participantId() {
  let id = store.get('pid', null);
  if (!id) { id = 'P-' + Array.from(crypto.getRandomValues(new Uint8Array(4))).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase(); store.set('pid', id); }
  return id;
}

const stageEl = (box, i, n) => {
  box.innerHTML = '';
  if (n) box.append(el('div', { class: 'row tprog', style: 'margin:0 auto 8px;gap:8px' }, el('div', { class: 'progress', style: 'flex:1' }, el('div', { style: `width:${(i / n) * 100}%` })), el('span', { class: 'meta' }, `${i + 1} / ${n}`)));
  const s = el('div', { class: 'stage' }); box.append(s); return s;
};
// Stop running tasks when the user switches tab
let runId = 0;
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => { runId++; keyHandler = null; }));

// ---------- Per-task progress log ----------
const LOGS = {
  stroop: { label: 'Classic Stroop', metric: 'interference', unit: 'ms', name: 'Stroop effect', better: 'lower', extra: (e) => `accuracy ${e.acc}%` },
  estroop: { label: 'Emotional Stroop', metric: 'interference', unit: 'ms', name: 'Emotional slowing', better: 'info', extra: (e) => `accuracy ${e.acc}%` },
  gonogo: { label: 'Go / No-Go', metric: 'fa', unit: '%', name: 'False alarms', better: 'lower', extra: (e) => `speed ${e.rt} ms` },
  rt: { label: 'Reaction time', metric: 'avg', unit: 'ms', name: 'Average reaction', better: 'lower', extra: (e) => `best ${e.best} ms` },
  nback: { label: 'N-back', metric: 'acc', unit: '%', name: 'Accuracy', better: 'higher', extra: (e) => `${e.level || 2}-back` },
  flanker: { label: 'Flanker', metric: 'interference', unit: 'ms', name: 'Flanker effect', better: 'lower', extra: (e) => `accuracy ${e.acc}%` },
  spanf: { label: 'Digit span forward', metric: 'span', unit: '', name: 'Span', better: 'higher', extra: () => '' },
  spanb: { label: 'Digit span backward', metric: 'span', unit: '', name: 'Span', better: 'higher', extra: () => '' },
  trail: { label: 'Trail Making', metric: 'b', unit: ' s', name: 'Part B time', better: 'lower', extra: (e) => `A ${e.a} s · B−A ${Math.round((e.b - e.a) * 10) / 10} s · errors ${e.errA}/${e.errB}` },
  sort: { label: 'Card sort switch', metric: 'persev', unit: '', name: 'Perseverative errors', better: 'lower', extra: (e) => `${e.cats} rules found · ${e.errors} errors` },
  screen: { label: 'Practice screener', metric: 'score', unit: '', name: 'Score (of 20)', better: 'higher', extra: () => '' },
  pairs: { label: 'Memory pairs', metric: 'moves', unit: ' moves', name: 'Moves', better: 'lower', extra: (e) => `${e.cards} cards, ${e.secs} s` },
  threat: { label: 'Threat search', metric: 'diff', unit: 'ms', name: 'Threat advantage', better: 'info', extra: () => '' },
  orbit: { label: 'Odd orbit', metric: 'avg', unit: ' ms', name: 'Average search time', better: 'lower', extra: (e) => `slope ${e.slope} ms per orbit · ${e.errors} wrong tap${e.errors === 1 ? '' : 's'} · ${e.missed || 0} missed` },
};
const logGet = (k) => store.get('brain-log-' + k, []);
function logAdd(k, e) {
  if (PRACTICE) return practiceDone();
  const entry = { t: Date.now(), ...e, p: typeof profileSnap === 'function' ? profileSnap() : {}, std: STD, fps: FPS };
  const l = logGet(k); l.push(entry); store.set('brain-log-' + k, l.slice(-100));
  shareResult(k, entry);
  renderProgress(k);
}
function sparkline(vals) {
  if (vals.length < 2) return '';
  const w = 300, h = 70, lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo || 1;
  const pts = vals.map((v, i) => [8 + (i / (vals.length - 1)) * (w - 16), 8 + (1 - (v - lo) / span) * (h - 16)]);
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" role="img" aria-label="Trend over ${vals.length} sessions">
    <polyline fill="none" stroke="var(--brain)" stroke-width="2" points="${pts.map((p) => p.join(',')).join(' ')}"/>
    ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === pts.length - 1 ? 4 : 2.5}" fill="var(--brain)"/>`).join('')}</svg>`;
}
function renderProgress(k) {
  const host = document.getElementById('prog-' + k); if (!host) return;
  const cfg = LOGS[k], l = logGet(k);
  host.innerHTML = '';
  host.append(el('h3', {}, `Your progress · ${cfg.label}`));
  if (!l.length) { host.append(el('p', { class: 'meta' }, 'Finish a round and your results will appear here, saved in this browser.')); return; }
  const vals = l.map((e) => e[cfg.metric]);
  const last = vals[vals.length - 1];
  const best = cfg.better === 'lower' ? Math.min(...vals) : cfg.better === 'higher' ? Math.max(...vals) : null;
  const avg = mean(vals);
  host.append(el('div', { class: 'results' },
    stat('Sessions', l.length), stat('Latest ' + cfg.name.toLowerCase(), last + cfg.unit),
    best !== null ? stat('Best', best + cfg.unit) : stat('Average', avg + cfg.unit),
    stat('First → latest', `${vals[0]} → ${last}`)));
  const sp = el('div'); sp.innerHTML = sparkline(vals.slice(-20));
  if (sp.innerHTML) host.append(sp, el('p', { class: 'meta' }, `${cfg.name} over your last ${Math.min(20, vals.length)} sessions. ` +
    (cfg.better === 'lower' ? 'Lower is better.' : cfg.better === 'higher' ? 'Higher is better.' : 'Neither direction is "better"; it shows where your attention goes.')));
  const t = el('table', { class: 'hist' });
  t.innerHTML = `<thead><tr><th>When</th><th>${cfg.name}</th><th>Details</th></tr></thead>`;
  const tb = el('tbody');
  l.slice(-5).reverse().forEach((e) => { const r = el('tr'); r.innerHTML = `<td>${new Date(e.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td><td>${e[cfg.metric]}${cfg.unit}</td><td>${cfg.extra(e)}</td>`; tb.append(r); });
  t.append(tb);
  host.append(el('div', { style: 'overflow-x:auto' }, t),
    el('button', { class: 'ghost', style: 'margin-top:10px', onclick: (ev) => {
      const b = ev.currentTarget;
      if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Click again to clear this history'; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = 'Reset this history'; } }, 4000); return; }
      try { localStorage.removeItem('brain-log-' + k); } catch {} renderProgress(k);
    } }, 'Reset this history'));
}

// ---------- Stroop (classic and emotional) ----------
const INK = [['RED', '#d64545'], ['GREEN', '#2e9d5a'], ['BLUE', '#3a73d6'], ['YELLOW', '#c99a00']];
const NEUTRAL = ['TABLE', 'WINDOW', 'PENCIL', 'GARDEN', 'BOTTLE', 'CARPET', 'LETTER', 'BASKET', 'KETTLE', 'LADDER', 'CURTAIN', 'BUTTON'];
const THREAT = ['PANIC', 'DANGER', 'FAILURE', 'REJECTED', 'ALONE', 'WORTHLESS', 'ATTACK', 'HUMILIATED', 'COLLAPSE', 'ASHAMED', 'TRAPPED', 'STUPID'];
function stroop(box, done, n = 24, mode) {
  mode = mode || ($('#stroop-mode') && !done ? $('#stroop-mode').value : 'classic');
  const emo = mode === 'emotional';
  intro(box, emo ? `${n} words in coloured ink. Some are everyday words, some are emotionally charged. Answer with the ink colour only.`
    : `${n} words. Answer with the ink colour as fast and accurately as you can.`, emo ? 'Start Emotional Stroop' : 'Start Stroop', async () => {
    const my = ++runId;
    const neu = shuffle(NEUTRAL), thr = shuffle(THREAT);
    const trials = shuffle(Array.from({ length: n }, (_, i) => {
      const ink = i % 4;
      if (emo) { const cong = i % 2 === 1; return { ink, text: cong ? neu[i % neu.length] : thr[i % thr.length], cong }; }
      const word = i % 2 ? ink : (ink + 1 + Math.floor(Math.random() * 3)) % 4;
      return { ink, text: INK[word][0], cong: ink === word };
    })).slice(0, cap(n));
    const res = [];
    for (const [ti, t] of trials.entries()) {
      if (my !== runId) return;
      const s = stageEl(box, ti, trials.length);
      s.append(el('div', { class: 'stim', style: 'opacity:.3' }, '+'));
      await wait(400);
      if (my !== runId) return;
      s.innerHTML = '';
      s.append(el('div', { class: 'stim', style: `color:${INK[t.ink][1]}` }, t.text));
      const btns = el('div', { class: 'row', style: 'justify-content:center' });
      s.append(btns);
      const t0 = performance.now();
      const ans = await new Promise((r) => {
        INK.forEach(([nm, c], i) => btns.append(el('button', { class: 'ghost', style: `border-color:${c};min-width:80px`, onclick: () => r(i) }, `${i + 1} ${nm[0] + nm.slice(1).toLowerCase()}`)));
        keyHandler = (e) => { const k = +e.key; if (k >= 1 && k <= 4) r(k - 1); };
      });
      keyHandler = null;
      if (my !== runId) return;
      res.push({ cong: t.cong, ok: ans === t.ink, rt: performance.now() - t0 });
    }
    const c = mean(res.filter((r) => r.cong && r.ok).map((r) => r.rt)), ic = mean(res.filter((r) => !r.cong && r.ok).map((r) => r.rt));
    const acc = Math.round((res.filter((r) => r.ok).length / res.length) * 100);
    const out = { interference: ic - c, acc };
    logAdd(emo ? 'estroop' : 'stroop', out);
    box.innerHTML = '';
    if (emo) {
      box.append(el('div', { class: 'results' },
        stat('Neutral words', c + ' ms'), stat('Emotional words', ic + ' ms'), stat('Emotional slowing', (ic - c) + ' ms'), stat('Accuracy', acc + '%')),
        el('div', { class: 'feedback' }, ic - c > 20 ? `Emotional words slowed you by ${ic - c} ms. In the emotional Stroop, charged words capture attention, a bias linked to amygdala-driven salience and studied in anxiety and depression. CBT and attention training aim to loosen this pull.` : 'Emotional words did not noticeably slow you this time. With few trials, results vary a lot from round to round.'));
    } else {
      box.append(el('div', { class: 'results' },
        stat('Matching words', c + ' ms'), stat('Clashing words', ic + ' ms'), stat('Stroop effect', (ic - c) + ' ms'), stat('Accuracy', acc + '%')),
        el('div', { class: 'feedback' }, ic > c ? `Clashing words took you ${ic - c} ms longer. That delay is the cost of your prefrontal cortex and anterior cingulate overriding automatic reading.` : 'No slowing on clashing words this time, which is unusual. Try again and see if it holds.'));
    }
    done ? done(out) : box.append(el('button', { onclick: () => stroop(box) }, 'Try again'));
  });
}
const stat = (label, v) => el('div', { class: 'stat' }, el('div', { class: 'v' }, String(v)), el('div', { class: 'meta' }, label));

// ---------- Go / No-Go ----------
function gonogo(box, done, n = 40) {
  intro(box, `${n} shapes. Respond quickly to green circles, hold back on red squares.`, 'Start Go / No-Go', async () => {
    const my = ++runId;
    const trials = shuffle(Array.from({ length: n }, (_, i) => i < n * 0.75)).slice(0, cap(n));
    let hits = 0, misses = 0, fa = 0; const rts = [];
    for (const [ti, go] of trials.entries()) {
      if (my !== runId) return;
      const s = stageEl(box, ti, trials.length); s.classList.add('tap');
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
    logAdd('gonogo', out);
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
      const s = stageEl(box, rts.length, 5); s.classList.add('tap', 'wait'); s.append(el('div', { class: 'stim', style: 'font-size:1.4rem' }, `Wait for green… (${rts.length + 1}/5)`));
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
    logAdd('rt', { avg, best });
    const bestSaved = store.get('brain-rt-best', null);
    if (!bestSaved || best < bestSaved) store.set('brain-rt-best', best);
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Average', avg + ' ms'), stat('Best', best + ' ms'), stat('Personal best', Math.min(best, bestSaved || best) + ' ms')),
      el('div', { class: 'feedback' }, 'Typical simple reaction times are around 200 to 300 ms. About 50 to 100 ms of that is the signal reaching the visual cortex; the rest is deciding and sending the command from motor cortex down the spinal cord.'),
      el('button', { onclick: () => reaction(box) }, 'Try again'));
  });
}

// ---------- N-back ----------
function nback(box, done, n = 24, level) {
  const k = level || (done ? 2 : +($('#nback-level') ? $('#nback-level').value : 2));
  intro(box, `${n} letters. Press Match when the letter equals the one ${k} step${k > 1 ? 's' : ''} back. About a third are matches.`, `Start ${k}-back`, async () => {
    const my = ++runId;
    const L = 'BCDFGHJKLMNPQRST'.split('');
    const seq = [];
    for (let i = 0; i < cap(n) + k; i++) {
      if (i >= k && Math.random() < 0.33) seq.push(seq[i - k]);
      else { let c; do { c = L[Math.floor(Math.random() * L.length)]; } while (i >= k && c === seq[i - k]); seq.push(c); }
    }
    let hits = 0, misses = 0, fa = 0, cr = 0;
    for (let i = 0; i < seq.length; i++) {
      if (my !== runId) return;
      const s = stageEl(box, i, seq.length);
      const letter = el('div', { class: 'stim' }, seq[i]);
      const mb = el('button', { class: 'ghost' }, 'Match');
      s.append(letter, mb);
      const pressed = await new Promise((r) => {
        let p = false;
        const hit = () => { if (!p) { p = true; mb.classList.remove('ghost'); } };
        keyHandler = (e) => { if (e.key === ' ') hit(); };
        mb.addEventListener('click', hit);
        setTimeout(() => { letter.style.visibility = 'hidden'; }, 600);
        setTimeout(() => r(p), 2500);
      });
      keyHandler = null;
      if (i < k) continue;
      const target = seq[i] === seq[i - k];
      if (target && pressed) hits++; else if (target) misses++; else if (pressed) fa++; else cr++;
    }
    const acc = Math.round(((hits + cr) / n) * 100);
    const out = { acc, level: k };
    logAdd('nback', out);
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Matches caught', `${hits}/${hits + misses}`), stat('False alarms', fa), stat('Accuracy', acc + '%')),
      el('div', { class: 'feedback' }, `${k === 1 ? '1-back is a warm-up; most people score above 90 percent.' : k === 2 ? 'Most people find 2-back hard; 70 to 85 percent is common.' : '3-back is very demanding; around 60 to 75 percent is typical.'} Brain scans of n-back tasks consistently show the dorsolateral prefrontal and posterior parietal cortex working harder as the load goes up.`));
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
    logAdd('pairs', { moves, cards: k * 2, secs });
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
    const types = shuffle(Array.from({ length: n }, (_, i) => i % 2 === 0)).slice(0, cap(n));
    for (const [ti, angryTarget] of types.entries()) {
      if (my !== runId) return;
      const s = stageEl(box, ti, types.length);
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
    logAdd('threat', out);
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Angry face among happy', a + ' ms'), stat('Happy face among angry', h + ' ms'), stat('Threat advantage', (h - a) + ' ms')),
      el('div', { class: 'feedback' }, h > a ? 'You found angry faces faster. This "threat advantage" is linked to a fast route from the thalamus to the amygdala. In anxiety, this bias toward threat is often stronger, and some therapies train attention away from it.' : 'You were not faster with angry faces this time. Findings on this effect are mixed, and it depends a lot on the images used.'));
    done ? done(out) : box.append(el('button', { onclick: () => threat(box) }, 'Try again'));
  });
}

// ---------- Odd orbit ----------
// Several dots orbit clockwise and one anticlockwise. Set sizes 4, 6 and 9 give a search slope.
const ORBIT_LIMIT = 20000;
const FOCUS_EXERCISES = [
  ['Breath counting', 'Count 10 slow breaths, then start again from 1 whenever your mind wanders. Do this for 3 to 5 minutes a day.', 'mindfulness.html#p-breath', 'Use the breathing pacer'],
  ['Candle or dot gazing (trataka)', 'Rest your eyes on one point for 1 to 2 minutes, and bring your attention back each time it drifts.'],
  ['Pomodoro sprints', 'Do one task for 25 minutes with no switching, then take a 5 minute break.'],
  ['Spot-the-difference or visual search drills', 'Short daily rounds of games like this one, getting a little harder each time.'],
  ['Counting backwards in 7s', 'Start at 100 and keep going for a minute.'],
  ['Single-tasking walk', 'Walk for 5 minutes noticing only sounds, or only colours.'],
];
function focusExercises() {
  return el('div', { class: 'feedback focus-tips' }, el('strong', {}, 'Try these to build your focus'),
    el('ul', {}, ...FOCUS_EXERCISES.map(([t, d, href, link]) => el('li', {}, el('b', {}, t + ': '), d + (href ? ' ' : ''), href ? el('a', { href }, link + '.') : ''))),
    el('p', { class: 'meta', style: 'margin:0' }, 'These are general wellbeing tips, not treatment. If poor focus is affecting daily life, talk to a doctor or psychologist.'));
}
const FOCUS_TIP = 'Keep your eyes still in the middle, take in all the orbits at once, and look for the one dot moving against the flow.';
function orbitSVG(ccw) {
  const dur = (1.8 + Math.random() * 1.6).toFixed(2), delay = (-Math.random() * dur).toFixed(2);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="34" class="ring"/><circle cx="50" cy="50" r="3" class="hub"/>
    <g class="spin${ccw ? ' ccw' : ''}" style="animation-duration:${dur}s;animation-delay:${delay}s"><circle cx="50" cy="16" r="9" class="dot"/></g></svg>`;
}
function orbit(box, done, n = 12) {
  intro(box, `${n} rounds. In each, every dot circles clockwise except one. Tap the anticlockwise one within ${ORBIT_LIMIT / 1000} seconds.`, 'Start odd orbit', async () => {
    const my = ++runId; const res = [];
    const sizes = shuffle(Array.from({ length: n }, (_, i) => [4, 6, 9][i % 3])).slice(0, cap(n));
    for (const [ti, size] of sizes.entries()) {
      if (my !== runId) return;
      const s = stageEl(box, ti, sizes.length);
      s.append(el('div', { class: 'stim', style: 'opacity:.3' }, '+')); await wait(500);
      if (my !== runId) return;
      s.innerHTML = '';
      const pos = Math.floor(Math.random() * size);
      const g = el('div', { class: 'orbits', style: `grid-template-columns:repeat(${size === 4 ? 2 : 3}, var(--orbit-size))` });
      const msg = el('p', { class: 'meta orbit-msg', 'aria-live': 'polite' }, ' ');
      const clock = el('span', { class: 'orbit-clock', role: 'timer', 'aria-label': 'Time left' });
      s.classList.add('timed');
      const t0 = performance.now(); let wrong = 0, target;
      const tick = () => { const ms = Math.max(0, ORBIT_LIMIT - (performance.now() - t0)); clock.textContent = `⏱ ${Math.ceil(ms / 1000)} s`; clock.classList.toggle('low', ms <= 5000); };
      tick(); const iv = setInterval(tick, 200);
      const result = await new Promise((r) => {
        let over = false;
        const finish = (found) => { if (over) return; over = true; clearTimeout(timer); clearInterval(iv); r(found); };
        const timer = setTimeout(() => finish(false), ORBIT_LIMIT);
        for (let i = 0; i < size; i++) {
          const isT = i === pos;
          const b = el('button', { class: 'orbit', 'aria-label': `Orbit ${i + 1}`, onclick: (e) => {
            if (over) return;
            if (isT) { e.currentTarget.classList.add('found'); finish(true); }
            else { wrong++; e.currentTarget.classList.add('miss'); msg.textContent = 'Not that one. Increase your focus and check which way each dot is moving.'; }
          } });
          b.innerHTML = orbitSVG(isT);
          if (isT) target = b;
          g.append(b);
        }
        s.append(clock, g, msg);
      });
      const rt = performance.now() - t0;
      if (my !== runId) return;
      if (!result) {
        target.classList.add('found');
        clock.textContent = '⏱ 0 s';
        msg.textContent = `You could not spot it in ${ORBIT_LIMIT / 1000} seconds. This was the odd orbit. Increase your focus: ` + FOCUS_TIP.charAt(0).toLowerCase() + FOCUS_TIP.slice(1);
        await wait(2600);
      } else await wait(250);
      res.push({ size, rt, wrong, found: result });
    }
    const hits = res.filter((r) => r.found);
    const by = (k) => mean(hits.filter((r) => r.size === k).map((r) => r.rt));
    const r4 = by(4), r9 = by(9);
    const avg = mean(hits.map((r) => r.rt)), errors = res.reduce((a, r) => a + r.wrong, 0), missed = res.length - hits.length;
    const slope = r4 && r9 ? Math.round((r9 - r4) / 5) : 0;
    const out = { avg, slope, errors, missed, r4, r6: by(6), r9 };
    logAdd('orbit', out);
    box.innerHTML = '';
    const slips = errors + missed;
    box.append(el('div', { class: 'results' }, stat('Average search time', avg + ' ms'), stat('With 4 orbits', r4 + ' ms'), stat('With 9 orbits', r9 + ' ms'), stat('Search slope', slope + ' ms per orbit'), stat('Wrong taps', errors), stat('Missed rounds', missed)),
      slips
        ? el('div', { class: 'feedback warn' }, el('strong', {}, 'You need to increase your focus. '), `The odd orbit slipped past you ${slips} time${slips > 1 ? 's' : ''} (${errors} wrong tap${errors === 1 ? '' : 's'}, ${missed} missed round${missed === 1 ? '' : 's'}). ${FOCUS_TIP} Sleep, stress and distractions all lower focus, so try again when you are settled.`)
        : el('div', { class: 'feedback good' }, el('strong', {}, 'Sharp focus! '), 'You found every odd orbit without a wrong tap.'),
      slips ? focusExercises() : '',
      el('div', { class: 'feedback' }, slope < 40
        ? 'Extra orbits barely slowed you, so the odd direction tended to pop out. Motion-sensitive area MT/V5 can flag a clash in direction across the whole view at once.'
        : 'Each extra orbit added time, so you probably checked the orbits one by one. That serial search uses the parietal attention network to move your focus from item to item. It often gets faster with practice.'));
    done ? done(out) : box.append(el('button', { onclick: () => orbit(box) }, 'Try again'));
  });
}

// ---------- Flanker ----------
function flanker(box, done, n = 32) {
  intro(box, `${n} rows of arrows. Respond to the middle arrow only.`, 'Start Flanker', async () => {
    const my = ++runId; const res = [];
    const trials = shuffle(Array.from({ length: n }, (_, i) => ({ dir: i % 2 ? 'R' : 'L', cong: (i >> 1) % 2 === 0 }))).slice(0, cap(n));
    for (const [ti, t] of trials.entries()) {
      if (my !== runId) return;
      const s = stageEl(box, ti, trials.length);
      s.append(el('div', { class: 'stim', style: 'opacity:.3' }, '+')); await wait(400 + Math.random() * 300);
      if (my !== runId) return;
      s.innerHTML = '';
      const c = t.dir === 'L' ? '←' : '→', f = t.cong ? c : (t.dir === 'L' ? '→' : '←');
      s.append(el('div', { class: 'stim', style: 'letter-spacing:.15em' }, f + f + c + f + f));
      const t0 = performance.now();
      const ans = await new Promise((r) => {
        s.append(el('div', { class: 'row', style: 'justify-content:center' },
          el('button', { class: 'ghost', style: 'min-width:90px', onclick: () => r('L') }, '← Left'), el('button', { class: 'ghost', style: 'min-width:90px', onclick: () => r('R') }, 'Right →')));
        keyHandler = (e) => { if (e.key === 'ArrowLeft') r('L'); if (e.key === 'ArrowRight') r('R'); };
      });
      keyHandler = null;
      if (my !== runId) return;
      res.push({ cong: t.cong, ok: ans === t.dir, rt: performance.now() - t0 });
    }
    const c = mean(res.filter((r) => r.cong && r.ok).map((r) => r.rt)), ic = mean(res.filter((r) => !r.cong && r.ok).map((r) => r.rt));
    const acc = Math.round((res.filter((r) => r.ok).length / n) * 100);
    const out = { interference: ic - c, acc };
    logAdd('flanker', out);
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Same direction', c + ' ms'), stat('Opposite direction', ic + ' ms'), stat('Flanker effect', (ic - c) + ' ms'), stat('Accuracy', acc + '%')),
      el('div', { class: 'feedback' }, `Conflicting neighbours cost you ${ic - c} ms. Typical flanker effects are around 30 to 100 ms. The anterior cingulate detects the conflict and the attention networks narrow the spotlight onto the centre.`));
    done ? done(out) : box.append(el('button', { onclick: () => flanker(box) }, 'Try again'));
  });
}

// ---------- Digit span ----------
function span(box) {
  const back = $('#span-mode').value === 'b';
  intro(box, `Digits appear one per second. Then type them ${back ? 'in REVERSE order' : 'in the same order'}. You get two tries at each length, and the round ends after two misses at one length.`, `Start ${back ? 'backward' : 'forward'} span`, async () => {
    const my = ++runId;
    let len = back ? 2 : 3, best = 0, fails = 0, tries = 0;
    while (len <= 10) {
      if (my !== runId) return;
      const seq = Array.from({ length: len }, () => Math.floor(Math.random() * 10));
      for (let j = 0; j < len; j++) seq[j] = j && seq[j] === seq[j - 1] ? (seq[j] + 3) % 10 : seq[j];
      const s = stageEl(box, len - (back ? 2 : 3), back ? 9 : 8);
      const d = el('div', { class: 'stim' }, ''); s.append(el('div', { class: 'meta' }, `Length ${len}`), d);
      await wait(600);
      for (const x of seq) { if (my !== runId) return; d.textContent = x; await wait(800); d.textContent = ''; await wait(250); }
      const inp = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Your answer', style: 'max-width:240px;text-align:center;font-size:1.4rem;letter-spacing:.2em' });
      d.replaceWith(inp); inp.focus();
      const answer = await new Promise((r) => {
        const go = () => r(inp.value.replace(/\D/g, ''));
        s.append(el('button', { onclick: go }, 'Check'));
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      });
      if (my !== runId) return;
      const want = (back ? seq.slice().reverse() : seq).join('');
      const ok = answer === want; tries++;
      s.innerHTML = '';
      s.append(el('div', { class: 'stim', style: `font-size:1.6rem;color:${ok ? 'var(--good)' : 'var(--warn)'}` }, ok ? '✓ Correct' : `✗ It was ${want}`));
      await wait(1100);
      if (ok) { best = len; len++; fails = 0; tries = 0; }
      else { fails++; if (fails >= 2) break; }
    }
    logAdd(back ? 'spanb' : 'spanf', { span: best });
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat(back ? 'Backward span' : 'Forward span', best || '–')),
      el('div', { class: 'feedback' }, back ? 'Adults typically recall about 4 to 5 digits backwards. Reversing the order needs active manipulation in working memory, which involves the dorsolateral prefrontal cortex.'
        : 'Adults typically recall about 6 to 7 digits forwards. That is close to Miller\'s "magical number seven". Silently rehearsing them uses the phonological loop.'),
      el('button', { onclick: () => span(box) }, 'Try again'));
  });
}

// ---------- Trail Making ----------
function layout(n) {
  const pts = [];
  let guard = 0;
  while (pts.length < n && guard++ < 5000) {
    const p = [6 + Math.random() * 88, 7 + Math.random() * 86];
    if (pts.every((q) => Math.hypot((p[0] - q[0]) * 1.3, p[1] - q[1]) > 13)) pts.push(p);
  }
  return pts;
}
function trail(box) {
  intro(box, 'Two parts, about 1 to 3 minutes in total. Click the circles in order as quickly as you can. A wrong click turns red; then find the right one.', 'Start Part A', () => runTrail(box, 'A', {}));
}
function runTrail(box, part, acc) {
  const my = ++runId;
  Math.random = STD ? seeded('trail:' + part) : NATIVE_RANDOM;
  const labels = part === 'A' ? Array.from({ length: 25 }, (_, i) => String(i + 1))
    : Array.from({ length: 25 }, (_, i) => (i % 2 ? 'ABCDEFGHIJKL'[(i - 1) / 2] : String(i / 2 + 1)));
  const pts = layout(25);
  box.innerHTML = '';
  const barFill = el('div', { style: 'width:0' });
  box.append(el('div', { class: 'row tprog', style: 'margin:0 auto 8px;gap:8px' }, el('strong', {}, 'Part ' + part), el('div', { class: 'progress', style: 'flex:1' }, barFill), el('span', { class: 'meta', id: 'trail-time' }, '0.0 s')));
  const area = el('div', { class: 'trailbox' });
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
  area.append(svg); box.append(area);
  let next = 0, errs = 0, t0 = null; const clock = setInterval(() => { if (t0 && my === runId) $('#trail-time').textContent = ((performance.now() - t0) / 1000).toFixed(1) + ' s'; }, 100);
  labels.forEach((lab, i) => {
    const b = el('button', { class: 'node', style: `left:${pts[i][0]}%;top:${pts[i][1]}%`, 'aria-label': lab }, lab);
    b.addEventListener('click', () => {
      if (my !== runId) return;
      if (!t0) t0 = performance.now();
      if (i === next) {
        b.classList.add('done');
        if (i > 0) { const l = document.createElementNS(svgNS, 'line'); l.setAttribute('x1', pts[i - 1][0]); l.setAttribute('y1', pts[i - 1][1]); l.setAttribute('x2', pts[i][0]); l.setAttribute('y2', pts[i][1]); l.setAttribute('stroke', 'var(--good)'); l.setAttribute('stroke-width', '0.6'); svg.append(l); }
        next++; barFill.style.width = (next / 25) * 100 + '%';
        if (next === 25) finish();
      } else if (!b.classList.contains('done')) { errs++; b.classList.add('err'); setTimeout(() => b.classList.remove('err'), 500); }
    });
    area.append(b);
  });
  function finish() {
    clearInterval(clock);
    const secs = Math.round((performance.now() - t0) / 100) / 10;
    if (part === 'A') {
      acc.a = secs; acc.errA = errs;
      box.innerHTML = '';
      box.append(el('div', { class: 'results' }, stat('Part A', secs + ' s'), stat('Errors', errs)),
        el('p', {}, 'Now Part B: alternate between numbers and letters in order, 1 → A → 2 → B → 3 → C … up to 13.'),
        el('button', { onclick: () => runTrail(box, 'B', acc) }, 'Start Part B'));
    } else {
      acc.b = secs; acc.errB = errs;
      logAdd('trail', { a: acc.a, b: acc.b, errA: acc.errA, errB: acc.errB });
      const diff = Math.round((acc.b - acc.a) * 10) / 10, ratio = Math.round((acc.b / acc.a) * 100) / 100;
      box.innerHTML = '';
      box.append(el('div', { class: 'results' }, stat('Part A', acc.a + ' s'), stat('Part B', acc.b + ' s'), stat('B − A', diff + ' s'), stat('B ÷ A', ratio)),
        el('div', { class: 'feedback' }, `Part B took ${diff} s longer. The difference (or ratio) between parts strips out simple speed and highlights the cost of switching between two sequences, a job for the dorsolateral prefrontal cortex. On the paper test, B usually takes about twice as long as A.`),
        el('button', { onclick: () => trail(box) }, 'Try again'));
    }
  }
}

// ---------- Card sort switch (WCST-style, original) ----------
const SCOL = [['red', '#d64545'], ['blue', '#3a73d6'], ['green', '#2e9d5a'], ['orange', '#e08a1e']];
const SSHP = ['●', '▲', '■', '★'];
const KEYS = [0, 1, 2, 3].map((i) => ({ c: i, s: i, n: i + 1 }));
function cardEl(card, tag = 'div', attrs = {}) {
  return el(tag, { class: 'pcard', style: `color:${SCOL[card.c][1]}`, 'aria-label': `${card.n} ${SCOL[card.c][0]} ${['circle', 'triangle', 'square', 'star'][card.s]}${card.n > 1 ? 's' : ''}`, ...attrs }, SSHP[card.s].repeat(card.n));
}
function sortTask(box, n = 48) {
  intro(box, `${n} cards. Click the key card you think it matches. Work out the rule from the feedback, and stay alert for changes.`, 'Start card sort', () => {
    const my = ++runId;
    const rules = ['c', 's', 'n'];
    let rule = 0, streak = 0, cats = 0, errors = 0, persev = 0, prevRule = null, i = 0;
    const next = () => {
      if (my !== runId) return;
      if (i >= n) return finish();
      let card; do { card = { c: Math.floor(Math.random() * 4), s: Math.floor(Math.random() * 4), n: 1 + Math.floor(Math.random() * 4) }; }
      while (KEYS.some((k) => k.c === card.c && k.s === card.s && k.n === card.n) || new Set([card.c, card.s, card.n - 1]).size < 3);
      const s = stageEl(box, i, n);
      s.append(el('div', { class: 'meta' }, 'Match this card'), cardEl(card, 'div', { class: 'pcard target' }));
      const row = el('div', { class: 'keycards' });
      KEYS.forEach((k, ki) => row.append(cardEl(k, 'button', { onclick: () => choose(card, ki, s, row) })));
      s.append(row);
    };
    const matches = (card, ki, r) => (r === 'c' ? card.c === KEYS[ki].c : r === 's' ? card.s === KEYS[ki].s : card.n === KEYS[ki].n);
    const choose = (card, ki, s, row) => {
      [...row.children].forEach((b) => { b.disabled = true; });
      const ok = matches(card, ki, rules[rule]);
      if (!ok) { errors++; if (prevRule !== null && matches(card, ki, rules[prevRule])) persev++; streak = 0; }
      else streak++;
      s.append(el('div', { class: 'stim', style: `font-size:1.5rem;color:${ok ? 'var(--good)' : 'var(--warn)'}` }, ok ? 'Right' : 'Wrong'));
      if (streak >= 8) { cats++; prevRule = rule; rule = (rule + 1 + Math.floor(Math.random() * 2)) % 3; streak = 0; }
      i++; setTimeout(next, 650);
    };
    const finish = () => {
      logAdd('sort', { cats, errors, persev });
      box.innerHTML = '';
      box.append(el('div', { class: 'results' }, stat('Rules found', cats), stat('Total errors', errors), stat('Perseverative errors', persev)),
        el('div', { class: 'feedback' }, 'Perseverative errors are choices that still follow the old rule after it changed. Struggling to let go of a rule that no longer works is linked to the dorsolateral prefrontal cortex. It also shows up clinically as rigid thinking.'),
        el('button', { onclick: () => sortTask(box) }, 'Try again'));
    };
    next();
  });
}

// ---------- Practice screener (original) ----------
const SC_WORDS = [['APPLE', 'RIVER', 'CHAIR', 'GREEN', 'PENCIL'], ['TIGER', 'CANDLE', 'BRIDGE', 'SUGAR', 'WINDOW'], ['ORANGE', 'GARDEN', 'BOTTLE', 'SILVER', 'HORSE']];
function screener(box) {
  intro(box, 'About 5 to 7 minutes and 20 points. Six short parts: orientation, learning words, attention, language, abstraction and delayed recall. Answer on your own without notes.', 'Start practice screener', async () => {
    const my = ++runId; let score = 0; const parts = {};
    const words = SC_WORDS[Math.floor(Math.random() * SC_WORDS.length)];
    const ask = (i, title, body, check) => new Promise((r) => {
      const s = stageEl(box, i, 6); s.style.alignItems = 'stretch'; s.style.textAlign = 'left';
      s.append(el('h3', {}, title), ...body, el('button', { onclick: () => r(check()) }, 'Next'));
    });
    const inp = (lab, attrs = {}) => { const i = el('input', { type: 'text', autocomplete: 'off', 'aria-label': lab, ...attrs }); return [el('label', {}, lab), i]; };
    // 1 Orientation (5)
    const now = new Date();
    const o = [inp('What year is it?', { inputmode: 'numeric' }), inp('What month is it?'), inp('What is the date today (day of the month)?', { inputmode: 'numeric' }), inp('What day of the week is it?')];
    parts.orientation = await ask(0, '1. Orientation', [el('p', { class: 'meta' }, 'Answer without checking a clock or calendar.'), ...o.flat(),
      el('label', {}, 'Where are you right now? (type of place, e.g. home, college, clinic)'), el('input', { type: 'text', id: 'sc-place', autocomplete: 'off' })], () => {
      const v = o.map(([, i]) => i.value.trim().toLowerCase());
      const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
      const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      let p = 0;
      if (+v[0] === now.getFullYear()) p++;
      if (v[1] && (months[now.getMonth()].startsWith(v[1].slice(0, 3)) || +v[1] === now.getMonth() + 1)) p++;
      if (Math.abs(+v[2] - now.getDate()) <= 1 && v[2]) p++;
      if (v[3] && days[now.getDay()].startsWith(v[3].slice(0, 3))) p++;
      if ($('#sc-place').value.trim().length > 1) p++;
      return p;
    });
    if (my !== runId) return;
    // 2 Learn words (0 points, registration)
    await ask(1, '2. Learn five words', [el('p', {}, 'Read these words slowly and try to remember them. You will be asked for them later.'), el('div', { class: 'stim', style: 'font-size:1.8rem;text-align:center' }, words.join('  ·  '))], () => 0);
    if (my !== runId) return;
    // 3 Attention: serial 7s (5)
    const sev = Array.from({ length: 5 }, (_, i) => el('input', { type: 'text', inputmode: 'numeric', 'aria-label': `Step ${i + 1}`, style: 'width:80px' }));
    parts.attention = await ask(2, '3. Attention: count back by 7s', [el('p', {}, 'Start at 100 and keep subtracting 7. Write five answers in your head first, then type them. No paper.'), el('div', { class: 'row' }, ...sev)], () => {
      let p = 0, prev = 100; sev.forEach((x) => { const v = +x.value; if (v === prev - 7) p++; if (v) prev = v; }); return p;
    });
    if (my !== runId) return;
    // 4 Language: fluency (3)
    const flu = el('textarea', { placeholder: 'dog, cat, …', 'aria-label': 'Animals' });
    const tmr = el('div', { class: 'score' }, '60 s');
    let left = 60; const iv = setInterval(() => { left--; tmr.textContent = left + ' s'; if (left <= 0) { clearInterval(iv); flu.disabled = true; tmr.textContent = 'Time\'s up'; } }, 1000);
    parts.language = await ask(3, '4. Language: name animals', [el('p', {}, 'Type as many different animals as you can in 60 seconds, separated by commas.'), tmr, flu], () => {
      clearInterval(iv);
      const n = new Set(flu.value.toLowerCase().split(/[,\n]+/).map((x) => x.trim()).filter((x) => x.length > 1)).size;
      parts.animals = n; return n >= 15 ? 3 : n >= 11 ? 2 : n >= 7 ? 1 : 0;
    });
    if (my !== runId) return;
    // 5 Abstraction (2)
    const ab = [['train', 'bicycle', ['transport', 'vehicle', 'travel', 'wheel', 'ride']], ['ruler', 'clock', ['measure', 'measuring']]];
    const abIn = ab.map(([a, b]) => inp(`How are a ${a} and a ${b} alike?`));
    parts.abstraction = await ask(4, '5. Abstraction: similarities', abIn.flat(), () => abIn.reduce((p, [, i], k) => p + (ab[k][2].some((w) => i.value.toLowerCase().includes(w)) ? 1 : 0), 0));
    if (my !== runId) return;
    // 6 Delayed recall (5)
    const rec = el('textarea', { placeholder: 'Type the five words', 'aria-label': 'Recalled words' });
    parts.recall = await ask(5, '6. Delayed recall', [el('p', {}, 'Type the five words from earlier, in any order.'), rec], () => words.filter((w) => rec.value.toUpperCase().split(/[^A-Z]+/).includes(w)).length);
    if (my !== runId) return;
    score = parts.orientation + parts.attention + parts.language + parts.abstraction + parts.recall;
    logAdd('screen', { score, ...parts });
    box.innerHTML = '';
    box.append(el('div', { class: 'results' }, stat('Total', score + ' / 20'), stat('Orientation', parts.orientation + ' / 5'), stat('Attention', parts.attention + ' / 5'), stat('Language', parts.language + ' / 3'), stat('Abstraction', parts.abstraction + ' / 2'), stat('Recall', parts.recall + ' / 5')),
      el('div', { class: 'feedback' }, `Words recalled: ${parts.recall} of 5 (${words.join(', ')}). Animals named: ${parts.animals}. This practice score has no cut-off and no norms. Typing speed, distraction and auto-correct all affect it. If you are worried about memory or thinking, please see a doctor or psychologist for a proper assessment.`),
      el('button', { onclick: () => screener(box) }, 'Try again'));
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
Object.keys(LOGS).forEach(renderProgress);
$('#stroop-mode').addEventListener('change', () => { runId++; keyHandler = null; stroop($('#stroop')); });
const emoHash = () => { if (location.hash === '#emotional') { $('#stroop-mode').value = 'emotional'; $('[data-panel=p-stroop]').click(); stroop($('#stroop')); } };
window.addEventListener('hashchange', emoHash); emoHash();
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
if (typeof profileGate === 'function') profileGate($('#gate'));
function renderSettings() {
  const host = $('#settings'); host.innerHTML = '';
  const cb = el('input', { type: 'checkbox', id: 'std', style: 'width:auto;margin-right:8px' }); cb.checked = STD;
  cb.addEventListener('change', () => { STD = cb.checked; store.set('std-mode', STD); runId++; keyHandler = null; location.reload(); });
  host.append(el('div', { class: 'row', style: 'gap:6px' }, el('label', { for: 'std', style: 'margin:0;display:flex;align-items:center' }, cb, 'Standardised mode'), el('span', { class: 'meta' }, STD ? '· on' : '· off')),
    el('p', { class: 'meta', style: 'margin:6px 0 0' }, 'Use it for research or repeated testing. Everyone gets the same instructions, an optional practice round, identical trial orders and Trail Making layouts, and full screen. Each session is flagged with the frame rate as a timing check' + (FPS ? ` (this screen: about ${FPS} Hz)` : '') + '. Use a keyboard or mouse in a quiet room.'));
  const cfg = window.SHEET_CONFIG || {};
  if (cfg.endpoint) {
    const c = store.get('share-consent', null);
    const box = el('div', { class: 'feedback', style: 'margin-top:12px' });
    if (c === null) {
      box.append(el('b', {}, 'Share your results with the researcher? '),
        'If you agree, each finished task sends your scores, profile and an anonymous code to a Google Sheet owned by the site author. It does not send your name, email or anything you typed in other exercises. You can stop at any time here. ',
        el('div', { class: 'row', style: 'margin-top:8px' },
          el('button', { onclick: () => { store.set('share-consent', 'yes'); renderSettings(); } }, 'Yes, share anonymously'),
          el('button', { class: 'ghost', onclick: () => { store.set('share-consent', 'no'); renderSettings(); } }, 'No, keep on this device')));
    } else {
      box.append(c === 'yes' ? `Sharing anonymous results is ON. Your participant code is ${participantId()}; quote it if you want your data removed. ` : 'Results stay on this device. ',
        el('button', { class: 'ghost', style: 'padding:4px 10px', onclick: () => { store.set('share-consent', c === 'yes' ? 'no' : 'yes'); renderSettings(); } }, c === 'yes' ? 'Stop sharing' : 'Start sharing'));
    }
    host.append(box);
  }
}
setTimeout(renderSettings, 800);
renderSettings();
renderMap();
stroop($('#stroop'));
gonogo($('#gonogo'));
reaction($('#rt'));
nback($('#nback'));
flanker($('#flanker'));
span($('#span'));
trail($('#trail'));
sortTask($('#sort'));
screener($('#screen'));
$('#nback-level').addEventListener('change', () => { runId++; keyHandler = null; nback($('#nback')); });
$('#span-mode').addEventListener('change', () => { runId++; span($('#span')); });
threat($('#threat'));
orbit($('#orbit'));
pairs();
$('#pairs-new').addEventListener('click', pairs);
$('#pairs-size').addEventListener('change', pairs);
intro($('#workout'), 'Four tasks, about 12 to 15 minutes. Find a quiet spot and use a keyboard if you can.', 'Start Brain Workout', workout);
history();
Object.keys(LOGS).forEach(renderProgress);
$('#stroop-mode').addEventListener('change', () => { runId++; keyHandler = null; stroop($('#stroop')); });
const emoHash = () => { if (location.hash === '#emotional') { $('#stroop-mode').value = 'emotional'; $('[data-panel=p-stroop]').click(); stroop($('#stroop')); } };
window.addEventListener('hashchange', emoHash); emoHash();
