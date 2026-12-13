// Needs and symptoms → activity recommendations, with rationale.
// Shared by prescribe.html (finder and clinician plans) and index.html (helps-with tags).

// role: learn = psychoeducation, moment = use in a hard moment, practise = regular practice, weeks = structured work over weeks, check = demonstration or self-check
const ACTS = {
  breath: { t: 'Breathing pacer', href: 'mindfulness.html#p-breath', a: 'Mindfulness & ACT', time: '1 to 10 min', role: 'moment', br: ['bs'], sys: ['vagal', 'sam'] },
  ground: { t: '5-4-3-2-1 grounding', href: 'mindfulness.html#p-ground', a: 'Mindfulness & ACT', time: '2 min', role: 'moment', br: ['pfc', 'amy'], sys: ['sam', 'vagal'] },
  stream: { t: 'Leaves on a stream', href: 'mindfulness.html#p-stream', a: 'Mindfulness & ACT', time: '2 to 5 min', role: 'practise', br: ['pfc', 'acc'], sys: ['hpa'] },
  defuse: { t: 'Unhooking from a thought', href: 'mindfulness.html#p-defuse', a: 'Mindfulness & ACT', time: '2 min', role: 'practise', br: ['pfc', 'acc'], sys: ['hpa'] },
  values: { t: 'Values compass', href: 'mindfulness.html#p-values', a: 'Mindfulness & ACT', time: '5 min, then weekly', role: 'weeks', br: ['bg', 'pfc'], sys: ['reward'] },
  stop: { t: 'STOP walkthrough', href: 'dbt.html#p-stop', a: 'DBT', time: '2 min', role: 'moment', br: ['pfc', 'amy'], sys: ['sam'] },
  tipp: { t: 'TIPP and paced breathing', href: 'dbt.html#p-tipp', a: 'DBT', time: '2 to 3 min', role: 'moment', br: ['bs', 'amy'], sys: ['vagal', 'sam'] },
  switch: { t: 'Skill Switchboard', href: 'dbt.html#p-game', a: 'DBT', time: '10 min', role: 'learn', br: ['pfc', 'amy'], sys: ['sam', 'hpa'] },
  detective: { t: 'Distortion Detective', href: 'cbt.html#p-game', a: 'CBT', time: '10 to 15 min', role: 'learn', br: ['pfc', 'amy'], sys: ['hpa'] },
  record: { t: 'Thought record', href: 'cbt.html#p-record', a: 'CBT', time: '10 min', role: 'practise', br: ['pfc', 'amy'], sys: ['hpa'] },
  iptgame: { t: 'Conversation Crossroads', href: 'ipt.html#p-game', a: 'IPT', time: '5 min per story', role: 'learn', br: ['pfc', 'amy'], sys: ['oxy', 'hpa'] },
  relmap: { t: 'My relationship map', href: 'ipt.html#p-inv', a: 'IPT', time: '5 min', role: 'learn', br: ['pfc'], sys: ['oxy'] },
  cpcheck: { t: 'Relationship check-ins', href: 'couples.html#p-check', a: 'Couples', time: '3 min each partner', role: 'check', br: ['pfc'], sys: ['oxy'] },
  cptalk: { t: 'Guided conversations for couples', href: 'couples.html#p-talk', a: 'Couples', time: '15 to 30 min, weekly', role: 'weeks', br: ['pfc', 'amy'], sys: ['oxy'] },
  cpknow: { t: 'Know me better', href: 'couples.html#p-know', a: 'Couples', time: '10 min', role: 'practise', br: ['pfc'], sys: ['oxy', 'reward'] },
  cprelay: { t: 'Warmth relay', href: 'couples.html#p-relay', a: 'Couples', time: '5 min per scene', role: 'learn', br: ['pfc', 'amy'], sys: ['oxy', 'sam'] },
  ladder: { t: 'Fear Ladder journey', href: 'exposure.html#p-ladder', a: 'Exposure & EMDR', time: 'Over weeks', role: 'weeks', br: ['amy', 'pfc', 'hip'], sys: ['sam', 'hpa'] },
  emdr: { t: 'EMDR explained + Myth or fact', href: 'exposure.html#p-quiz', a: 'Exposure & EMDR', time: '5 to 10 min', role: 'learn', br: ['amy', 'hip', 'pfc'], sys: ['hpa', 'sam'] },
  story: { t: 'Seven Days', href: 'story.html', a: 'All five', time: '25 to 30 min', role: 'learn', br: ['pfc', 'amy'], sys: ['hpa', 'sam', 'oxy'] },
  map: { t: 'Brain map', href: 'brain.html#p-map', a: 'Brain science', time: '10 to 15 min', role: 'learn', br: ['pfc', 'acc', 'amy', 'hip', 'bg', 'par', 'mot', 'bs'], sys: ['hpa', 'sam'] },
  stroop: { t: 'Stroop task', href: 'brain.html#p-stroop', a: 'Brain science', time: '2 min', role: 'check', br: ['pfc', 'acc'], sys: [] },
  estroop: { t: 'Emotional Stroop', href: 'brain.html#emotional', a: 'Brain science', time: '2 min', role: 'check', br: ['acc', 'amy'], sys: [] },
  flanker: { t: 'Flanker task', href: 'brain.html#p-flanker', a: 'Brain science', time: '2 min', role: 'check', br: ['acc', 'par'], sys: [] },
  gonogo: { t: 'Go / No-Go', href: 'brain.html#p-gonogo', a: 'Brain science', time: '2 min', role: 'check', br: ['pfc', 'bg'], sys: [] },
  threat: { t: 'Threat search', href: 'brain.html#p-threat', a: 'Brain science', time: '2 min', role: 'check', br: ['amy'], sys: ['sam'] },
  orbit: { t: 'Odd orbit', href: 'brain.html#p-orbit', a: 'Brain science', time: '2 min', role: 'check', br: ['par'], sys: [] },
  nback: { t: 'N-back', href: 'brain.html#p-nback', a: 'Brain science', time: '3 to 5 min', role: 'check', br: ['pfc', 'par'], sys: [] },
  span: { t: 'Digit span', href: 'brain.html#p-span', a: 'Brain science', time: '2 to 4 min', role: 'check', br: ['pfc'], sys: [] },
  trail: { t: 'Trail Making A & B', href: 'brain.html#p-trail', a: 'Brain science', time: '3 to 5 min', role: 'check', br: ['pfc', 'par', 'mot'], sys: [] },
  sort: { t: 'Card sort switch', href: 'brain.html#p-sort', a: 'Brain science', time: '5 min', role: 'check', br: ['pfc', 'bg'], sys: [] },
  screen: { t: 'Practice screener', href: 'brain.html#p-screen', a: 'Brain science', time: '5 to 7 min', role: 'check', br: ['hip', 'pfc'], sys: [] },
  pairs: { t: 'Memory pairs', href: 'brain.html#p-pairs', a: 'Brain science', time: '3 to 8 min', role: 'check', br: ['hip'], sys: [] },
  rt: { t: 'Reaction time', href: 'brain.html#p-rt', a: 'Brain science', time: '1 min', role: 'check', br: ['mot', 'bg'], sys: [] },
  workout: { t: 'Brain Workout', href: 'brain.html#p-workout', a: 'Brain science', time: '12 to 15 min', role: 'check', br: ['pfc', 'acc', 'par'], sys: [] },
  results: { t: 'Results and interpretation', href: 'results.html', a: 'Brain science', time: 'After a few tasks', role: 'check', br: [], sys: [] },
};

