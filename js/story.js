// Seven Days: each scene = [day, text, choices]; choice = [text, mood, energy, connection, skill tag or null, feedback]
const TAGS = { CBT: 'var(--cbt)', DBT: 'var(--dbt)', IPT: 'var(--ipt)', Exposure: 'var(--exp)', ACT: 'var(--mind)', Mindfulness: 'var(--mind)' };
const SCENES = [
  [1, 'Monday, 7:40 am. Riya\'s alarm goes off. She slept badly, worrying about Thursday\'s seminar presentation. Her first thought: "I\'m going to embarrass myself in front of everyone."', [
    ['Notice the thought and ask: what kind of thinking trap is this?', 5, 0, 0, 'CBT', 'Fortune telling spotted. Riya reminds herself she can\'t know how Thursday will go.'],
    ['Stay in bed scrolling for an hour to avoid thinking about it.', -5, -10, 0, null, 'Short relief, but she\'s now late and more anxious.'],
    ['Do one minute of slow breathing before getting up.', 5, 5, 0, 'Mindfulness', 'Her body settles a little. The worry is still there, quieter.'],
  ]],
  [1, 'Monday, evening. Her flatmate Arjun has left dishes in the sink again. Riya feels irritation building.', [
    ['Bang the pots around loudly so he gets the message.', -5, -5, -10, null, 'Arjun shuts his door. The tension in the flat grows.'],
    ['Plan a calm conversation for tomorrow using DEAR MAN.', 5, 0, 5, 'DBT', 'She writes down: describe, express, assert, reinforce. She feels more in control.'],
    ['Ignore it and say nothing, again.', -5, 0, -5, null, 'The resentment sits with her all evening.'],
  ]],
  [2, 'Tuesday morning. Riya talks to Arjun.', [
    ['"When dishes pile up I feel stressed. Could we split nights? I\'ll take Monday, Wednesday, Friday."', 5, 0, 15, 'IPT', 'Arjun admits he\'s been overwhelmed and agrees. Clear requests help relationships.'],
    ['"You\'re so lazy. I\'m sick of it."', -10, -5, -15, null, 'He gets defensive. Nothing changes, and now they\'re both upset.'],
    ['"It\'s fine, don\'t worry about it."', -5, 0, -5, null, 'Avoiding the dispute keeps it going.'],
  ]],
  [2, 'Tuesday afternoon. Her supervisor emails: "Can we meet about your draft?" Riya\'s heart drops. "She hated it. I\'ll fail the course."', [
    ['Write a quick thought record: evidence for and against.', 10, 0, 0, 'CBT', 'Against: last feedback was positive, and supervisors meet students all the time. Her anxiety drops from 80 to 45.'],
    ['Don\'t reply. Spend the evening imagining the worst.', -15, -10, 0, null, 'Catastrophising eats her evening. She sleeps badly again.'],
    ['Reply "Sure!" and then go for a fast 10-minute walk.', 5, 5, 0, 'DBT', 'Intense exercise from TIPP burns off some of the adrenaline.'],
  ]],
  [3, 'Wednesday. The meeting was fine: just small edits. But Riya now has a 9 out of 10 panic spike about tomorrow\'s talk while sitting in the library.', [
    ['Go to the washroom and splash cold water on her face.', 10, 5, 0, 'DBT', 'TIPP\'s temperature skill slows her heart. Panic drops to 5.'],
    ['Email the professor saying she\'s sick and can\'t present.', -10, 0, -5, null, 'Instant relief, then guilt. Avoidance teaches her brain the talk really was dangerous.'],
    ['Try to argue herself out of the panic with logic.', -5, -5, 0, null, 'At 9 out of 10, reasoning rarely gets through. Body-based skills work better first.'],
  ]],
  [3, 'Wednesday evening. Riya considers practising her talk.', [
    ['Practise once alone, then once in front of Arjun.', 10, -5, 10, 'Exposure', 'A small step up the ladder. Her anxiety starts at 70 and ends at 40.'],
    ['Read her slides silently ten times, but don\'t say them out loud.', 0, -5, 0, null, 'It feels productive but avoids the scary part: speaking.'],
    ['Skip practice. "If I think about it I\'ll panic."', -10, 0, 0, null, 'The fear stays untested.'],
  ]],
  [4, 'Thursday. Five minutes before the talk. Riya\'s hands are shaking and a thought loops: "Everyone will see I\'m a fraud."', [
    ['Silently say: "I\'m having the thought that I\'m a fraud." Then walk up anyway.', 10, 0, 5, 'ACT', 'Defusion. The thought comes along, but she\'s in the driver\'s seat, moving toward her value of learning.'],
    ['Grip her lucky pen and avoid all eye contact.', 0, 0, -5, null, 'Safety behaviours get her through, but she\'ll credit the pen, not herself.'],
    ['Leave before her turn.', -20, 0, -10, null, 'Avoidance at the last step. The fear will be bigger next time.'],
  ]],
  [4, 'Thursday, after. The talk went okay. She stumbled once. One classmate yawned. On the way home, all she can think about is the stumble and the yawn.', [
    ['List three things that went well, too.', 10, 0, 0, 'CBT', 'Mental filter caught. She remembers the good question she answered and the professor\'s nod.'],
    ['Replay the stumble 50 times.', -15, -10, 0, null, 'Rumination grows the moment until it feels like the whole talk.'],
    ['Text Meera: "Done! A bit shaky but I did it."', 5, 0, 10, 'IPT', 'Meera replies with three clapping emojis and "proud of you". Sharing helps.'],
  ]],
  [5, 'Friday. Riya\'s mum calls. Her grandmother is unwell, and Riya can\'t travel home until the semester break. She feels a heavy wave of sadness.', [
    ['Let herself cry and tell her mum how much she misses Nani.', 5, -5, 15, 'IPT', 'Expressing grief and connecting with family. It hurts and it helps.'],
    ['Push the feeling away and binge three episodes of a show.', -10, -5, -5, null, 'Numbing works for a bit, but the sadness is waiting afterwards.'],
    ['Accept: "I can\'t change this. I can call Nani tonight."', 5, 0, 10, 'DBT', 'Radical acceptance frees her to focus on what she can do.'],
  ]],
  [5, 'Friday night. Meera invites her to dinner with some coursemates. Riya feels tired and low and wants to stay in.', [
    ['Go for one hour, even though she doesn\'t feel like it.', 10, -5, 15, 'DBT', 'Opposite action for low mood. She laughs twice and feels a bit lighter.'],
    ['Stay in, with a plan to rest properly and sleep early.', 5, 10, 0, 'DBT', 'Rest from PLEASE is a valid choice when it is a plan, not avoidance.'],
    ['Stay in and spend the night scrolling other people\'s photos.', -15, -10, -5, null, 'Comparison scrolling deepens the low mood.'],
  ]],
  [6, 'Saturday morning. Riya wakes with a flat mood. Nothing feels worth doing.', [
    ['Schedule one small pleasant activity: a walk to the bakery.', 10, 5, 0, 'CBT', 'Behavioural activation: action first, motivation follows.'],
    ['Wait in bed until she "feels like" doing something.', -10, -10, 0, null, 'Motivation rarely arrives first when mood is low.'],
    ['Do a 5-4-3-2-1 grounding exercise, then get up.', 5, 5, 0, 'Mindfulness', 'Coming back to the present makes the next step feel possible.'],
  ]],
  [6, 'Saturday afternoon. Riya is invited to a big birthday party. Crowds make her very anxious; she usually avoids them.', [
    ['Go for 30 minutes and stay near Meera, aiming to talk to one new person.', 10, -5, 10, 'Exposure', 'A middle rung on her social ladder. She talks to someone about music for 10 minutes.'],
    ['Decline, but plan a coffee with two people next week as a smaller step.', 5, 5, 5, 'Exposure', 'Choosing a lower rung is still climbing.'],
    ['Say yes, then cancel an hour before.', -10, 0, -10, null, 'The last-minute cancel feeds the anxiety and the guilt.'],
  ]],
  [7, 'Sunday. Riya looks back at the week and feels the old voice: "I barely coped. Other people handle this easily."', [
    ['Notice the comparison, and write what she\'d say to a friend who had this week.', 10, 0, 0, 'CBT', '"You faced a talk, a hard call and a party. That\'s a lot." Self-compassion counts.'],
    ['Choose her top values, learning, family, friendship, and plan one step for each next week.', 10, 5, 5, 'ACT', 'Committed action. The week ahead has direction.'],
    ['Agree with the voice and decide she\'s just weak.', -15, -5, 0, null, 'Labelling herself erases all the evidence of her effort.'],
  ]],
  [7, 'Sunday evening. Riya calls Nani.', [
    ['Stay fully present on the call, noticing Nani\'s voice and laugh.', 10, 0, 15, 'Mindfulness', 'She remembers every word. Presence is a gift to both of them.'],
    ['Half-listen while checking emails.', -5, 0, -5, null, 'The call ends and she can barely remember it.'],
    ['Tell Nani about the presentation and ask for one of her stories.', 10, 0, 15, 'IPT', 'Nani tells her about her own first job. They both laugh.'],
  ]],
];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const fresh = () => ({ i: 0, m: 50, e: 60, c: 40, skills: {}, log: [] });
let S = store.get('story', fresh());
const clamp = (v) => Math.max(0, Math.min(100, v));

