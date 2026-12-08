// On-device interpretation of Brain Lab results. Nothing is sent anywhere.
const ONLY_STD = new URLSearchParams(location.search).get('std') === '1';
const log = (k) => store.get('brain-log-' + k, []).filter((e) => !ONLY_STD || e.std);
const median = (a) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : Math.round(((s[m - 1] + s[m]) / 2) * 10) / 10; };
const P = getProfile() || {};
const age = P.age, edu = P.eduYears, touch = /Touch/.test(P.device || '');
const olderAdj = age >= 60 ? 2 : age >= 40 ? 1 : 0;

// Each metric: how to get values, a reference range (or null), direction, and notes.
const METRICS = [
  { domain: 'Processing speed', key: 'rt', name: 'Simple reaction time', get: (e) => e.avg, unit: 'ms', better: 'lower',
    range: () => { let r = [[190, 320], [210, 350], [240, 420]][olderAdj]; if (touch) r = [r[0] + 30, r[1] + 60]; return r; },
    note: 'Typical simple reaction time is about 200 to 300 ms in young adults. It slows gradually with age, and touch screens add delay.' },
  { domain: 'Processing speed', key: 'trail', name: 'Trail Making Part A time', get: (e) => e.a, unit: 's', better: 'lower', range: null,
    note: 'This digital layout is not the paper test, so published Part A norms do not apply. It is compared with your own trend only.' },
  { domain: 'Attention and inhibition', key: 'stroop', name: 'Stroop effect', get: (e) => e.interference, unit: 'ms', better: 'lower',
    range: () => [20, [150, 170, 220][olderAdj]], acc: (e) => e.acc,
    note: 'Computer colour-word Stroop effects usually fall between a few tens and about 150 ms, and they are larger in older adults. A bigger effect means more interference from reading.' },
  { domain: 'Attention and inhibition', key: 'flanker', name: 'Flanker effect', get: (e) => e.interference, unit: 'ms', better: 'lower',
    range: () => [10, [120, 140, 170][olderAdj]], acc: (e) => e.acc,
    note: 'Arrow flanker effects are commonly about 30 to 100 ms.' },
  { domain: 'Attention and inhibition', key: 'gonogo', name: 'Go/No-Go false alarms', get: (e) => e.fa, unit: '%', better: 'lower',
    range: () => [0, 30],
    note: 'With 75% "go" trials, pressing on some "no-go" trials is normal. A high rate points to weaker response inhibition in that session.' },
  { domain: 'Attention and inhibition', key: 'orbit', name: 'Odd orbit search time', get: (e) => e.avg, unit: 'ms', better: 'lower', range: null,
    note: 'There is no reference range for this task, so it is compared with your own sessions only. Wrong taps and missed rounds in the task itself show when focus slipped.' },
  { domain: 'Working memory', key: 'spanf', name: 'Digit span forward', get: (e) => e.span, unit: '', better: 'higher',
    range: () => [edu !== undefined && edu < 10 ? 4 : 5, 8],
    note: 'Most adults recall about 6 to 7 digits forwards, a bit fewer with less formal education. Note that it was typed, not spoken.' },
  { domain: 'Working memory', key: 'spanb', name: 'Digit span backward', get: (e) => e.span, unit: '', better: 'higher',
    range: () => [edu !== undefined && edu < 10 ? 3 : 4 - (olderAdj === 2 ? 1 : 0), 7],
    note: 'Most adults recall about 4 to 5 digits backwards.' },
  { domain: 'Working memory', key: 'nback', name: 'N-back accuracy', get: (e) => e.acc, unit: '%', better: 'higher',
    range: (vals, entries) => { const lv = entries[entries.length - 1].level || 2; return { 1: [85, 100], 2: [65, 100], 3: [50, 100] }[lv]; },
    label: (entries) => `${entries[entries.length - 1].level || 2}-back accuracy`,
    note: 'Accuracy falls steeply as n rises. Only sessions at your latest level are used.' , filter: (l) => { const lv = l.length ? l[l.length - 1].level || 2 : 2; return l.filter((e) => (e.level || 2) === lv); } },
  { domain: 'Cognitive flexibility', key: 'trail', id: 'ratio', name: 'Trail Making B ÷ A', get: (e) => Math.round((e.b / e.a) * 100) / 100, unit: '', better: 'lower',
    range: () => [1.2, 3.0],
    note: 'Using the ratio removes simple speed from the score. Healthy adults usually take roughly two to two and a half times as long on B. Ratios above about 3 suggest a larger switching cost.' },
  { domain: 'Cognitive flexibility', key: 'sort', name: 'Card sort: rules found (of 48 cards)', get: (e) => e.cats, unit: '', better: 'higher',
    range: () => [2, 6],
    note: 'Finding at least 2 or 3 rules in 48 cards is common. Many perseverative errors, meaning sticking with the old rule, suggest difficulty letting go of a rule.' },
  { domain: 'Cognitive flexibility', key: 'sort', id: 'persev', name: 'Card sort: perseverative errors', get: (e) => e.persev, unit: '', better: 'lower', range: null,
    note: 'There is no reference range for this task, so it is compared with your own sessions only.' },
  { domain: 'Emotional attention', key: 'estroop', name: 'Emotional Stroop slowing', get: (e) => e.interference, unit: 'ms', better: 'bias', range: () => [-30, 30],
    note: 'Slowing of more than about 30 ms on charged words suggests attention was being pulled toward them. That kind of attentional bias is seen in anxiety and low mood, but also in many people without either.' },
  { domain: 'Emotional attention', key: 'threat', name: 'Threat advantage', get: (e) => e.diff, unit: 'ms', better: 'bias', range: () => [-150, 150],
    note: 'Positive values mean angry faces were found faster. The effect is inconsistent across studies, and emoji faces are not validated.' },
  { domain: 'Orientation and memory (practice screener)', key: 'screen', name: 'Practice screener total', get: (e) => e.score, unit: '/20', better: 'higher', range: null,
    note: 'The practice screener has no norms or cut-offs and is not the MoCA or MMSE. See the domain breakdown in the task itself.',
    extra: (entries) => { const e = entries[entries.length - 1]; const f = []; if (e.recall !== undefined && e.recall <= 2) f.push(`Recalled ${e.recall} of 5 words.`); if (e.orientation !== undefined && e.orientation < 4) f.push(`Orientation ${e.orientation} of 5.`); return f.length ? f.join(' ') + ' If this repeats across sessions and there are everyday memory concerns, it is worth discussing with a doctor or psychologist.' : ''; } },
];

