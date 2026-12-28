# Shakti's JEE Main 2027 Planner

A static, browser-based study tracker for JEE Main 2027 Paper 1 (B.E./B.Tech.). It preserves the original 80–20 dashboard and 37-day JNV roadmap while adding an evidence-labelled official-syllabus tracker and adaptive study planner.

## Open the website

- Main dashboard: https://v3ct0r-bl33d-808.github.io/Jee-2027-Ultimate-Planner/
- Deleted-Topic & PYQ Risk Audit: https://v3ct0r-bl33d-808.github.io/Jee-2027-Ultimate-Planner/deleted-topic-audit.html
- Shakti Study Command Centre: https://v3ct0r-bl33d-808.github.io/Jee-2027-Ultimate-Planner/study-hub.html
- 37-Day JNV roadmap: https://v3ct0r-bl33d-808.github.io/Jee-2027-Ultimate-Planner/roadmap.html

The Study Command Centre loads `syllabus-2027.json` with `fetch()`. Open it through GitHub Pages or a local HTTP server, not by double-clicking the HTML file (`file://`).

## Features

### Official syllabus tracker
- 54 official Paper 1 units: 14 Mathematics, 20 Physics, 20 Chemistry.
- 323 checklist prompts mapped to the official 2027 syllabus, including Physics Experimental Skills and Chemistry Practical Chemistry.
- Topic status: Not started, In progress, Completed, Needs revision.
- Per-topic notes, practice-question attempted/wrong counts, next revision date, difficulty and editable study-time estimate.
- Progress summaries by subject and overall.
- Search and filters for subject, priority, status, difficulty, historical marks and estimated time; sorting by return/hour, marks, time, difficulty, status or name.
- Add and edit custom topics without altering the official syllabus data.

### Evidence-labelled prioritisation
All official units remain in the complete plan. Historical frequency is used only to order work:
- Highest return: source-reported average of 2.0 or more questions per paper.
- Frequently tested: 1.3 to below 2.0.
- Important supporting: 0.8 to below 1.3.
- Lower recent frequency: below 0.8.

These bands are descriptive planning labels, not official NTA weightage and not guarantees. The sample is a third-party chapter classification from nine April 2026 JEE Main shifts; mixed-topic attribution and shift variation limit confidence. The UI labels this as low–medium confidence. A lower-frequency official topic remains in the complete syllabus and must not be treated as deleted.

### Deleted-topic and PYQ risk audit
- Separate, searchable 106-item comparison: 24 Mathematics, 32 Physics and 50 Chemistry topic-level items.
- Adds a live evidence summary: 10 entries with 5+ recent mentions, 5 with 3–4, 21 with 1–2, 46 with zero keyword matches and 24 not reliably countable; subject-level breakdowns are calculated from the dataset at page load.
- Shows earlier (2019–2023) and recent (2024–2026) keyword-mention counts, with an explicit distinction between repeated mentions, isolated mentions, zero keyword matches and items that could not be reliably counted.
- The comparison is not a list of entire chapters newly deleted in 2027: the items are from a 2023-to-2026 syllabus comparison and were absent by the 2025 syllabus. The current 2027 NTA PDF was checked for retained overlap.
- The PYQ counts are a third-party keyword scan of 110 earlier and 58 recent papers, not official NTA statistics or a manual expert classification of every question. A zero count is not a safe-skip guarantee; never sacrifice an explicit 2027 syllabus topic to study a removed item.

### Adaptive study planner
- Minimum viable focus, Balanced preparation and Complete official syllabus modes.
- Editable daily hours, target date and subject-balance method.
- Ranks incomplete topics by historical marks-per-hour, difficulty and personal revision/practice flags, then fits topics into the time budget.
- A minimum-viable plan is a time-limited shortlist, not a syllabus-completion claim.
- A separate postpone/optional panel explains topics not explicitly listed as standalone 2027 units.

### Revision and mock tracking
- Due / needs-revision queue with next-review dates.
- Ten MTG mock records with date, subject-wise correct/wrong/skipped counts, score calculation (+4/−1/0), test notes and subject-level analysis.
- Test entry is validated against 25 questions per subject.

