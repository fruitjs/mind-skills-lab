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

// Relationship map
function drawMap() {
  const list = store.get('ipt-inv', []);
  const svg = $('#inv-map');
  const col = { Supportive: 'var(--good)', Mixed: 'var(--cbt)', Strained: 'var(--warn)' };
  let h = [170, 120, 65].map((r) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="var(--border)" stroke-width="2"/>`).join('');
  h += '<circle cx="200" cy="200" r="20" fill="var(--accent)"/><text x="200" y="205" text-anchor="middle" fill="var(--bg)" font-size="13" font-weight="700">You</text>';
  const by = { 1: [], 2: [], 3: [] };
  list.forEach((p, i) => by[p.c].push([p, i]));
  [[1, 65], [2, 120], [3, 170]].forEach(([c, r]) => by[c].forEach(([p, i], k, arr) => {
    const a = (k / arr.length) * Math.PI * 2 - Math.PI / 2 + c * 0.4;
    const x = 200 + r * Math.cos(a), y = 200 + r * Math.sin(a);
    const name = p.n.replace(/[<>&"]/g, '');
    h += `<g><circle cx="${x}" cy="${y}" r="16" fill="${col[p.f]}"/><text x="${x}" y="${y + 30}" text-anchor="middle" fill="var(--text)" font-size="12">${name}</text></g>`;
  }));
  svg.innerHTML = h;
  const tip = $('#inv-tip');
  if (!list.length) { tip.classList.add('hidden'); return; }
  tip.classList.remove('hidden');
  const strained = list.filter((p) => p.f === 'Strained').length, close = list.filter((p) => p.c == 1).length;
  tip.textContent = close === 0 ? 'Your inner circle is empty right now. In IPT, building even one closer connection is a common goal.'
    : strained ? `${strained} relationship(s) feel strained. A therapist might explore what each of you expects from the other.`
    : 'You have supportive people close by. Notice who you could lean on this week.';
}
$('#inv-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = $('#inv-name').value.trim().slice(0, 14); if (!n) return;
  const list = store.get('ipt-inv', []); list.push({ n, c: +$('#inv-close').value, f: $('#inv-feel').value }); store.set('ipt-inv', list);
  $('#inv-name').value = ''; drawMap();
});

setupTabs(); picker(); drawMap();