function evaluate(m) {
  let entries = log(m.key);
  if (m.filter) entries = m.filter(entries);
  if (!entries.length) return null;
  const vals = entries.map(m.get).filter((v) => typeof v === 'number' && !isNaN(v));
  if (!vals.length) return null;
  const recent = median(vals.slice(-3));
  const range = m.range ? m.range(vals, entries) : null;
  let verdict = 'na', text = '';
  if (range) {
    const [lo, hi] = range;
    if (m.better === 'bias') { verdict = recent > hi ? 'look' : 'typ'; }
    else if (m.better === 'lower') verdict = recent > hi ? 'look' : recent < lo ? 'good' : 'typ';
    else verdict = recent < lo ? 'look' : recent > hi ? 'good' : 'typ';
  }
  // Own trend
  let trend = '';
  if (vals.length >= 4) {
    const a = (vals[0] + vals[1]) / 2, b = (vals[vals.length - 2] + vals[vals.length - 1]) / 2;
    const ch = b - a, rel = Math.abs(ch) / (Math.abs(a) || 1);
    if (rel < 0.1) trend = 'stable across sessions';
    else if ((ch < 0) === (m.better === 'lower')) trend = m.better === 'bias' ? (ch < 0 ? 'decreasing over sessions' : 'increasing over sessions') : 'improving over sessions (practice helps here too)';
    else trend = m.better === 'bias' ? (ch < 0 ? 'decreasing over sessions' : 'increasing over sessions') : 'lower than in your earlier sessions; check sleep, device and distractions';
  } else if (vals.length > 1) trend = `${vals.length} sessions, too few for a trend`;
  else trend = 'single session, so treat as a rough snapshot';
  const accs = m.acc ? entries.slice(-3).map(m.acc) : [];
  const lowAcc = accs.length && median(accs) < 80;
  return { m, entries, vals, recent, range, verdict, trend, lowAcc, extra: m.extra ? m.extra(entries) : '' };
}