### Existing dashboard preserved
- Chapter Highlights page (an additional revision reference; its practice labels and historical weightage labels are not official NTA classifications).
- Mock/part tests, analytics, college predictor and news sections.
- 37-day JNV roadmap, daily routine, roadmap milestones, mock tracker and Arihant PYQ/Prepometer section.

## Setup and local run

No build system, database, account or paid service is required.

1. Clone or download this repository.
2. Open a terminal in the repository folder.
3. Start a local static server, for example:

   ```bash
   python -m http.server 8000
   ```

4. Open `http://localhost:8000/` in a browser.
5. Select **Shakti Study Command Centre** in the dashboard navigation.

On GitHub, changes to `main` trigger the Pages workflow in `.github/workflows/pages.yml`. Wait for the workflow to complete before expecting the public link to reflect the latest commit.

## Configuration and assumptions

The Settings & Sources panel allows editing:
- Dashboard name (defaults to **Shakti**).
- Target score (defaults to 220/300).
- Baseline score (defaults to 145/300).
- Available study hours (defaults to 4 hours/day; this is an editable planning assumption, not a claim about the user's current availability).
- Planning target date (defaults to 22 January 2027 as a planning deadline; it is not a statement that the user's individual shift is scheduled on that date).

The official exam window is governed by the NTA Information Bulletin. Do not treat the planner's chosen target date as an issued admit-card date or a confirmed personal shift.

Topic study-time estimates and difficulty ratings are initial planning estimates, not official NTA data. Edit them to match actual pace and diagnostic results. Historical sample averages are not an expected score or guarantee.

The official syllabus data was transcribed into `syllabus-2027.json` from the NTA 2027 Paper 1 syllabus. It is intended as a working checklist; cross-check the linked official document before relying on any disputed fine-grained interpretation.

## Data persistence and backup

The apps use browser `localStorage`; no study records are sent to a server. Data is local to the browser profile and device:
- Use **Export backup** regularly to save a JSON copy.
- Use **Import backup** to restore a compatible export in another browser/device.
- Clearing site data or browser storage can erase progress.
- The original dashboard and roadmap use their own local-storage keys. They do not currently synchronise progress automatically with the Study Command Centre.

## Sources

1. National Testing Agency, **JEE Main 2027 Paper 1 syllabus**: https://jeemain.nta.nic.in/document/syllabus-2027/
2. Official syllabus PDF: https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf
3. National Testing Agency, JEE Main 2027 Information Bulletin: https://jeemain.nta.nic.in/
4. TestGuru, chapter-wise JEE Main analysis for nine April 2026 shifts: https://testguru.co/jee-main/chapter-wise-weightage/
5. Shiwam's Classes, topic-level syllabus comparison and PYQ question-bank keyword scan (2019–2023 and 2024–2026): https://shiwamsclass.com/jee/main-deleted-topics/

NTA does not promise chapter-wise question counts. Third-party analyses differ in how mixed-topic questions are assigned, and paper composition varies by shift and year. This dashboard deliberately displays historical trends as estimates rather than fixed weightage.


## Validation

The repository includes no-dependency smoke checks in `tests/validate.mjs`. Run them from the repository root with Node.js 22 or later:

```bash
node tests/validate.mjs
```

The `Validate JEE study dashboard` GitHub Actions workflow runs these checks on pushes and pull requests. They verify the 54-unit / 323-prompt syllabus structure, subject split, app-script syntax, key controls, preserved homepage views, source and README markers, and a marking-scheme calculation. The browser interaction flows were additionally exercised in a lightweight DOM test harness during implementation; visual QA on all browser/device combinations is not implied by these smoke checks.

## Engineering notes

- Static HTML/CSS/JavaScript; no framework or server-side dependencies.
- Main app: `study-hub.html`
- Official data: `syllabus-2027.json`
- Existing homepage: `index.html`
- Existing detailed roadmap: `roadmap.html`
- GitHub Pages workflow: `.github/workflows/pages.yml`

The tracker validates syllabus structure at startup (54 units, split 14/20/20) and shows a clear load error if the JSON cannot be fetched or the structure is inconsistent. The separate deleted-topic audit validates its 106-row topic dataset before rendering.
