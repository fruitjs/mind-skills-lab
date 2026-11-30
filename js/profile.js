// Optional participant profile, stored only in this browser.
const PROFILE_FIELDS = [
  ['age', 'Age (years)', 'number', { min: 10, max: 110 }],
  ['gender', 'Gender', 'select', ['', 'Female', 'Male', 'Non-binary', 'Self-describe', 'Prefer not to say']],
  ['eduYears', 'Years of formal education (school + college)', 'number', { min: 0, max: 30 }],
  ['eduLevel', 'Highest education completed', 'select', ['', 'Up to 10th', '12th / higher secondary', 'Diploma', "Bachelor's", "Master's", 'Doctorate / MPhil', 'Other']],
  ['hand', 'Handedness', 'select', ['', 'Right', 'Left', 'Both']],
  ['lang', 'First language', 'text', { placeholder: 'e.g. Hindi' }],
  ['taskLang', 'Is English your most fluent reading language?', 'select', ['', 'Yes', 'No']],
  ['device', 'Device you are using now', 'select', ['', 'Mouse', 'Trackpad', 'Touch screen (phone/tablet)', 'Keyboard only']],
  ['sleep', 'Hours of sleep last night', 'number', { min: 0, max: 16, step: 0.5 }],
  ['colour', 'Any difficulty seeing colours?', 'select', ['', 'No', 'Yes', 'Not sure']],
];
const getProfile = () => store.get('profile', null);
function profileForm(host, onSave) {
  const p = getProfile() || {};
  const form = el('form', { class: 'pform' });
  PROFILE_FIELDS.forEach(([k, label, type, opt]) => {
    const id = 'pf-' + k;
    let input;
    if (type === 'select') input = el('select', { id }, ...opt.map((o) => el('option', o === (p[k] || '') ? { value: o, selected: '' } : { value: o }, o || '—')));
    else input = el('input', { id, type, value: p[k] ?? '', ...(opt || {}) });
    form.append(el('div', {}, el('label', { for: id }, label), input));
  });
  const msg = el('span', { class: 'meta' });
  form.append(el('div', { class: 'row', style: 'grid-column:1/-1;margin-top:6px' }, el('button', { type: 'submit' }, 'Save profile'), msg));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = { updated: Date.now() };
    PROFILE_FIELDS.forEach(([k, , type]) => { const v = $('#pf-' + k, form).value.trim(); if (v !== '') out[k] = type === 'number' ? +v : v; });
    store.set('profile', out);
    msg.textContent = 'Saved on this device.';
    if (onSave) onSave(out);
  });
  host.append(form,
    el('p', { class: 'meta', style: 'margin-top:8px' }, 'All fields are optional. They stay in this browser and are only used to interpret your results more fairly, since age, education, language, device and sleep all affect scores. They are included if you email or download your results.'));
}
// Snapshot attached to every logged result
const profileSnap = () => { const p = getProfile() || {}; return { age: p.age, edu: p.eduYears, device: p.device, sleep: p.sleep }; };
// Banner shown before tasks when no profile exists
function profileGate(host) {
  if (getProfile() || store.get('profile-skip', false)) return;
  const card = el('section', { class: 'card', style: 'border-left:4px solid var(--brain)' });
  card.append(el('h2', {}, 'Before you start: a little about you (optional)'),
    el('p', { class: 'lede' }, 'Age, education, device and sleep make a big difference to scores like reaction time and Trail Making. Telling us lets the Results page interpret your results more fairly.'));
  const formHost = el('div');
  profileForm(formHost, () => { card.replaceWith(el('div', { class: 'feedback good' }, 'Profile saved. You can edit it any time on the Results page.')); });
  card.append(formHost, el('button', { class: 'ghost', style: 'margin-top:10px', onclick: () => { store.set('profile-skip', true); card.remove(); } }, 'Skip for now'));
  host.prepend(card);
}