const LBL = { typ: ['Typical', 'v-typ'], good: ['Strong', 'v-good'], look: ['Worth a look', 'v-look'], na: ['Own trend', 'v-na'] };
const results = METRICS.map(evaluate).filter(Boolean);

function renderProfile() {
  const host = $('#profile'); host.innerHTML = '';
  const p = getProfile();
  if (p) host.append(el('p', { class: 'meta' }, `Age ${p.age ?? '–'} · ${p.gender || 'gender not given'} · ${p.eduYears ?? '–'} years of education (${p.eduLevel || '–'}) · ${p.hand ? p.hand + '-handed' : 'handedness –'} · first language ${p.lang || '–'} · device: ${p.device || '–'} · sleep ${p.sleep ?? '–'} h`));
  else host.append(el('p', { class: 'meta' }, 'No profile yet. Adding one lets the ranges below adjust for age, education and device.'));
  const d = el('details', p ? {} : { open: '' }); d.append(el('summary', {}, p ? 'Edit profile' : 'Add profile'));
  profileForm(d, () => location.reload());
  host.append(d);
}

function renderDomains() {
  const host = $('#domains'); host.innerHTML = '';
  if (!results.length) { host.append(el('p', {}, 'No Brain Lab results yet. Try a few tasks in ', el('a', { href: 'brain.html' }, 'Brain Lab'), ', ideally each more than once, then come back.')); return; }
  const doms = [...new Set(results.map((r) => r.m.domain))];
  doms.forEach((d) => {
    const sec = el('div', { class: 'domain' }, el('h3', {}, d));
    results.filter((r) => r.m.domain === d).forEach((r) => {
      const [lab, cls] = LBL[r.verdict];
      const name = r.m.label ? r.m.label(r.entries) : r.m.name;
      sec.append(el('div', { class: 'mrow' },
        el('div', {}, el('b', {}, name), el('div', { class: 'meta' }, r.trend + (r.lowAcc ? ' · accuracy below 80%, interpret with caution' : ''))),
        el('div', { class: 'ref meta' }, `You: ${r.recent}${r.m.unit}` + (r.range ? ` · reference ${r.range[0]}–${r.range[1]}${r.m.unit}` : '')),
        el('span', { class: 'verdict ' + cls }, lab)));
      sec.append(el('p', { class: 'meta', style: 'margin:0 0 6px' }, r.m.note + (r.extra ? ' ' + r.extra : '')));
    });
    host.append(sec);
  });
}

function overallText() {
  if (!results.length) return ['No results yet.'];
  const lines = [];
  const look = results.filter((r) => r.verdict === 'look' && r.m.better !== 'bias');
  const good = results.filter((r) => r.verdict === 'good');
  const bias = results.filter((r) => r.m.better === 'bias' && r.verdict === 'look');
  const domainsDone = [...new Set(results.map((r) => r.m.domain))];
  const sessions = results.reduce((a, r) => a + r.vals.length, 0);
  lines.push(`Based on ${sessions} task sessions across ${domainsDone.length} domain${domainsDone.length > 1 ? 's' : ''}.`);
  if (!look.length) lines.push('All measures with a reference range fell within or above the broad typical range. Nothing here stands out.');
  else lines.push(`Outside the typical range in the weaker direction: ${look.map((r) => r.m.name.toLowerCase()).join(', ')}. One-off results like this are common and often reflect device, fatigue, distraction or unfamiliarity with the task. Repeat on another day before reading anything into it.`);
  if (good.length) lines.push(`Relative strengths: ${good.map((r) => r.m.name.toLowerCase()).join(', ')}.`);
  if (bias.length) lines.push(`Emotional attention: ${bias.map((r) => r.m.name.toLowerCase()).join(' and ')} suggest${bias.length > 1 ? '' : 's'} attention was drawn to emotional material in these sessions. That is common, and worth exploring rather than worrying about.`);
  const single = results.filter((r) => r.vals.length < 2).length;
  if (single) lines.push(`${single} measure${single > 1 ? 's are' : ' is'} based on a single session. Two or three sessions on different days give a far more reliable picture.`);
  const p = getProfile();
  if (!p) lines.push('No profile was given, so the ranges assume a young adult using a mouse.');
  else if (p.sleep !== undefined && p.sleep < 6) lines.push('You reported under 6 hours of sleep. Short sleep slows reaction time and reduces working memory.');
  if (p && p.taskLang === 'No') lines.push('English is not your most fluent reading language. That can increase Stroop effects and lower scores on word-based tasks.');
  if (p && p.colour && p.colour !== 'No') lines.push('You reported possible colour-vision difficulty, so colour-based tasks (Stroop, card sort) may not be valid for you.');
  lines.push('Conclusion: these results describe how you did on these practice tasks on this device. They are not a measure of ability or brain health and cannot support a diagnosis.');
  return lines;
}
function renderOverall() {
  const host = $('#overall'); host.innerHTML = '';
  const lines = overallText();
  host.append(el('ul', {}, ...lines.map((l) => el('li', {}, l))));
}

