// Optional participant profile, stored only in this browser.
const PROFILE_FIELDS = [
  ['name', 'Name (or first name)', 'text', { placeholder: 'e.g. Asha', autocomplete: 'given-name' }],
  ['age', 'Age (years)', 'number', { min: 6, max: 110 }],
  ['gender', 'Gender', 'select', ['', 'Female', 'Male', 'Non-binary', 'Self-describe', 'Prefer not to say']],
  ['marital', 'Relationship status', 'select', ['', 'Single', 'In a relationship', 'Married', 'Separated or divorced', 'Widowed', 'Prefer not to say']],
  ['parent', 'Children', 'select', ['', 'No children', 'Expecting a baby', 'Baby or toddler (under 3)', 'Young children (3 to 12)', 'Teenagers', 'Adult children', 'Prefer not to say']],
  ['carer', 'Caring for an ill or elderly family member?', 'select', ['', 'No', 'Yes']],
  ['occupation', 'Occupation', 'text', { placeholder: 'e.g. Teacher, student, retired' }],
  ['eduYears', 'Years of formal education (school + college)', 'number', { min: 0, max: 30 }],
  ['eduLevel', 'Highest qualification', 'select', ['', 'Up to 10th', '12th / higher secondary', 'Diploma', "Bachelor's", "Master's", 'Doctorate / MPhil', 'Other']],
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
    // Start from the saved profile so fields not on this form (such as conditions) are kept.
    const out = { ...(getProfile() || {}), updated: Date.now() };
    PROFILE_FIELDS.forEach(([k, , type]) => { const v = $('#pf-' + k, form).value.trim(); if (v !== '') out[k] = type === 'number' ? +v : v; else delete out[k]; });
    store.set('profile', out);
    msg.textContent = 'Saved on this device.';
    if (onSave) onSave(out);
  });
  host.append(form,
    el('p', { class: 'meta', style: 'margin-top:8px' }, 'All fields are optional. They stay in this browser and are only used to interpret your results more fairly, since age, education, language, device and sleep all affect scores, and to tailor the suggestions on the For you page. They are included if you email or download your results.'));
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

// Welcome check-in, asked once per visit (browser session), prefilled from last time.
const WELCOME_FIELDS = ['name', 'age', 'gender', 'marital', 'occupation', 'eduLevel'];
function profileWelcome(force) {
  let seen = false;
  try { seen = sessionStorage.getItem('welcomed') === '1'; } catch {}
  if (seen && !force) return;
  const p = getProfile() || {};
  const dlg = el('dialog', { class: 'info-dlg welcome-dlg', 'aria-labelledby': 'wl-title' });
  const form = el('form', { class: 'pform', method: 'dialog' });
  PROFILE_FIELDS.filter(([k]) => WELCOME_FIELDS.includes(k)).forEach(([k, label, type, opt]) => {
    const id = 'wl-' + k;
    const input = type === 'select'
      ? el('select', { id }, ...opt.map((o) => el('option', o === (p[k] || '') ? { value: o, selected: '' } : { value: o }, o || '—')))
      : el('input', { id, type, value: p[k] ?? '', ...(opt || {}) });
    form.append(el('div', {}, el('label', { for: id }, label), input));
  });
  const done = () => { try { sessionStorage.setItem('welcomed', '1'); } catch {} dlg.close(); dlg.remove(); };
  form.append(el('div', { class: 'row', style: 'grid-column:1/-1;margin-top:6px' },
    el('button', { type: 'submit' }, p.name ? 'Confirm and continue' : 'Save and continue'),
    el('button', { type: 'button', class: 'ghost', onclick: done }, 'Skip for now')));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const out = { ...(getProfile() || {}), updated: Date.now() };
    PROFILE_FIELDS.filter(([k]) => WELCOME_FIELDS.includes(k)).forEach(([k, , type]) => {
      const v = $('#wl-' + k, form).value.trim();
      if (v !== '') out[k] = type === 'number' ? +v : v; else delete out[k];
    });
    store.set('profile', out);
    done();
    document.dispatchEvent(new CustomEvent('profile-saved', { detail: out }));
  });
  dlg.addEventListener('cancel', () => { try { sessionStorage.setItem('welcomed', '1'); } catch {} });
  // Close on a click in the grey backdrop (outside the dialog box).
  // Only when the press also started there, so drag-selecting text never closes it.
  const outside = (e) => { const r = dlg.getBoundingClientRect(); return e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
  let downOutside = false;
  dlg.addEventListener('pointerdown', (e) => { downOutside = outside(e); });
  dlg.addEventListener('click', (e) => { if (downOutside && outside(e)) done(); downOutside = false; });
  dlg.append(el('div', { class: 'info-head' }, el('h2', { id: 'wl-title' }, p.name ? `Welcome back, ${p.name}` : 'Welcome to Mind Skills Lab'),
    el('button', { type: 'button', class: 'ghost info-x', 'aria-label': 'Close', title: 'Close', onclick: done }, '✕')),
    el('p', { class: 'lede' }, p.name ? 'Please check these are still right. They help interpret your results.' : 'Before you start, a few details help interpret your results and tailor suggestions.'),
    form,
    el('p', { class: 'meta', style: 'margin-top:10px' }, 'Stored only in this browser. Your name is never sent to the research sheet. You can change these any time on the Results page.'));
  document.body.append(dlg);
  dlg.showModal();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => profileWelcome()); else profileWelcome();