function stats() {
  const s = $('#stats'); s.innerHTML = '';
  [['Mood', S.m, 'var(--accent)'], ['Energy', S.e, 'var(--cbt)'], ['Connection', S.c, 'var(--ipt)']].forEach(([n, v, c]) =>
    s.append(el('span', { style: 'display:flex;gap:6px;align-items:center;flex:1;min-width:140px' }, n,
      el('span', { class: 'progress', style: 'flex:1' }, el('div', { style: `width:${v}%;background:${c}` })))));
}
function render() {
  stats();
  $('#bar').style.width = (S.i / SCENES.length) * 100 + '%';
  const box = $('#scene'); box.innerHTML = '';
  if (S.i >= SCENES.length) return ending();
  const [d, text, choices] = SCENES[S.i];
  $('#day').textContent = `Day ${d} of 7 · ${DAYS[d - 1]}`;
  box.append(el('div', { class: 'thought', style: 'font-style:normal' }, text), el('p', { class: 'meta' }, 'What does Riya do?'));
  const opts = el('div', { class: 'options' });
  shuffle(choices).forEach(([t, m, e, c, tag, fb]) => opts.append(el('button', { onclick: (ev) => {
    [...opts.children].forEach((x) => { x.disabled = true; });
    ev.currentTarget.classList.add(tag ? 'right' : 'wrong'); ev.currentTarget.style.opacity = 1;
    S.m = clamp(S.m + m); S.e = clamp(S.e + e); S.c = clamp(S.c + c);
    if (tag) S.skills[tag] = (S.skills[tag] || 0) + 1;
    S.log.push(tag); S.i++; store.set('story', S); stats();
    box.append(el('div', { class: 'feedback ' + (tag ? 'good' : 'warn') },
      tag ? el('span', { class: 'chip', style: `border-color:${TAGS[tag]};margin-right:6px` }, tag + ' skill') : el('strong', {}, 'Old habit. '), fb),
      el('button', { onclick: render }, S.i < SCENES.length ? 'Continue' : 'See how the week ended'));
  } }, t)));
  box.append(opts);
}
function ending() {
  $('#day').textContent = 'The week is over';
  const used = S.log.filter(Boolean).length;
  const avg = (S.m + S.e + S.c) / 3;
  const title = avg >= 70 ? 'A hard week, met with skill' : avg >= 50 ? 'Bumpy but steady' : 'A tough week';
  const msg = avg >= 70 ? 'Riya ends the week tired but proud. She didn\'t make the hard feelings go away; she learned she can act well alongside them.'
    : avg >= 50 ? 'Some moments went well and some slipped. That\'s what real weeks look like. Each skill used is practice for next time.'
    : 'Old habits took over a lot this week. That isn\'t failure, it\'s information. Replay and see what changes when Riya tries a skill.';
  const box = $('#scene');
  box.append(el('h2', {}, title), el('p', {}, msg), el('p', { class: 'meta' }, `Skills used in ${used} of ${SCENES.length} scenes.`));
  const chips = el('div', { class: 'chips' });
  Object.entries(S.skills).forEach(([k, v]) => chips.append(el('span', { class: 'chip', style: `border-color:${TAGS[k]}` }, `${k} × ${v}`)));
  box.append(chips, el('p', { class: 'lede', style: 'margin-top:12px' }, 'Which of these skills could you try in your own week? Each room on the home page lets you practise one in depth.'),
    el('div', { class: 'row' }, el('button', { onclick: () => { S = fresh(); store.set('story', S); render(); } }, 'Play again'), el('a', { class: 'btn', href: 'index.html', style: 'text-decoration:none;background:transparent;color:var(--accent)' }, 'Back to all games')));
}
$('#restart').addEventListener('click', () => { S = fresh(); store.set('story', S); render(); });
render();
