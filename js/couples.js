// Couples counselling: relationship check-ins for each partner, guided conversation sets,
// and two games couples play together on one device. Everything is saved in this browser.
(function () {
  const names = () => { const n = store.get('cp-names', {}); return { a: (n.a || '').trim() || 'Partner A', b: (n.b || '').trim() || 'Partner B' }; };
  const nm = (w) => names()[w];
  const other = (w) => (w === 'a' ? 'b' : 'a');
  const who = (w) => el('span', { class: 'cp-chip cp-' + w }, nm(w));
  const fill = (s, w) => s.replace(/\{A\}/g, nm(w)).replace(/\{O\}/g, nm(other(w))).replace(/\{PA\}/g, nm('a')).replace(/\{PB\}/g, nm('b'));
  const DV = 'India Women Helpline 181 (or 112 in an emergency), US National Domestic Violence Hotline 1-800-799-7233, UK National Domestic Abuse Helpline 0808 2000 247, or find a service near you at ';
  const changed = []; // redraw functions to call when the partners' names change

  // ---------- Partner names ----------
  const nIn = { a: $('#cp-a'), b: $('#cp-b') };
  const saved = store.get('cp-names', {});
  ['a', 'b'].forEach((w) => {
    nIn[w].value = saved[w] || '';
    nIn[w].addEventListener('input', () => { store.set('cp-names', { a: nIn.a.value, b: nIn.b.value }); });
    nIn[w].addEventListener('change', () => changed.forEach((f) => f()));
  });

  // ---------- Relationship check-ins ----------
  const AGREE = ['Not at all true', 'A little true', 'Somewhat true', 'Mostly true', 'Completely true'];
  const FREQ = ['Never or rarely', 'Sometimes', 'Often', 'Almost always'];
  // Items: [text, subscale, reverse-scored]. Original items written for this site.
  const Q = {
    sat: {
      name: 'Relationship satisfaction', short: 'Satisfaction', time: '8 questions · about 2 minutes', scale: AGREE, max: 32, higher: 'better',
      stem: 'Think about your marriage or relationship over the past month. How true is each statement for you?',
      items: [
        ['Overall, I am happy in our relationship.', 'sat'],
        ['Our relationship meets my most important needs.', 'sat'],
        ['If I could choose again, I would still choose my partner.', 'sat'],
        ['When I think about my partner, I feel warmth and fondness.', 'sat'],
        ['I often wonder whether I would be better off without this relationship.', 'sat', true],
        ['We enjoy spending time together.', 'sat'],
        ['I feel that we are a team.', 'sat'],
        ['I feel hopeful about our future together.', 'sat'],
      ],
      subs: {},
      bands: [[12, 'Low satisfaction', 'b4'], [19, 'Strained', 'b3'], [25, 'Mostly satisfied', 'b1'], [32, 'Highly satisfied', 'b0']],
      meaning: {
        'Low satisfaction': 'You are deeply unhappy in the relationship right now. That is painful, and it is also common among couples who start counselling. A couples counsellor can help you both understand what has gone wrong and what you each want.',
        Strained: 'The relationship feels strained. Some needs are not being met. Use the conversation sets to talk about what is missing, and consider working with a couples counsellor.',
        'Mostly satisfied': 'You are mostly satisfied, with some areas to work on. Compare your answers with your partner\'s to see where you differ.',
        'Highly satisfied': 'You are very satisfied with the relationship. Keep investing in what works: time together, appreciation and repair after arguments.',
      },
    },
    conf: {
      name: 'Conflict patterns', short: 'Conflict', time: '15 questions · about 3 minutes', scale: FREQ, max: 36, higher: 'worse',
      stem: 'Think about the disagreements you have had in the past month. How often do you do each of these? Answer about yourself, not your partner.',
      items: [
        ['When I raise a problem, I start with blame or criticism.', 'crit'],
        ['I use words like "always" and "never" about my partner.', 'crit'],
        ['I criticise my partner as a person, not just what they did.', 'crit'],
        ['During disagreements I roll my eyes, mock or use sarcasm.', 'cont'],
        ['When we argue, I feel that I am better than my partner.', 'cont'],
        ['I call my partner names or insult them.', 'cont'],
        ['When my partner complains, I defend myself or make excuses instead of listening.', 'def'],
        ['I answer a complaint with a complaint of my own.', 'def'],
        ['I find it hard to admit my part in a problem.', 'def'],
        ['During arguments I go silent or stop responding.', 'stone'],
        ['When things get heated, I walk away or ignore my partner.', 'stone'],
        ['During arguments I feel so overwhelmed that I can\'t think straight.', 'stone'],
        ['During an argument, one of us manages to lighten the mood or say sorry.', 'rep'],
        ['Even when I am upset, I can still hear my partner\'s point of view.', 'rep'],
        ['After a fight, we talk it through and make up.', 'rep'],
      ],
      subs: {
        crit: ['Criticism and harsh start-ups', 9, 'Gentle start-up: describe the situation and your feeling, then ask for what you need ("I feel … about … and I need …").'],
        cont: ['Contempt and sarcasm', 9, 'Build a habit of appreciation: notice and say out loud what your partner does well, every day.'],
        def: ['Defensiveness', 9, 'Take responsibility for even a small part of the problem ("You\'re right, I did …").'],
        stone: ['Shutting down', 9, 'Notice when you feel flooded and ask for a break of at least 20 minutes, to calm down rather than to stew, then come back to it.'],
        rep: ['Repair after conflict', 9, ''],
      },
      total: ['crit', 'cont', 'def', 'stone'],
      bands: [[8, 'Few harmful patterns', 'b0'], [16, 'Some harmful patterns', 'b2'], [24, 'Frequent harmful patterns', 'b3'], [36, 'Entrenched harmful patterns', 'b4']],
      meaning: {
        'Few harmful patterns': 'You rarely use the conflict patterns that most damage relationships. Every couple argues: what matters is how.',
        'Some harmful patterns': 'Some harmful patterns show up in your arguments. Look at your highest area below and practise its antidote in the Warmth relay game.',
        'Frequent harmful patterns': 'Harmful patterns come up often. They tend to feed each other: criticism draws defensiveness, which draws more criticism. A couples counsellor can help you break the cycle.',
        'Entrenched harmful patterns': 'Arguments regularly include several harmful patterns. This wears down even strong relationships. Please consider couples counselling, and if arguments ever feel frightening or unsafe, take the private safety check.',
      },
    },
    conn: {
      name: 'Connection and trust', short: 'Connection', time: '12 questions · about 3 minutes', scale: AGREE, max: 48, higher: 'better',
      stem: 'Think about the past month. How true is each statement for you?',
      items: [
        ['When I reach out for attention or support, my partner usually turns towards me.', 'resp'],
        ['My partner understands how I feel.', 'resp'],
        ['I feel listened to when I talk about my day.', 'resp'],
        ['I trust my partner to be honest with me.', 'trust'],
        ['I can rely on my partner when things go wrong.', 'trust'],
        ['I worry that my partner will let me down.', 'trust', true],
        ['We show each other affection most days.', 'aff'],
        ['I feel close to my partner, physically and emotionally.', 'aff'],
        ['I feel lonely in our relationship.', 'aff', true],
        ['Housework and family responsibilities feel fairly shared.', 'team'],
        ['We make important decisions, such as about money, together.', 'team'],
        ['We respect each other\'s families and friends.', 'team'],
      ],
      subs: {
        resp: ['Responsiveness', 12, 'Notice small bids for attention (a comment, a sigh, a touch) and turn towards them.'],
        trust: ['Trust and reliability', 12, 'Keep small promises, and be open about money, phones and plans.'],
        aff: ['Affection and closeness', 12, 'Make a little daily time for affection that is not about solving problems.'],
        team: ['Teamwork and fairness', 12, 'Talk about how work, money and family duties are shared, using the "Family, roles and money" conversation.'],
      },
      bands: [[19, 'Disconnected', 'b4'], [29, 'Distant', 'b3'], [38, 'Connected', 'b1'], [48, 'Strongly connected', 'b0']],
      meaning: {
        Disconnected: 'You feel disconnected from your partner. Loneliness inside a relationship is hard. Small, regular moments of turning towards each other can start to rebuild closeness, and a counsellor can help.',
        Distant: 'There is some distance between you. Look at your lowest area below for a place to start.',
        Connected: 'You feel connected, with some areas that could be stronger.',
        'Strongly connected': 'You feel strongly connected and able to rely on each other.',
      },
    },
  };
  const SAFETY = [
    'Are you afraid of your partner, or of what they might do?',
    'In the past year, has your partner hit, slapped, pushed, kicked, choked or physically hurt you?',
    'Has your partner forced or pressured you into sexual activity you did not want?',
    'Does your partner control your money, your phone, where you go or who you see?',
    'Has your partner threatened to hurt you, your children or themselves, or to take the children away?',
    'Do you often have to watch what you say or do to avoid your partner\'s anger?',
  ];
  const band = (q, s) => q.bands.find(([hi]) => s <= hi);
  const itemScore = (q, i, v) => (q.items[i][2] ? q.scale.length - 1 - v : v);
  function scoreOf(q, a) {
    const subs = {};
    Object.keys(q.subs).forEach((k) => { subs[k] = 0; });
    let total = 0;
    a.forEach((v, i) => {
      const s = itemScore(q, i, v), k = q.items[i][1];
      if (k in subs) subs[k] += s;
      if (!q.total || q.total.includes(k)) total += s;
    });
    return { total, subs };
  }
  const histKey = (id) => 'cp-q-' + id;
  const draftKey = (id, w) => `cp-draft-${id}-${w}`;
  let curQ = store.get('cp-pick', 'sat'), curWho = 'a';

  const pickHost = $('#cp-pick'), formHost = $('#cp-form');
  function drawPick() {
    pickHost.innerHTML = '';
    [...Object.entries(Q).map(([id, q]) => [id, q.name, q.time]), ['safety', 'Private safety check', '6 yes or no questions · not saved']].forEach(([id, n, t]) =>
      pickHost.append(el('button', { type: 'button', 'aria-pressed': String(id === curQ), onclick: () => { curQ = id; store.set('cp-pick', id); drawPick(); drawForm(); } }, el('b', {}, n), el('span', {}, t))));
  }

  function drawForm() {
    formHost.innerHTML = '';
    if (curQ === 'safety') return drawSafety();
    const q = Q[curQ], id = curQ;
    const whoRow = el('div', { class: 'cp-who', role: 'group', 'aria-label': 'Who is answering?' }, el('span', { class: 'meta' }, 'Who is answering?'),
      ...['a', 'b'].map((w) => el('button', { type: 'button', class: 'cp-' + w, 'aria-pressed': String(w === curWho), onclick: () => { curWho = w; drawForm(); } }, nm(w))));
    const draft = store.get(draftKey(id, curWho), []);
    const a = q.items.map((_, i) => (Number.isInteger(draft[i]) ? draft[i] : null));
    const live = el('div', { class: 'q-live', 'aria-live': 'polite' });
    const list = el('ol', { class: 'q-items' });
    q.items.forEach(([text], i) => {
      const name = `${id}-${curWho}-${i}`;
      const opts = el('div', { class: 'q-opts' + (q.scale.length === 5 ? ' cp-5' : ''), role: 'radiogroup', 'aria-labelledby': name + '-t' });
      q.scale.forEach((o, v) => {
        const r = el('input', { type: 'radio', name, value: v, id: `${name}-${v}` });
        if (a[i] === v) r.checked = true;
        r.addEventListener('change', () => { a[i] = v; update(); });
        opts.append(el('label', { for: `${name}-${v}` }, r, el('span', {}, o)));
      });
      list.append(el('li', { class: 'q-item' }, el('p', { id: name + '-t' }, text), opts));
    });
    const save = el('button', { type: 'button' }, 'Save ' + nm(curWho) + '\'s answers');
    const clear = el('button', { type: 'button', class: 'ghost' }, 'Clear answers');
    const hint = el('span', { class: 'meta' }, 'Answer every question to save.');
    formHost.append(el('h3', {}, q.name), whoRow, el('p', { class: 'lede' }, q.stem), live, list, el('div', { class: 'row', style: 'margin-top:12px' }, save, clear, hint));

    function update() {
      store.set(draftKey(id, curWho), a);
      const n = a.filter((x) => x !== null).length, done = n === q.items.length;
      live.innerHTML = '';
      live.append(el('div', {}, who(curWho), ' '), el('span', { class: 'meta' }, done ? 'All answered. Save to see the result.' : `${n} of ${q.items.length} answered`),
        el('div', { class: 'progress', style: 'flex:1;min-width:120px' }, el('div', { style: `width:${(100 * n) / q.items.length}%` })));
      save.disabled = !done; hint.hidden = done;
    }
    save.addEventListener('click', () => {
      const { total, subs } = scoreOf(q, a);
      const h = store.get(histKey(id), []);
      const rec = { t: Date.now(), who: curWho, name: nm(curWho), items: a.slice(), score: total, band: band(q, total)[1], subs };
      h.push(rec); store.set(histKey(id), h);
      store.set(draftKey(id, curWho), []);
      const answered = curWho;
      curWho = other(curWho);
      drawForm();
      result(q, rec, answered);
      drawOurs();
    });
    clear.addEventListener('click', () => { store.set(draftKey(id, curWho), []); drawForm(); });
    update();
  }

  function subBars(q, subs) {
    return el('div', { class: 'cp-subs' }, ...Object.entries(q.subs).map(([k, [label, max]]) =>
      el('div', { class: 'cp-sub' }, el('span', {}, label), el('div', { class: 'progress' }, el('div', { style: `width:${(100 * subs[k]) / max}%` })), el('b', {}, `${subs[k]}/${max}`))));
  }

  function result(q, r, w) {
    const b = band(q, r.score);
    const subKeys = Object.keys(q.subs).filter((k) => k !== 'rep');
    let focus = null;
    if (subKeys.length) {
      const ranked = subKeys.slice().sort((x, y) => (q.higher === 'worse' ? r.subs[y] - r.subs[x] : r.subs[x] - r.subs[y]));
      focus = ranked[0];
    }
    const otherDone = store.get(histKey(Object.keys(Q).find((k) => Q[k] === q)), []).some((e) => e.who === other(w));
    const card = el('div', { class: 'q-result', tabindex: '-1' },
      el('h3', {}, `${nm(w)}'s ${q.name.toLowerCase()} result`),
      el('div', { class: 'row', style: 'align-items:baseline;gap:12px' }, el('span', { class: 'q-big' }, String(r.score)), el('span', { class: 'meta' }, `out of ${q.max}${q.higher === 'worse' ? ' (lower is better)' : ''}`), el('span', { class: 'q-band ' + b[2] }, b[1])),
      el('p', {}, q.meaning[b[1]]),
      subKeys.length ? subBars(q, r.subs) : '',
      q.subs.rep ? el('p', { class: 'meta' }, `Repair after conflict: ${r.subs.rep} of 9. ${r.subs.rep >= 6 ? 'Good repair is one of the strongest signs of a lasting relationship.' : 'Repair attempts (a joke, a touch, "I\'m sorry", "let\'s start again") are worth practising: they matter more than how often you argue.'}`) : '',
      focus && q.subs[focus][2] ? el('div', { class: 'feedback' }, el('b', {}, `A place to start: ${q.subs[focus][0].toLowerCase()}. `), q.subs[focus][2]) : '',
      el('p', { class: 'meta' }, otherDone ? 'You have both answered. Compare your answers in Our results.' : `Now hand over to ${nm(other(w))}. The form has switched to their name.`),
      el('div', { class: 'row' }, el('a', { class: 'btn ghost', href: '#p-ours', onclick: () => $('[data-panel=p-ours]').click() }, 'Compare in Our results')));
    formHost.prepend(card);
    card.focus();
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // The safety check is answered privately by one partner and is never saved.
  function drawSafety() {
    const ans = SAFETY.map(() => null);
    const out = el('div');
    const list = el('ol', { class: 'q-items' });
    SAFETY.forEach((t, i) => {
      const name = 'safe-' + i;
      const opts = el('div', { class: 'q-opts cp-yn', role: 'radiogroup', 'aria-labelledby': name + '-t' });
      ['No', 'Yes'].forEach((o, v) => {
        const r = el('input', { type: 'radio', name, value: v, id: `${name}-${v}` });
        r.addEventListener('change', () => { ans[i] = v; show(); });
        opts.append(el('label', { for: `${name}-${v}` }, r, el('span', {}, o)));
      });
      list.append(el('li', { class: 'q-item' }, el('p', { id: name + '-t' }, t), opts));
    });
    formHost.append(el('h3', {}, 'Private safety check'),
      el('p', { class: 'lede' }, 'Answer this on your own, when your partner cannot see the screen. Your answers are not saved anywhere, and they disappear when you leave or press Clear.'),
      list, out, el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { type: 'button', class: 'ghost', onclick: drawForm }, 'Clear and hide my answers')));
    function show() {
      out.innerHTML = '';
      const yes = ans.some((v) => v === 1), all = ans.every((v) => v !== null);
      if (yes) {
        out.append(el('div', { class: 'feedback warn', role: 'alert' }, el('b', {}, 'Your safety comes first. '),
          'What you have described can be a sign of abuse or coercive control. When this is happening, joint couples counselling, communication exercises and the games on this page are not recommended, because they can increase risk. Please talk to someone on your own: ' + DV,
          el('a', { href: 'https://findahelpline.com', target: '_blank', rel: 'noopener' }, 'findahelpline.com'),
          '. If you are in danger now, call your local emergency number. A counsellor can see you individually and help you make a safety plan.'));
      } else if (all) {
        out.append(el('div', { class: 'feedback good' }, 'Nothing you answered points to a safety problem right now. If that changes, or you ever feel afraid, come back to this check and reach out to a helpline.'));
      }
    }
  }

  document.querySelectorAll('[data-goto=safety]').forEach((a) => a.addEventListener('click', () => { curQ = 'safety'; drawPick(); drawForm(); $('[data-panel=p-check]').click(); }));
  changed.push(drawForm);

  // ---------- Guided conversations ----------
  // turns: both partners answer each prompt in turn. Otherwise prompts are steps done in order.
  const SETS = [
    { id: 'story', t: 'Our story', who: 'Couple', time: '15 to 20 min', turns: true,
      intro: 'A warm-up that reminds you why you chose each other. Good for a first session or a difficult week.',
      prompts: [
        'How did you first meet, and what was your first impression of each other?',
        'What drew you to your partner? What made you decide to marry or commit?',
        'What do you remember most about your wedding, or your first months together?',
        'What is a hard time you have come through together? How did you get through it?',
        'What has changed most in your relationship since then?',
        'Which marriage that you grew up around is yours most like, and how is yours different?',
        'What is one thing about the two of you that you are proud of?',
      ] },
    { id: 'intake', t: 'First session interview', who: 'Counsellor', time: '45 to 60 min', turns: true,
      intro: 'A structured assessment interview for a counsellor\'s first meeting with a couple. Ask each partner in turn and note both views. See each partner alone for part of the session and ask the safety questions privately.',
      prompts: [
        'What brings you to counselling now? What made you decide to come at this point?',
        'Describe the main problem in your own words. When did it start, and what has happened since?',
        'Walk me through a recent argument step by step: what started it, what each of you said and did, and how it ended.',
        'What have you already tried to fix things? What helped, even a little?',
        'What is still good in your relationship? What do you value about your partner?',
        'Who else is involved or affected: children, parents or in-laws, friends, work?',
        'How has your physical and emotional closeness changed?',
        'From 0 to 10, how committed are you to working on the relationship right now?',
        'If counselling works, what will be different in three months? What would you notice first?',
        'Privately, with each partner alone: do you ever feel afraid of your partner, or controlled or pressured? (Use the private safety check.)',
      ] },
    { id: 'issue', t: 'One issue: speaker and listener', who: 'Couple', time: '20 min', turns: false,
      intro: 'A structured way to talk about one disagreement without it turning into a fight. Only the speaker talks about their view; the listener only sums up. Then you swap.',
      prompts: [
        'Agree on one small, specific issue to talk about today. Not the biggest one. Write it in the notes below.',
        '{PA} is the speaker first. Describe the situation and how you feel, starting with "I". Avoid "you always" and "you never".',
        '{PB} listens, then sums up what they heard, including the feeling. Ask "Did I get that right?" {PA} corrects anything that was missed.',
        '{PA}: say what you need, as a positive request ("Could you …" rather than "Stop …").',
        'Swap. {PB} is the speaker now: describe your side, starting with "I".',
        '{PA} listens and sums up, then asks "Did I get that right?"',
        '{PB}: say what you need, as a positive request.',
        'Together, list two or three possible solutions without judging them yet. Write them in the notes.',
        'Choose one to try for a week, and agree on a day to check how it went.',
      ] },
    { id: 'appreciate', t: 'Appreciation and needs', who: 'Couple', time: '10 to 15 min', turns: true,
      intro: 'Short and positive. Try it once a week: appreciation builds the goodwill that carries couples through hard conversations.',
      prompts: [
        'Name three things your partner did this week that you appreciated, however small.',
        'What is something about your partner\'s character that you admire?',
        'When do you feel most loved by your partner? Be specific.',
        'What is one small thing your partner could do more of that would mean a lot to you?',
        'What is something you want to thank your partner for that you have never said?',
      ] },
    { id: 'repair', t: 'After an argument', who: 'Couple', time: '20 min', turns: true,
      intro: 'Talk about a fight once you have both calmed down, at least a few hours later. The aim is to understand each other, not to decide who was right.',
      prompts: [
        'Without blaming, name the feelings you had during the argument (for example hurt, lonely, scared, unappreciated, defensive, overwhelmed).',
        'Describe how you saw what happened. Remember that both of your views can be true at the same time.',
        'What set you off? Is it connected to something from your past or the family you grew up in?',
        'What is one thing you said or did that made things worse? Own it in a sentence.',
        'What could your partner say or do now that would help you move on?',
        'What will you each do differently the next time a similar argument starts?',
      ] },
    { id: 'roles', t: 'Family, roles and money', who: 'Couple', time: '20 to 30 min', turns: true,
      intro: 'The practical side of marriage, where many arguments start: housework, in-laws, money and who decides.',
      prompts: [
        'How were chores, money and decisions handled in the home you grew up in? What did you take from that?',
        'How do you feel about how housework and childcare are shared now?',
        'What role do your parents and in-laws play in our marriage? Where would you like the boundary to be?',
        'How do you feel about spending, saving, and helping our families with money?',
        'Which decisions should we always make together, and which can each of us make alone?',
        'What is one change that would make things feel fairer to you?',
      ] },
    { id: 'dreams', t: 'Dreams and shared meaning', who: 'Couple', time: '15 min', turns: true,
      intro: 'Couples who share a sense of purpose and rituals cope better with stress. These prompts look forward.',
      prompts: [
        'What did "home" and "family" mean to you growing up? What do they mean to you now?',
        'What are your hopes for the next five years, for yourself and for us?',
        'Which of our rituals matter to you, such as meals, festivals, weekends or how we say goodbye? Which would you like to start?',
        'What values do you want our family to stand for?',
        'What dream of yours have you put on hold, or never told me about?',
      ] },
    { id: 'close', t: 'Affection and closeness', who: 'Couple', time: '15 min', turns: true,
      intro: 'A gentle conversation about closeness. Either of you can pass on any question, and you can stop at any time.',
      prompts: [
        'What kinds of affection do you enjoy most in everyday life?',
        'When do you feel most connected to me?',
        'What gets in the way of closeness for you right now, such as tiredness, children, stress or hurt?',
        'What helps you feel wanted and appreciated?',
        'What is one small way we could make more time for each other each week?',
      ] },
  ];
  const talkHost = $('#talk');
  let tState = null, timer = null;
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
  function drawTalkPicker() {
    stopTimer(); tState = null;
    const prog = store.get('cp-talk', {});
    talkHost.innerHTML = '';
    const grid = el('div', { class: 'grid' });
    SETS.forEach((s) => {
      const p = prog[s.id];
      grid.append(el('button', { type: 'button', class: 'tile', style: '--c:var(--couple);text-align:left;font-weight:400', onclick: () => startTalk(s) },
        el('span', { class: 'tag' }, s.who === 'Counsellor' ? 'For counsellors' : 'For couples'), el('h3', {}, s.t), el('p', {}, s.intro),
        el('p', { class: 'meta', style: 'margin-top:8px' }, `🕒 ${s.time} · ${s.prompts.length} ${s.turns ? 'prompts' : 'steps'}${p && p.done ? ' · ✓ done ' + p.done : p && p.i ? ` · paused at ${p.i + 1}` : ''}`)));
    });
    talkHost.append(grid);
  }
  function startTalk(s) {
    const prog = store.get('cp-talk', {});
    const p = prog[s.id] && !prog[s.id].done ? prog[s.id] : { i: 0 };
    tState = { s, i: p.i || 0, speaker: 'a', spoke: [] };
    drawTalk();
  }
  function drawTalk() {
    stopTimer();
    const { s } = tState;
    const notes = store.get('cp-talk-notes', {});
    const prompt = fill(s.prompts[tState.i], 'a');
    const sp = tState.speaker;
    const mins = store.get('cp-talk-min', 2);
    let left = mins * 60;
    const clock = el('span', { class: 'cp-clock', 'aria-live': 'off' }, fmt(left));
    const tbtn = el('button', { type: 'button', class: 'ghost' }, '▶ Start timer');
    const tnote = el('p', { class: 'meta', 'aria-live': 'polite' });
    tbtn.addEventListener('click', () => {
      if (timer) { stopTimer(); tbtn.textContent = '▶ Resume'; return; }
      tbtn.textContent = '❚❚ Pause';
      timer = setInterval(() => {
        left -= 1; clock.textContent = fmt(Math.max(0, left));
        if (left <= 0) { stopTimer(); tbtn.textContent = '↺ Restart'; left = mins * 60; tnote.textContent = 'Time. Listener: sum up what you heard, then ask "Did I get that right?"'; }
      }, 1000);
    });
    const minSel = el('select', { 'aria-label': 'Turn length' }, ...[1, 2, 3, 5].map((m) => { const o = el('option', { value: m }, `${m} min turns`); if (m === mins) o.selected = true; return o; }));
    minSel.addEventListener('change', () => { store.set('cp-talk-min', +minSel.value); drawTalk(); });
    const ta = el('textarea', { rows: '3', placeholder: 'Notes for this conversation (saved in this browser)', 'aria-label': 'Notes' });
    ta.value = notes[s.id] || '';
    ta.addEventListener('input', () => { const n = store.get('cp-talk-notes', {}); n[s.id] = ta.value; store.set('cp-talk-notes', n); });

    const last = tState.i === s.prompts.length - 1;
    const bothSpoke = tState.spoke.includes(other(sp)) || !s.turns;
    const next = el('button', { type: 'button' });
    if (s.turns && !bothSpoke) {
      next.textContent = `${nm(sp)} has finished: ${nm(other(sp))}'s turn`;
      next.addEventListener('click', () => { tState.spoke.push(sp); tState.speaker = other(sp); drawTalk(); });
    } else {
      next.textContent = last ? 'Finish conversation' : 'Next prompt →';
      next.addEventListener('click', () => {
        const prog = store.get('cp-talk', {});
        if (last) { prog[s.id] = { done: new Date().toLocaleDateString(), i: 0 }; store.set('cp-talk', prog); return finishTalk(); }
        tState.i += 1; tState.spoke = [];
        // Alternate who goes first, so neither partner always leads.
        tState.speaker = tState.i % 2 ? 'b' : 'a';
        prog[s.id] = { i: tState.i }; store.set('cp-talk', prog);
        drawTalk();
      });
    }
    const back = el('button', { type: 'button', class: 'ghost', onclick: () => { if (tState.i > 0) { tState.i -= 1; tState.spoke = []; tState.speaker = tState.i % 2 ? 'b' : 'a'; drawTalk(); } } }, '← Back');
    if (tState.i === 0) back.disabled = true;

    talkHost.innerHTML = '';
    talkHost.append(
      el('div', { class: 'row' }, el('strong', {}, s.t), el('span', { class: 'chip' }, s.who === 'Counsellor' ? 'For counsellors' : 'For couples'), el('span', { class: 'spacer' }), el('button', { type: 'button', class: 'ghost', onclick: drawTalkPicker }, 'All conversations')),
      el('p', { class: 'meta' }, s.intro),
      el('div', { class: 'row meta', style: 'margin:8px 0' }, el('span', {}, `${s.turns ? 'Prompt' : 'Step'} ${tState.i + 1} of ${s.prompts.length}`), el('div', { class: 'progress', style: 'flex:1;min-width:80px' }, el('div', { style: `width:${(100 * (tState.i + 1)) / s.prompts.length}%;background:var(--couple)` }))),
      el('div', { class: 'cp-prompt' },
        s.turns ? el('p', { class: 'cp-turn' }, ...(s.who === 'Counsellor' ? ['Ask ', who(sp), tState.spoke.length ? ' now.' : `, then ${nm(other(sp))}.`] : [who(sp), ' speaks. ', nm(other(sp)), ' listens.'])) : '',
        el('p', { class: 'cp-q' }, prompt)),
      s.turns && s.who !== 'Counsellor' ? el('p', { class: 'meta' }, el('b', {}, 'Listener: '), 'don\'t defend, fix or correct yet. When the speaker has finished, sum up what you heard, including the feeling, and ask "Did I get that right?" Then swap.') : '',
      el('div', { class: 'row cp-timer' }, clock, tbtn, minSel), tnote,
      el('div', { class: 'row', style: 'margin-top:8px' }, back, next),
      el('label', { class: 'cp-notes' }, el('span', { class: 'meta' }, 'Notes'), ta));
  }
  function finishTalk() {
    const { s } = tState;
    talkHost.innerHTML = '';
    talkHost.append(el('div', { class: 'feedback good' }, el('b', {}, `You finished "${s.t}". `), 'Thank each other for taking part, even if parts were hard. Talking like this takes effort, and it gets easier with practice.'),
      el('div', { class: 'row' }, el('button', { type: 'button', onclick: drawTalkPicker }, 'Choose another conversation'), el('a', { class: 'btn ghost', href: '#p-relay', onclick: () => $('[data-panel=p-relay]').click() }, 'Play Warmth relay')));
    drawOurs();
  }
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  changed.push(() => { if (tState) drawTalk(); else drawTalkPicker(); });

  // ---------- Game: Know me better ----------
  const KNOW = [
    ['After a hard day, what helps me most?', ['Some time alone first', 'A hug and a chat', 'Doing something fun together', 'Help with practical jobs']],
    ['Which of these makes me feel most loved?', ['Kind words and praise', 'Time together without phones', 'Help with a task', 'A small surprise']],
    ['What do I worry about most these days?', ['Money', 'Work or studies', 'Family or children', 'Health']],
    ['My ideal weekend morning is…', ['Sleeping in', 'An early walk or exercise', 'A long breakfast together', 'Getting jobs done']],
    ['When we argue, what do I want most?', ['To be heard first', 'To sort it out quickly', 'A break to calm down', 'A sign that you still care']],
    ['How would I most like to spend our anniversary?', ['A quiet dinner at home', 'A trip away', 'A party with family and friends', 'Something we have never tried']],
    ['What do I find hardest about family visits?', ['The cooking and hosting', 'Feeling judged', 'Losing time alone', 'Nothing, I enjoy them']],
    ['What would I do with unexpected money?', ['Save it', 'Spend it on a trip', 'Buy something for the home', 'Give gifts to family']],
    ['Which compliment would mean most to me?', ['You are a great partner or parent', 'You are good at what you do', 'You look great', 'You are kind']],
    ['When I am ill, I want…', ['To be left to rest', 'Lots of care and attention', 'Practical help only', 'To carry on as normal']],
    ['What is my biggest hope right now?', ['Progress at work', 'Travel', 'A new or better home', 'More time with family']],
    ['Which chore do I dislike most?', ['Washing up', 'Laundry', 'Cleaning the bathroom', 'Grocery shopping']],
    ['How do I prefer to make up after a fight?', ['Talk it all through', 'A hug, no words needed', 'Some time, then carry on as normal', 'A clear apology']],
    ['What do I most need more of from you right now?', ['Listening', 'Help at home', 'Affection', 'Fun together']],
    ['For a night in, I would choose…', ['A film or series', 'Cooking together', 'Music or games', 'An early night']],
    ['What is hardest about our life right now, for me?', ['Too little time together', 'Money pressure', 'Family expectations', 'Work stress']],
    ['When I want to feel close, I usually…', ['Say so', 'Sit close or reach for your hand', 'Do something nice for you', 'Wait for you to notice']],
    ['What first attracted me to you?', ['Your looks', 'Your sense of humour', 'Your kindness', 'Your confidence']],
    ['With a free afternoon to myself, I would…', ['Sleep', 'Read or watch something', 'See friends', 'Work on a hobby']],
    ['What makes me feel most respected?', ['Being asked for my opinion', 'Being thanked', 'Being backed up in front of family', 'Promises being kept']],
    ['When I am stressed, what do I tend to do?', ['Go quiet', 'Get irritable', 'Keep busy', 'Talk about it a lot']],
    ['Which would I rather do together?', ['Go for a walk', 'Cook a meal', 'Visit somewhere new', 'Watch something at home']],
  ];
  const knowHost = $('#know');
  let K = null;
  function knowStart() {
    knowHost.innerHTML = '';
    const sel = el('select', { 'aria-label': 'Number of rounds' }, ...[6, 10, 14].map((n) => el('option', { value: n }, `${n} rounds (${n / 2} each)`)));
    sel.value = '10';
    const first = el('select', { 'aria-label': 'Who answers first' }, ...['a', 'b'].map((w) => el('option', { value: w }, `${nm(w)} answers first`)));
    const best = store.get('cp-know', []);
    knowHost.append(el('ol', { class: 'cp-how' },
      el('li', {}, 'The answering partner reads the question and secretly picks their true answer.'),
      el('li', {}, 'They pass the device. The guessing partner picks what they think the answer was.'),
      el('li', {}, 'Reveal, then talk about the follow-up question. Roles swap every round.')),
    el('div', { class: 'row' }, sel, first, el('button', { type: 'button', onclick: () => {
      const n = +sel.value;
      K = { qs: shuffle(KNOW.map((_, i) => i)).slice(0, n), i: 0, first: first.value, score: { a: 0, b: 0 }, pick: null, step: 'ready' };
      knowStep();
    } }, 'Start')),
    best.length ? el('p', { class: 'meta' }, `Last game: ${best[best.length - 1].a + best[best.length - 1].b} of ${best[best.length - 1].n} guessed right. Games played: ${best.length}.`) : '');
  }
  function knowStep() {
    const ans = K.i % 2 ? other(K.first) : K.first, gue = other(ans);
    const [q, opts] = KNOW[K.qs[K.i]];
    knowHost.innerHTML = '';
    const head = el('div', { class: 'row meta' }, el('span', {}, `Round ${K.i + 1} of ${K.qs.length}`), el('span', { class: 'spacer' }),
      el('span', {}, `${nm('a')} ${K.score.a} · ${nm('b')} ${K.score.b} correct guesses`));
    knowHost.append(head);
    if (K.step === 'ready') {
      knowHost.append(el('div', { class: 'cp-pass' }, el('p', {}, 'Hand the device to ', who(ans), '. ', nm(gue), ', please look away.'),
        el('button', { type: 'button', onclick: () => { K.step = 'answer'; knowStep(); } }, `I'm ${nm(ans)}: show my question`)));
    } else if (K.step === 'answer') {
      knowHost.append(el('p', { class: 'cp-q' }, fillQ(q, ans)), el('p', { class: 'meta' }, `${nm(ans)}, choose your true answer. It will be hidden straight away.`),
        el('div', { class: 'options' }, ...opts.map((o, k) => el('button', { type: 'button', onclick: () => { K.pick = k; K.step = 'pass'; knowStep(); } }, o))));
    } else if (K.step === 'pass') {
      knowHost.append(el('div', { class: 'cp-pass' }, el('p', {}, 'Answer locked in. Hand the device to ', who(gue), '.'),
        el('button', { type: 'button', onclick: () => { K.step = 'guess'; knowStep(); } }, `I'm ${nm(gue)}: let me guess`)));
    } else if (K.step === 'guess') {
      knowHost.append(el('p', { class: 'cp-q' }, `${nm(gue)}, what did ${nm(ans)} choose?`), el('p', { class: 'meta' }, fillQ(q, ans)),
        el('div', { class: 'options' }, ...opts.map((o, k) => el('button', { type: 'button', onclick: () => {
          const right = k === K.pick;
          if (right) K.score[gue] += 1;
          K.step = 'reveal'; K.guess = k; knowStep();
        } }, o))));
    } else if (K.step === 'reveal') {
      const right = K.guess === K.pick;
      const opts2 = el('div', { class: 'options' }, ...opts.map((o, k) => el('button', { type: 'button', disabled: '', class: k === K.pick ? 'right' : k === K.guess ? 'wrong' : '' }, o + (k === K.pick ? `  ✓ ${nm(ans)}'s answer` : k === K.guess ? `  · ${nm(gue)}'s guess` : ''))));
      const last = K.i === K.qs.length - 1;
      knowHost.append(el('p', { class: 'cp-q' }, fillQ(q, ans)), opts2,
        el('div', { class: 'feedback' + (right ? ' good' : '') }, el('b', {}, right ? `${nm(gue)} knows ${nm(ans)} well here. ` : 'Something new to learn. '),
          right ? `${nm(ans)}, tell ${nm(gue)} about a time this was true.` : `${nm(gue)}, what made you think "${opts[K.guess]}"? ${nm(ans)}, tell the story behind your answer. Is this something that has changed over time?`),
        el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => {
          if (last) return knowEnd();
          K.i += 1; K.step = 'ready'; K.pick = null; knowStep();
        } }, last ? 'See the result' : 'Next round →')));
    }
  }
  // Questions are written in the first person ("me", "I"); show whose answer it is.
  const fillQ = (q, w) => `${q}  (about ${nm(w)})`;
  function knowEnd() {
    const n = K.qs.length, tot = K.score.a + K.score.b;
    const h = store.get('cp-know', []);
    h.push({ t: Date.now(), n, a: K.score.a, b: K.score.b, na: nm('a'), nb: nm('b') }); store.set('cp-know', h);
    const pct = Math.round((100 * tot) / n);
    knowHost.innerHTML = '';
    knowHost.append(el('div', { class: 'q-result' }, el('h3', {}, 'How well do you know each other?'),
      el('div', { class: 'row', style: 'align-items:baseline;gap:12px' }, el('span', { class: 'q-big' }, `${tot}/${n}`), el('span', { class: 'meta' }, `${pct}% guessed right together`)),
      el('p', {}, `${nm('a')} guessed ${K.score.a} of ${n / 2} right, and ${nm('b')} guessed ${K.score.b} of ${n / 2}.`),
      el('p', {}, pct >= 70 ? 'You know each other\'s inner world well. Keep updating it: people change, especially through big life events such as children, moves or new jobs.' : 'Every wrong guess was a chance to learn something new about each other. Couples who keep asking curious questions stay closer. Try again in a few weeks.'),
      el('p', { class: 'meta' }, 'This is a conversation game, not a test of love. It is not scored against anyone else.')),
    el('div', { class: 'row' }, el('button', { type: 'button', onclick: knowStart }, 'Play again')));
    drawOurs();
  }
  changed.push(() => { if (!K || K.step === 'ready') { if (K) knowStep(); else knowStart(); } });

  // ---------- Game: Warmth relay ----------
  // Beats alternate partners: {A} is the partner whose turn it is and {O} is the other partner.
  // Choice: [text, warmth change, skill or pattern tag, feedback].
  const TAGS = {
    soft: ['Gentle start-up', 1], own: ['Owning your part', 1], validate: ['Validating feelings', 1], accept: ['Accepting influence', 1], repair: ['Repair attempt', 1], apprec: ['Appreciation', 1], brk: ['Taking a calming break', 1],
    crit: ['Criticism', 0], cont: ['Contempt', 0], def: ['Defensiveness', 0], stone: ['Shutting down', 0],
  };
  const RELAY = [
    { id: 'dishes', t: 'The pile in the sink', first: 'a',
      intro: '{PA} comes home tired from work. The sink is full again, even though {PB} said they would do the washing-up.',
      beats: [
        { ctx: '{A}, how do you raise it?', c: [
          ['"You never do what you say. I\'m sick of cleaning up after you."', -15, 'crit', 'A harsh start-up. "Never" and blame put your partner on the defensive before they have heard what you need.'],
          ['"I\'m really tired, and I felt let down when I saw the dishes. Could we sort them out together before dinner?"', 15, 'soft', 'A gentle start-up: your feeling, the situation and a clear request. Conversations tend to end the way they start.'],
          ['(Sigh loudly, roll your eyes and start washing up yourself.)', -15, 'cont', 'Eye-rolling and loud sighs signal contempt. Of all the patterns, contempt does the most damage over time.'],
        ] },
        { ctx: '{A}, {O} has raised the dishes. How do you respond?', c: [
          ['"You\'re right. I said I\'d do them and I didn\'t. Sorry, I\'ll do them now."', 15, 'own', 'Taking responsibility, even for part of a problem, is the antidote to defensiveness.'],
          ['"I had a terrible day too! Why is it always about what I didn\'t do?"', -10, 'def', 'Answering a complaint with a complaint is defensiveness. It is understandable, but it says "the problem is you, not me".'],
          ['(Pick up your phone and say nothing.)', -15, 'stone', 'Going silent is shutting down. If you feel overwhelmed, say so and ask for a short break instead.'],
        ] },
        { ctx: '{O} has answered. {A}, what now?', c: [
          ['"Thanks. I know your day was hard too. Shall I dry while you wash?"', 15, 'accept', 'Accepting the response and offering teamwork turns a complaint into a shared job.'],
          ['"Well, it\'s about time."', -10, 'cont', 'A sarcastic jab undoes the repair your partner has just offered.'],
          ['"Fine. Whatever."', -5, 'stone', 'Closing the conversation down leaves the feeling unresolved.'],
        ] },
        { ctx: 'Later that evening. {A}, how do you close it?', c: [
          ['"Can we make a simple rota so this doesn\'t keep happening?"', 15, 'repair', 'Turning a repeated fight into a plan solves the underlying problem, not just tonight\'s.'],
          ['(Say nothing more about it, and hope it doesn\'t come up again.)', -5, 'stone', 'Avoiding it keeps the peace tonight, but the same fight will be back.'],
          ['"Thank you for telling me calmly. I do notice everything you do at home."', 15, 'apprec', 'Appreciation builds a store of goodwill that helps with the next hard conversation.'],
        ] },
      ] },
    { id: 'inlaws', t: 'The long weekend', first: 'a',
      intro: '{PB}\'s parents want to stay for the whole long weekend. {PA} was hoping for some time just as a couple.',
      beats: [
        { ctx: '{A}, how do you bring it up?', c: [
          ['"Your parents always take over. You never stand up to them."', -15, 'crit', 'Criticism with "always" and "never". Your partner will hear an attack on their family and on them.'],
          ['"I love that your parents want to see us. I was also hoping for some time with just you. Can we find a way to have both?"', 15, 'soft', 'You named what you value and what you need. That makes it easy to say yes.'],
          ['"Do whatever you want. You will anyway."', -10, 'cont', 'Resentful sarcasm hides the real need: time together.'],
        ] },
        { ctx: '{A}, how do you respond to {O}?', c: [
          ['"I hadn\'t thought about how it feels for you. Tell me more."', 15, 'validate', 'Curiosity first. Understanding your partner\'s feeling doesn\'t mean you have to agree yet.'],
          ['"They\'re my parents. What am I supposed to do, say no?"', -10, 'def', 'Defensive and all-or-nothing. There are usually more than two options.'],
          ['"You\'ve never liked my family."', -15, 'crit', 'A counter-attack about character. Now the argument is about something much bigger.'],
        ] },
        { ctx: '{A}, what do you say next?', c: [
          ['"It\'s not that I don\'t like them. I just miss us. Could they come Saturday to Monday, and we keep Friday for ourselves?"', 15, 'accept', 'A concrete compromise that respects both of your needs.'],
          ['"Forget it. It doesn\'t matter."', -10, 'stone', 'Giving in to avoid conflict often turns into resentment later.'],
          ['"I\'m getting worked up. Can we take twenty minutes and come back to this?"', 10, 'brk', 'Asking for a break, and saying when you will come back, is healthy self-soothing. A racing heart makes listening very hard.'],
        ] },
        { ctx: '{A}, how do you finish?', c: [
          ['"That works. I\'ll call them tonight, and I\'ll plan something for Friday, just us."', 15, 'accept', 'Accepting influence from your partner is one of the strongest signs of a stable marriage.'],
          ['"I\'ll ask them, but if they say no it\'s not my fault."', -5, 'def', 'Half-hearted, and blaming in advance. Own the plan with your partner.'],
          ['"Thank you for telling me instead of going quiet about it."', 10, 'apprec', 'Thanking your partner for raising something makes it safer to raise things in future.'],
        ] },
      ] },
    { id: 'money', t: 'The surprise purchase', first: 'a',
      intro: '{PA} notices a large charge on the card. {PB} bought a new phone without talking about it first.',
      beats: [
        { ctx: '{A}, what do you say?', c: [
          ['"I saw the phone charge and felt worried, because we agreed to save this month. Can we talk about it?"', 15, 'soft', 'You described what happened and how you feel, without attacking. That invites a real answer.'],
          ['"How could you be so irresponsible? This is why we never have money."', -15, 'crit', 'A character attack ("irresponsible") plus "never". Expect a defence, not a discussion.'],
          ['(Say nothing now, but bring it up in the next argument.)', -10, 'stone', 'Saving up grievances and throwing them all in later makes fights much bigger.'],
        ] },
        { ctx: '{A}, how do you respond to {O}?', c: [
          ['"You\'re right, I should have checked with you first. My old phone broke and I panicked a bit."', 15, 'own', 'Owning your part and explaining, without excuses, calms things quickly.'],
          ['"You spent more than that on clothes last month!"', -10, 'def', 'Tit-for-tat. Now neither of you is listening.'],
          ['(Laugh.) "Relax, it\'s only money."', -15, 'cont', 'Mocking your partner\'s worry dismisses a real fear.'],
        ] },
        { ctx: '{A}, what next?', c: [
          ['"I\'m glad you told me why. What would help is agreeing an amount, so we check with each other above it."', 15, 'repair', 'You accepted the explanation and moved to a fair, specific solution.'],
          ['"I can never trust you with money."', -15, 'crit', 'A sweeping judgement that will be remembered long after the phone.'],
          ['"I need a few minutes to calm down. Can we pick this up after dinner?"', 10, 'brk', 'A calming break, with a time to come back, stops a fight from escalating.'],
        ] },
        { ctx: '{A}, how do you finish?', c: [
          ['"Agreed. Let\'s choose that amount together. And I\'m sorry I worried you."', 15, 'accept', 'Agreeing and apologising for the impact, not only the action, is a strong repair.'],
          ['"Fine, I\'ll ask permission for everything then."', -10, 'cont', 'Turning a fair request into a jab keeps the fight alive.'],
          ['"Can we look at our budget together this weekend, so we both feel in control?"', 15, 'repair', 'Making it a shared project puts you on the same side.'],
        ] },
      ] },
    { id: 'phone', t: 'Phones at dinner', first: 'a',
      intro: '{PB} has been scrolling on their phone at dinner every night this week. {PA} feels ignored.',
      beats: [
        { ctx: '{A}, how do you raise it?', c: [
          ['"I miss talking with you at dinner. Could we keep phones away while we eat?"', 15, 'soft', 'You led with missing your partner, which is a bid for connection, not an accusation.'],
          ['"You care more about that phone than about me."', -15, 'crit', 'A painful feeling expressed as an accusation. Your partner will defend rather than connect.'],
          ['(Start scrolling on your own phone too.)', -10, 'stone', 'Turning away in return makes the distance grow.'],
        ] },
        { ctx: '{A}, how do you respond to {O}?', c: [
          ['"You\'re right, I\'ve been distracted. Work has been stressful, but that\'s not fair on you."', 15, 'own', 'Owning it and sharing what is behind it opens the door to support.'],
          ['"I\'m only checking one thing. You\'re overreacting."', -10, 'def', 'Dismissing your partner\'s feeling as an overreaction is defensive and invalidating.'],
          ['"Oh, here we go again."', -15, 'cont', 'Weary sarcasm is a form of contempt.'],
        ] },
        { ctx: '{A}, what do you say next?', c: [
          ['"Thanks for telling me. Do you want to talk about what\'s been happening at work?"', 15, 'validate', 'Turning towards your partner\'s stress answers their bid for support.'],
          ['"Work is always your excuse."', -10, 'crit', 'Labelling the reason as an excuse shuts down the explanation.'],
          ['(Leave the table.)', -10, 'stone', 'Walking out without saying when you will come back feels like abandonment to the other person.'],
        ] },
        { ctx: '{A}, how do you finish?', c: [
          ['"Let\'s make dinner phone-free. I\'ll leave mine in the other room."', 15, 'repair', 'A small, specific ritual that protects your time together.'],
          ['"Fine, but you have to do it too."', 5, 'accept', 'A fair point, said a little grudgingly. Agreeing on the same rule for both of you does help.'],
          ['"I\'ll try, but I can\'t promise anything."', -5, 'def', 'Vague promises are hard to keep. A small, specific step works better.'],
        ] },
      ] },
  ];
  const relayHost = $('#relay');
  let R = null;
  function relayPicker() {
    R = null;
    const best = store.get('cp-relay', {});
    relayHost.innerHTML = '';
    const grid = el('div', { class: 'grid' });
    RELAY.forEach((s) => grid.append(el('button', { type: 'button', class: 'tile', style: '--c:var(--couple);text-align:left;font-weight:400', onclick: () => relayStart(s) },
      el('span', { class: 'tag' }, '4 turns'), el('h3', {}, s.t), el('p', {}, fill(s.intro, 'a')),
      el('p', { class: 'meta', style: 'margin-top:8px' }, best[s.id] ? `Best warmth: ${best[s.id].best}% · played ${best[s.id].plays}×` : 'Not played yet'))));
    relayHost.append(grid);
  }
  function relayStart(s) {
    R = { s, i: 0, warmth: 50, log: [], chosen: null, order: s.beats.map((b) => shuffle(b.c.map((_, k) => k))) };
    relayDraw();
  }
  function relayDraw() {
    const { s } = R;
    const turn = R.i % 2 ? other(s.first) : s.first;
    const beat = s.beats[R.i];
    relayHost.innerHTML = '';
    const meter = el('div', { class: 'cp-warm' }, el('span', {}, '🔥 Warmth'), el('div', { class: 'progress' }, el('div', { style: `width:${R.warmth}%` })), el('b', {}, `${R.warmth}%`));
    relayHost.append(
      el('div', { class: 'row' }, el('strong', {}, s.t), el('span', { class: 'spacer' }), el('button', { type: 'button', class: 'ghost', onclick: relayPicker }, 'All scenes')),
      meter, el('p', { class: 'meta' }, fill(s.intro, 'a')),
      el('div', { class: 'convo' }, ...R.log.map((l) => el('div', { class: 'bubble ' + (l.w === 'a' ? 'them' : 'you') }, el('b', {}, nm(l.w) + ': '), l.text.replace(/^"|"$/g, '')))),
      el('p', { class: 'cp-turn' }, who(turn), `'s turn · ${R.i + 1} of ${s.beats.length}`),
      el('p', { class: 'cp-q' }, fill(beat.ctx, turn)));
    const fb = el('div', { 'aria-live': 'polite' });
    const opts = el('div', { class: 'options' });
    R.order[R.i].forEach((k) => {
      const [text, d, tag, why] = beat.c[k];
      const b = el('button', { type: 'button' }, text);
      b.addEventListener('click', () => {
        [...opts.children].forEach((x) => { x.disabled = true; });
        b.classList.add(d > 0 ? 'right' : 'wrong');
        R.warmth = Math.max(0, Math.min(100, R.warmth + d));
        R.log.push({ w: turn, text, tag, d });
        meter.querySelector('.progress > div').style.width = R.warmth + '%';
        meter.querySelector('b').textContent = R.warmth + '%';
        const last = R.i === s.beats.length - 1;
        fb.append(el('div', { class: 'feedback ' + (d > 0 ? 'good' : 'warn') }, el('b', {}, `${TAGS[tag][0]} (${d > 0 ? '+' : ''}${d}). `), why),
          el('button', { type: 'button', onclick: () => { if (last) relayEnd(); else { R.i += 1; relayDraw(); } } }, last ? 'See how you did' : `Pass to ${nm(other(turn))} →`));
      });
      opts.append(b);
    });
    relayHost.append(opts, fb);
  }
  function relayEnd() {
    const { s, warmth, log } = R;
    const best = store.get('cp-relay', {});
    const prev = best[s.id] || { best: 0, plays: 0 };
    best[s.id] = { best: Math.max(prev.best, warmth), plays: prev.plays + 1, last: warmth, t: Date.now() };
    store.set('cp-relay', best);
    const good = log.filter((l) => TAGS[l.tag][1]), bad = log.filter((l) => !TAGS[l.tag][1]);
    const verdict = warmth >= 80 ? ['Warm and connected', 'You turned a common flashpoint into teamwork. This is what repair looks like.'] : warmth >= 55 ? ['Getting there', 'Some moves helped and some hurt. Play again and try a gentler option where the meter dropped.'] : ['Chilly', 'The argument cooled things between you. That happens to every couple. Replay the scene and look for the gentle start-up and the repair options.'];
    relayHost.innerHTML = '';
    relayHost.append(el('div', { class: 'q-result' }, el('h3', {}, `${s.t}: ${verdict[0]}`),
      el('div', { class: 'cp-warm' }, el('span', {}, '🔥 Warmth'), el('div', { class: 'progress' }, el('div', { style: `width:${warmth}%` })), el('b', {}, `${warmth}%`)),
      el('p', {}, verdict[1]),
      good.length ? el('p', {}, el('b', {}, 'Skills you used: '), [...new Set(good.map((l) => TAGS[l.tag][0]))].join(', ') + '.') : '',
      bad.length ? el('p', {}, el('b', {}, 'Patterns to watch: '), [...new Set(bad.map((l) => TAGS[l.tag][0]))].join(', ') + '.') : '',
      el('p', { class: 'meta' }, 'Talk about it: which of these moves do you each tend to make in real arguments? Which would you like to make more often?')),
    el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => relayStart(s) }, 'Play this scene again'), el('button', { type: 'button', class: 'ghost', onclick: relayPicker }, 'Choose another scene')));
    drawOurs();
  }
  changed.push(() => { if (R) relayDraw(); else relayPicker(); });

  // ---------- Our results: side-by-side comparison ----------
  const oursHost = $('#ours');
  function drawOurs() {
    oursHost.innerHTML = '';
    oursHost.append(el('h2', {}, 'Our results'), el('p', { class: 'lede' }, 'Your latest check-ins side by side, and where your answers differ most. Differences are not a problem in themselves: they show what is worth talking about. Saved only in this browser.'));
    let any = false;
    Object.entries(Q).forEach(([id, q]) => {
      const h = store.get(histKey(id), []);
      const last = { a: [...h].reverse().find((e) => e.who === 'a'), b: [...h].reverse().find((e) => e.who === 'b') };
      const sec = el('div', { class: 'q-hist' }, el('h3', {}, q.name));
      if (!last.a && !last.b) {
        sec.append(el('p', { class: 'meta' }, 'Not answered yet. ', el('a', { href: '#p-check', onclick: () => { curQ = id; store.set('cp-pick', id); drawPick(); drawForm(); $('[data-panel=p-check]').click(); } }, `Fill in ${q.name.toLowerCase()}`), '.'));
        oursHost.append(sec); return;
      }
      any = true;
      const rows = [['Total', q.max, (r) => r.score]].concat(Object.entries(q.subs).map(([k, [label, max]]) => [label, max, (r) => r.subs[k]]));
      const tbl = el('div', { class: 'cp-compare' }, el('span', {}), el('b', { class: 'cp-a-t' }, nm('a')), el('b', { class: 'cp-b-t' }, nm('b')));
      rows.forEach(([label, max, f]) => {
        tbl.append(el('span', {}, label), ...['a', 'b'].map((w) => last[w]
          ? el('div', { class: 'cp-bar cp-' + w }, el('div', { class: 'progress' }, el('div', { style: `width:${(100 * f(last[w])) / max}%` })), el('small', {}, `${f(last[w])}/${max}`))
          : el('span', { class: 'meta' }, 'Not answered')));
      });
      sec.append(tbl, el('p', { class: 'meta' }, ['a', 'b'].filter((w) => last[w]).map((w) => `${nm(w)}: ${last[w].band} (${new Date(last[w].t).toLocaleDateString()})`).join(' · ') + (q.higher === 'worse' ? ' · Lower is better here.' : '')));
      if (last.a && last.b) {
        const gaps = q.items.map(([t], i) => [t, last.a.items[i], last.b.items[i]]).filter(([, x, y]) => Math.abs(x - y) >= 2);
        sec.append(gaps.length
          ? el('div', { class: 'feedback' }, el('b', {}, 'Talk about these. '), 'You answered these quite differently:',
            el('ul', {}, ...gaps.map(([t, x, y]) => el('li', {}, t, el('span', { class: 'meta' }, ` ${nm('a')}: ${q.scale[x].toLowerCase()}; ${nm('b')}: ${q.scale[y].toLowerCase()}.`)))),
            'Take turns: each says what they had in mind when they answered, and the other sums it up before replying.')
          : el('p', { class: 'meta' }, 'Your answers are close on every item. You see this part of the relationship in a similar way.'));
      }
      oursHost.append(sec);
    });
    const know = store.get('cp-know', []), relay = store.get('cp-relay', {}), talk = store.get('cp-talk', {});
    const games = [];
    if (know.length) games.push(`Know me better: ${know.length} game${know.length > 1 ? 's' : ''}, latest ${know[know.length - 1].a + know[know.length - 1].b} of ${know[know.length - 1].n} guessed right`);
    Object.entries(relay).forEach(([k, v]) => { const s = RELAY.find((x) => x.id === k); if (s) games.push(`Warmth relay, ${s.t}: best ${v.best}%, played ${v.plays}×`); });
    Object.entries(talk).forEach(([k, v]) => { const s = SETS.find((x) => x.id === k); if (s && v.done) games.push(`Conversation finished: ${s.t} (${v.done})`); });
    if (games.length) { any = true; oursHost.append(el('div', { class: 'q-hist' }, el('h3', {}, 'Conversations and games'), el('ul', {}, ...games.map((g) => el('li', {}, g))))); }
    if (any) {
      const b = el('button', { type: 'button', class: 'ghost', onclick: () => {
        if (b.dataset.arm !== '1') { b.dataset.arm = '1'; b.textContent = 'Click again to delete all couples data'; return; }
        Object.keys(localStorage).filter((k) => k.startsWith('cp-') && k !== 'cp-names').forEach((k) => localStorage.removeItem(k));
        drawForm(); drawTalkPicker(); knowStart(); relayPicker(); drawOurs();
      } }, 'Delete our saved answers and games');
      oursHost.append(el('div', { class: 'row', style: 'margin-top:12px' }, b));
    }
  }
  changed.push(drawOurs);

  drawPick(); drawForm(); drawTalkPicker(); knowStart(); relayPicker(); drawOurs();
  setupTabs();
})();
