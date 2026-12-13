# Mind Skills Lab

**Play it:** https://fruitjs.github.io/mind-skills-lab/

Mind Skills Lab is a set of free, interactive browser games and exercises. Each one teaches skills from an evidence-based psychological therapy:

| Approach | What you practise |
|---|---|
| **Cognitive Behavioural Therapy (CBT)** | Spot thinking traps in the *Distortion Detective* game, then fill in a seven-column thought record |
| **Dialectical Behaviour Therapy (DBT)** | Match tough moments to skills in *Skill Switchboard*, and practise the STOP and TIPP skills |
| **Interpersonal Therapy (IPT)** | Branching conversation stories covering grief, role disputes, role transitions and interpersonal sensitivity, plus a relationship map |
| **Couples counselling** | Relationship check-ins each partner fills in (satisfaction, conflict patterns, connection and trust) compared side by side, a private safety check, eight guided conversation sets including a counsellor's first-session interview, and two games for couples: *Know me better* and *Warmth relay* |
| **Exposure therapy & EMDR** | Build a fear ladder and climb it over weeks with SUDS anxiety charts. EMDR's eight phases are explained, with a myth-or-fact quiz |
| **Mindfulness & ACT** | Breathing pacer, Leaves on a Stream, thought defusion, 5-4-3-2-1 grounding and a values compass |
| **Brain Lab** (cortical and subcortical) | A clickable brain map (lobes, cortical areas, deep structures, and a brain-meets-therapy quiz), plus cognitive tasks linked to regions. Attention: classic and emotional Stroop, Flanker, Go/No-Go, threat search, odd orbit (spot the one anticlockwise orbit). Memory: N-back (1, 2 or 3), digit span forward and backward, memory pairs. Flexibility: Trail Making A & B, a WCST-style card sort, reaction time. There is also an original practice screener (not the MoCA or MMSE) and a *Brain Workout* battery. Every task has a progress bar and an on-page history |
| **All five** | *Seven Days*, a long story game in which you guide a student through a hard week |

The home page groups activities by how long they take:

- ⚡ **Quick:** under 3 minutes, for a fast reset
- ⏱ **Medium:** 5 to 15 minutes, finished in one sitting
- 🧭 **Long:** 20 minutes or more, or played over days, with saved progress

![Home page](docs/screenshots/1-home.png)

<p>
<img src="docs/screenshots/8-seven-days-story.png" width="49%" alt="Seven Days story game">
<img src="docs/screenshots/4-ipt-story.png" width="49%" alt="IPT conversation story">
</p>

## My progress and clinician notes

- **My progress** (`progress.html`) shows everything saved in the browser. You can email it (this opens your own mail app with a summary filled in), download it, copy it, or reset some or all of it.
- **For clinicians** (`clinicians.html`) covers the model behind each activity, how to use it with clients, and cautions.

## Results, standardised mode and data collection

- **Results** (`results.html`): an on-device, domain-by-domain interpretation against broad reference ranges and your own trend, with a CSV export. It is not diagnostic.
- **Profile:** optional age, gender, education, handedness, language, device, sleep and colour vision, attached to each session.
- **Standardised mode:** same instructions for everyone, practice trials, seeded trial orders and layouts, full screen, and a frame-rate check.
- **Google Sheet saving:** optional and opt-in. See [docs/google-sheets-setup.md](docs/google-sheets-setup.md).

## Important

This site is **educational, not therapy**. It does not diagnose or treat anything and does not replace a qualified professional. EMDR is only explained here and should never be self-administered. Trauma-focused exposure belongs with a trained therapist.

If you are in crisis, contact local emergency services or a helpline: India Tele-MANAS **14416**, US **988**, UK Samaritans **116 123**, or find one near you at [findahelpline.com](https://findahelpline.com).

## Privacy

Everything runs in the browser. Progress and entries are kept in your browser's `localStorage` and are never sent anywhere.

## Running locally

The site is plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Structure

```
index.html          Home page with length and approach filters
cbt.html            CBT: Distortion Detective, thought record
dbt.html            DBT: Skill Switchboard, STOP, TIPP
ipt.html            IPT: Conversation Crossroads, relationship map
couples.html        Couples counselling: check-ins, conversations, Know me better, Warmth relay
exposure.html       Fear Ladder, EMDR explainer, myth or fact
mindfulness.html    Breathing, Leaves on a stream, defusion, grounding, values
story.html          Seven Days story game
brain.html          Brain Lab: brain map and cognitive tasks
progress.html       Progress summary, email, download, reset
clinicians.html     Notes for clinicians
about.html          About the site and author (fill in js/about-config.js)
css/style.css       Shared styles (light and dark mode)
js/common.js        Navigation, safety notice, footer, helpers
js/*.js             One script per page
```

## Deploying

GitHub Pages serves the site from the `main` branch root.