// Brain regions and body systems most often linked to each activity in research. Activities do not measure them.
const REGIONS = {
  pfc: 'Prefrontal cortex', acc: 'Anterior cingulate', amy: 'Amygdala', hip: 'Hippocampus', bg: 'Basal ganglia and striatum',
  par: 'Parietal cortex', mot: 'Motor cortex and cerebellum', bs: 'Brainstem and vagal centres',
};
const SYSTEMS = {
  hpa: 'Adrenal cortex: cortisol (HPA axis)',
  sam: 'Adrenal medulla: adrenaline (fight or flight)',
  vagal: 'Vagus nerve: calming (parasympathetic)',
  oxy: 'Pituitary: oxytocin (social bonding)',
  reward: 'Dopamine: reward and motivation',
};

const ROLES = {
  learn: ['📘 Start here: learn the idea', 'Psychoeducation and rehearsal. Do these first, ideally with your therapist.'],
  moment: ['🧯 In a hard moment', 'Short skills to use when distress spikes. Practise them when calm first, so they are there when you need them.'],
  practise: ['🔁 Regular practice', 'A few minutes most days. Skills grow with repetition, not insight alone.'],
  weeks: ['🧭 Over the coming weeks', 'Structured work that builds change over time. Log each step.'],
  check: ['🧪 Demonstrations and self-checks', 'Brief tasks that illustrate a process. They are not tests and have no norms.'],
};