// Exports
const ALL_KEYS = ['stroop', 'estroop', 'flanker', 'gonogo', 'rt', 'nback', 'spanf', 'spanb', 'trail', 'sort', 'screen', 'pairs', 'threat', 'orbit'];
function csv() {
  const p = getProfile() || {};
  const rows = [];
  ALL_KEYS.forEach((k) => log(k).forEach((e) => {
    const { t, p: snap, ...metrics } = e;
    rows.push({ task: k, datetime: new Date(t).toISOString(), age: snap?.age ?? p.age ?? '', gender: p.gender ?? '', edu_years: snap?.edu ?? p.eduYears ?? '', edu_level: p.eduLevel ?? '', occupation: p.occupation ?? '', handedness: p.hand ?? '', first_language: p.lang ?? '', device: snap?.device ?? p.device ?? '', sleep_h: snap?.sleep ?? p.sleep ?? '', ...metrics });
  }));
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const esc = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
}
function save(text, name, type) {
  const a = el('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
}
function interpretationText() {
  const out = ['Mind Skills Lab: results and interpretation', `Generated ${new Date().toLocaleString()}`, ''];
  const p = getProfile();
  if (p) out.push(`Name: ${p.name || '-'} | Occupation: ${p.occupation || '-'} | Qualification: ${p.eduLevel || '-'}`);
  if (p) out.push(`Profile: age ${p.age ?? '-'}, ${p.gender || '-'}, ${p.eduYears ?? '-'} yrs education, ${p.hand ? p.hand + '-handed' : 'handedness -'}, device ${p.device || '-'}, sleep ${p.sleep ?? '-'} h`, '');
  out.push('SUMMARY', ...overallText().map((l) => '- ' + l), '');
  results.forEach((r) => out.push(`${r.m.domain} | ${r.m.label ? r.m.label(r.entries) : r.m.name}: ${r.recent}${r.m.unit}${r.range ? ` (ref ${r.range[0]}-${r.range[1]})` : ''} [${LBL[r.verdict][0]}] ${r.trend}`));
  out.push('', 'Browser practice tasks; not standardised or diagnostic.');
  return out.join('\n');
}
$('#csv').addEventListener('click', () => save(csv(), `mind-skills-results-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv'));
$('#txt').addEventListener('click', () => save(interpretationText(), `mind-skills-interpretation-${new Date().toISOString().slice(0, 10)}.txt`, 'text/plain'));

renderProfile(); renderOverall(); renderDomains();
(function stdToggle() {
  const cb = el('input', { type: 'checkbox', id: 'onlystd', style: 'width:auto;margin-right:8px' }); cb.checked = ONLY_STD;
  cb.addEventListener('change', () => { location.search = cb.checked ? '?std=1' : ''; });
  $('#domains').before(el('label', { for: 'onlystd', style: 'display:flex;align-items:center;font-weight:500;margin:0 0 8px' }, cb, 'Only use sessions run in standardised mode'));
})();