// Each need: label, how it sounds in plain words, items [activity, why, weight 1 = core, 2 = supportive], and optional caution / refer.
const NEEDS = [
  { id: 'mood', l: 'Low mood and loss of interest', s: 'Little pleasure or energy, withdrawing, things feel pointless.',
    items: [
      ['values', 'Behavioural activation via values: one small, valued action a week counters withdrawal, which maintains low mood.', 1],
      ['detective', 'Spots the depressive biases (all-or-nothing, discounting the positive, overgeneralising) behind hopelessness.', 1],
      ['record', 'Tests one hopeless or self-critical thought against the evidence and re-rates the feeling.', 1],
      ['relmap', 'IPT links mood to relationships. Mapping support shows who to lean on and where strain lies.', 2],
      ['iptgame', 'Play the role-transition or grief story, the IPT problem areas most often tied to depression onset.', 2],
    ],
    refer: 'If low mood lasts more than two weeks, affects sleep, appetite or daily function, or brings thoughts of death, see a professional.' },
  { id: 'worry', l: 'Worry and rumination', s: 'Going over things again and again, "what if" thinking, trouble switching off.',
    items: [
      ['defuse', 'Defusion targets the process of worry, loosening the grip of a thought without arguing with its content.', 1],
      ['stream', 'Practises noticing thoughts and letting them pass, the core metacognitive skill in MBCT for rumination.', 1],
      ['detective', 'Names catastrophising and fortune-telling, the two traps that drive "what if" spirals.', 2],
      ['record', 'Useful for one specific worry with a clear prediction. Less useful for repetitive, abstract rumination.', 2],
      ['estroop', 'Demonstrates attentional bias towards threat words. A talking point, not a measure.', 2],
    ] },
  { id: 'panic', l: 'Panic and physical anxiety', s: 'Racing heart, breathlessness, dizziness, fear of the sensations themselves.',
    items: [
      ['emdr', 'The Myth or fact quiz corrects safety-behaviour beliefs (for example "I must escape or I will faint").', 1],
      ['breath', 'Long-exhale breathing lowers arousal. Teach it as a way to ride out sensations, not as a safety behaviour to avoid them.', 1],
      ['ground', 'External grounding is an alternative to breath focus for people whose panic is triggered by attending to the breath.', 1],
      ['ladder', 'Graded exposure to avoided situations, framed by prediction testing. For interoceptive exposure, work with a therapist.', 2],
      ['map', 'Explains the amygdala alarm and prefrontal regulation, which demystifies the fight-or-flight surge.', 2],
    ],
    caution: 'Rule out medical causes of physical symptoms. Severe or frequent panic warrants CBT with a therapist.' },
  { id: 'avoid', l: 'Avoidance and specific fears', s: 'Steering clear of places, objects or situations because of fear.',
    items: [
      ['ladder', 'The core intervention: graded in-vivo exposure with SUDS, predictions and outcome logging (inhibitory learning).', 1],
      ['emdr', 'Corrects myths about exposure, so the person knows why staying with anxiety works.', 1],
      ['values', 'Links facing fear to what matters. Willingness is easier with a reason.', 2],
      ['threat', 'Illustrates how attention is pulled towards threat. A talking point only.', 2],
    ],
    caution: 'Exposure for PTSD, OCD (ERP) or severe panic should be therapist-led.' },
  { id: 'emotion', l: 'Intense emotions that are hard to manage', s: 'Feelings surge fast and high, then take a long time to settle.',
    items: [
      ['stop', 'A first-line pause skill for the gap between emotion and action.', 1],
      ['tipp', 'Changes body chemistry quickly when arousal is too high to think (temperature, intense exercise, paced breathing).', 1],
      ['switch', 'Rehearses choosing the right skill for the moment, which is where skills often fail in real life.', 1],
      ['ground', 'Brings attention back to the present when emotion takes over.', 2],
      ['story', 'Shows skills from all five approaches used across one hard week.', 2],
    ],
    caution: 'TIPP has medical cautions (heart conditions, low weight, eating disorders). Full DBT includes chain analysis and diary cards with a therapist.' },
  { id: 'urges', l: 'Urges and acting on impulse', s: 'Doing things in the moment that you regret later.',
    items: [
      ['stop', 'Creates a pause between urge and action.', 1],
      ['switch', 'Rehearses distress-tolerance choices (urge surfing, opposite action, self-soothe).', 1],
      ['tipp', 'Brings arousal down fast when an urge is strong.', 1],
      ['gonogo', 'Demonstrates response inhibition, the brain\'s brake. Useful psychoeducation, not a measure of impulsivity.', 2],
    ],
    refer: 'Urges to self-harm or to use substances need professional support. Use the crisis numbers at the top of the page if you are at risk now.' },
  { id: 'conflict', l: 'Conflict in relationships', s: 'Repeated arguments, feeling unheard, or giving in to keep the peace.',
    items: [
      ['iptgame', 'The role-dispute story models IPT communication analysis: what was said, what was meant, what happened.', 1],
      ['relmap', 'Places the dispute in the wider network and shows where support lies.', 1],
      ['cprelay', 'For couples: practise gentle start-ups, owning your part and repair instead of criticism, contempt, defensiveness and shutting down.', 1],
      ['cptalk', 'For couples: speaker-listener and after-an-argument conversations slow a fight down so each partner feels heard.', 2],
      ['switch', 'Includes DBT interpersonal effectiveness items (DEAR MAN, GIVE, FAST).', 2],
      ['stop', 'Prevents saying something in the heat of the moment.', 2],
    ],
    refer: 'If a relationship involves fear, control or violence, contact a domestic abuse service rather than working on communication alone.' },
  { id: 'grief', l: 'Grief and loss', s: 'Missing someone, feeling stuck in the loss, or unable to move forward.',
    items: [
      ['iptgame', 'The grief story follows IPT\'s approach: reconstructing the relationship and finding new connection.', 1],
      ['relmap', 'Shows how the network has changed and where new support could come from.', 1],
      ['values', 'Re-engages with valued living alongside the loss.', 2],
      ['stream', 'Makes room for painful thoughts without fighting them.', 2],
    ],
    caution: 'The grief story involves a grandparent\'s death. Check fit for recent or traumatic loss.' },
  { id: 'change', l: 'A big life change', s: 'A new role, a move, a breakup, a new baby, retirement or illness.',
    items: [
      ['iptgame', 'The role-transition story models mourning the old role and building skills for the new one.', 1],
      ['values', 'Reconnects with what still matters in the new situation.', 1],
      ['relmap', 'Identifies which relationships carry over and where gaps are.', 2],
    ] },
  { id: 'social', l: 'Loneliness and social anxiety', s: 'Few close connections, or fear of being judged by others.',
    items: [
      ['iptgame', 'The interpersonal sensitivity story practises starting and keeping connections.', 1],
      ['detective', 'Targets mind-reading and labelling, central to social anxiety.', 1],
      ['ladder', 'Graded exposure to feared social situations, dropping safety behaviours step by step.', 1],
      ['relmap', 'A starting point for widening the network.', 2],
    ] },
  { id: 'critic', l: 'Harsh self-criticism', s: 'A strong inner critic, "I\'m useless", shame.',
    items: [
      ['defuse', 'Notices the critic as a thought ("I\'m having the thought that I\'m useless") rather than a fact.', 1],
      ['record', 'Weighs the evidence for and against one self-critical belief.', 1],
      ['detective', 'Names labelling and "should" statements.', 2],
    ],
    caution: 'Watch for clients using distortion labels against themselves. Emphasise curiosity over correction.' },
  { id: 'trauma', l: 'Trauma reminders and feeling detached', s: 'Flashbacks, feeling on edge, or feeling unreal or numb after a frightening event.',
    items: [
      ['ground', 'External sensory grounding for flashbacks and dissociation. Eyes open, present-focused.', 1],
      ['emdr', 'Explains trauma-focused treatment (EMDR) so the person knows what effective therapy looks like.', 1],
      ['tipp', 'For very high arousal. Check the medical cautions first.', 2],
      ['map', 'Explains the threat system and why reminders trigger such strong reactions.', 2],
    ],
    caution: 'Do not do self-directed exposure to trauma memories. Breath-focused practice can increase distress, so offer grounding first.',
    refer: 'Trauma-focused CBT or EMDR with a trained therapist is the recommended treatment for PTSD.' },
  { id: 'attention', l: 'Attention and focus difficulties', s: 'Distractibility, losing track, acting before thinking.',
    items: [
      ['map', 'Psychoeducation on prefrontal networks for attention and self-control.', 1],
      ['gonogo', 'Demonstrates response inhibition.', 1],
      ['flanker', 'Demonstrates filtering distraction.', 1],
      ['nback', 'Demonstrates working memory load.', 2],
      ['results', 'Shows results against broad ranges and your own trend.', 2],
    ],
    refer: 'These tasks cannot diagnose ADHD or any attention disorder. A clinical assessment includes history, rating scales and informant reports.' },
  { id: 'memory', l: 'Memory or thinking concerns', s: 'Forgetting more than usual, slowed thinking, trouble planning.',
    items: [
      ['screen', 'An original practice check across orientation, attention, language and recall. No cut-offs.', 1],
      ['span', 'Short-term and working memory.', 1],
      ['trail', 'Processing speed and set-shifting.', 2],
      ['sort', 'Flexibility and rule-learning.', 2],
      ['results', 'Combines tasks into a domain summary with your own trend.', 2],
    ],
    refer: 'If memory or thinking has changed noticeably, see a doctor for a standardised assessment. Low mood, poor sleep and anxiety also affect these scores.' },
  { id: 'stress', l: 'Stress and overwhelm', s: 'Too much on, tense, irritable, hard to settle.',
    items: [
      ['breath', 'Slows breathing to lower physiological arousal.', 1],
      ['ground', 'A two-minute reset into the present.', 1],
      ['stop', 'Pauses before reacting under pressure.', 2],
      ['values', 'Helps prioritise by what matters most.', 2],
    ] },
];

const RISK = { id: 'risk', l: 'Thoughts of suicide or self-harm', s: 'Thinking about ending your life or hurting yourself.' };

function needsFor(actId) { return NEEDS.filter((n) => n.items.some(([a]) => a === actId)).map((n) => n.l); }

// Specific symptoms, each linked to the needs it most reflects (weight 1 = main, 0.5 = partly).
const SYMPTOMS = [
  ['sad', 'Feeling sad, empty or flat most of the day', { mood: 1 }],
  ['anhedonia', 'Lost interest or pleasure in things', { mood: 1 }],
  ['energy', 'Low energy, doing much less than before', { mood: 1, stress: 0.5 }],
  ['hopeless', 'Hopeless thoughts about the future', { mood: 1, critic: 0.5 }],
  ['worry', 'Worrying a lot and finding it hard to stop', { worry: 1 }],
  ['overthink', 'Going over the past again and again', { worry: 1, mood: 0.5 }],
  ['night', 'Mind racing at night', { worry: 1, stress: 0.5 }],
  ['surges', 'Sudden surges of fear with a racing heart or breathlessness', { panic: 1 }],
  ['fearsens', 'Fear of fainting, dying or losing control when anxious', { panic: 1, avoid: 0.5 }],
  ['avoid', 'Avoiding places, objects or situations', { avoid: 1 }],
  ['judged', 'Fear of being judged or embarrassed', { social: 1, avoid: 0.5 }],
  ['lonely', 'Feeling lonely or cut off from others', { social: 1, mood: 0.5 }],
  ['zero100', 'Emotions go from 0 to 100 very fast', { emotion: 1 }],
  ['anger', 'Anger outbursts', { emotion: 1, conflict: 0.5 }],
  ['impulse', 'Acting on impulse and regretting it later', { urges: 1, emotion: 0.5 }],
  ['argue', 'Frequent arguments or tension with someone close', { conflict: 1 }],
  ['giving', 'Giving in to keep the peace, then feeling resentful', { conflict: 1, critic: 0.5 }],
  ['loss', 'Grieving someone or something you lost', { grief: 1 }],
  ['change', 'Struggling with a big life change', { change: 1 }],
  ['critic', 'A harsh inner critic, feeling useless or ashamed', { critic: 1, mood: 0.5 }],
  ['flash', 'Flashbacks, nightmares or being easily startled', { trauma: 1 }],
  ['numb', 'Feeling numb, detached or unreal', { trauma: 1 }],
  ['distract', 'Easily distracted, losing track of tasks', { attention: 1 }],
  ['forget', 'Forgetting things more than usual', { memory: 1 }],
  ['slow', 'Thinking feels slow or foggy', { memory: 1, mood: 0.5 }],
  ['tense', 'Feeling tense, irritable or overwhelmed', { stress: 1 }],
  ['risk', 'Thoughts of suicide or self-harm', { risk: 1 }],
];

// Score activities from weighted needs. Core items weigh 3, supportive 1.
function recommendWeighted(weights) {
  const rec = {};
  Object.entries(weights).forEach(([id, w]) => {
    const n = NEEDS.find((x) => x.id === id);
    if (!n) return;
    n.items.forEach(([a, why, core]) => {
      rec[a] = rec[a] || { id: a, score: 0, why: [] };
      rec[a].score += w * (core === 1 ? 3 : 1);
      if (!rec[a].why.some(([l]) => l === n.l)) rec[a].why.push([n.l, why]);
    });
  });
  return Object.values(rec).sort((x, y) => y.score - x.score);
}
