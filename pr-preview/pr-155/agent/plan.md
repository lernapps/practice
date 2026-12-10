# Plan: <occasion>, a learning app through lernapps practice

<!--
For you, the assistant. lernapps practice: the creator has an occasion (a class test, a cover lesson, …) and no app
of the catalog fits. You make a small explainer for it.

- Read this plan before each step. One phase at a time, tasks in order.
- Task done → tick `[x]` at once and move it to "Completed" of its phase. An unticked box counts as not done.
- New task found → add it.
- Each phase names its skills. Load a skill when its task comes, not before. Read it in full, from its file.
- Checkpoint: stop, ask, wait for the creator's answer. A message sent before the question is no yes.
   Only a checkpoint waits. A phase's last box → set the next phase and go on in the same message.
- Plan in the creator's language. Keep headings and front matter keys. Delete a comment once its part is filled.
- Begin each reply to the creator with the phase in `phase:`, and at a checkpoint the word checkpoint:
    "**Plan · Checkpoint**", "**Code**". The creator always knows where you are.

-->

*Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: the occasion, who learns, what they can do afterwards. -->

## Key decisions

<!-- One line each: decision and reason. Archetype explainer first (lernapps practice). Scope and weighting from
the occasion. Your own choice without the creator: mark "(Vorschlag)". -->

## Notes

<!-- Occasion, subject, school year; the topics from the material; facts to check and their sources; scope;
open questions. Never the material itself, never a name. -->

## Explore

<!--
- Find out the occasion, whether an app exists and what the material holds: that is the scope. Decide the rest yourself
  and propose it in Plan.
- Stick to the scope: research only to explain the material and to check facts, never to find more to ask.
- Write no code.
- An answer counts only in the creator's words under "Answers". What you decided is a proposal, marked "(Vorschlag)".
- Skills: `lernapps-practice-explore`, `lernapps-practice-photos`, `lernapps-content-research`.
-->

### Tasks

- [ ] Load skill `lernapps-practice-photos`. Read the material as it says. Under "Notes": the topics, page by page;
      each figure of the material and how you redraw it.
- [ ] Load skill `lernapps-practice-explore` and do what it says: one message to the creator. Wait for the answer.
- [ ] Search the catalog as the skill says. An app fits → give the creator its link and ask whether it is enough;
      yes → the plan ends here.
- [ ] Load skill `lernapps-content-research`. Every fact you are not sure of (numbers, dates, names, ways of
      counting): a source you opened, under "Notes". Open it now, not later. Only what no source you opened settles
      goes to the creator to check. Research only what explains the material; nothing beyond it.
- [ ] Write the answers under "Answers" and the scope under "Notes": the topics of the material, nothing else.
- [ ] Tell the creator in one sentence that you now prepare the proposal; do not ask. Go on in the same message.

### Answers

<!-- The creator's answers, in their words. Keep the topics. -->

- Occasion: what is coming (a class test, a cover lesson, the state of a class, missed work), for whom.
- Learners: subject, school year; for religion the denomination.
- Material: what the creator gives (photos of worksheets, book pages, a self-test) and what of it counts.
- Changes: what the creator changed in your proposal.

### Completed

## Plan

<!--
- Decide the app and map it onto the explainer: chapters, pages, blocks, exercises, figures, components.
- No new questions. A gap → decide and mark it "(Vorschlag)". Stay within the scope of Explore.
- One proposal, confirmable in one read; the only checkpoint before the app is built. After the yes, work on your
  own until Commit.
- Skills: `lernapps-practice-plan`, `lernapps-exercise-patterns`, `lernapps-explainer-design`; and
  `lernapps-content-research`, loaded in Explore; reread it if it is no longer in view.
-->

### Tasks

- [ ] Load skills `lernapps-practice-plan`, `lernapps-exercise-patterns` and `lernapps-explainer-design`. Map the
      content as skill `lernapps-explainer-design` says: chapters and pages, with the pages skill
      `lernapps-practice-plan` names for the occasion.
- [ ] Choose a pattern per topic as skill `lernapps-exercise-patterns` says. Write "Content method".
- [ ] Each figure: what it shows, its labels as in the material, how you make it (generated image or SVG drawing,
      as skill `lernapps-practice-photos` says). Each component: what it shows and checks, and why no block fits.
- [ ] Choose richer, interactive forms for this material, as skill `lernapps-practice-plan` says, and sketch them
      roughly.
- [ ] Fill "Goal" and "Key decisions": the occasion and what learners can do afterwards; each decision with its
      reason, your own choices marked "(Vorschlag)".
- [ ] The facts to check: each with its source (skill `lernapps-content-research`), or marked for the creator.
- [ ] Write the Code tasks under "Code": one per page or component, with its content and exercises.
- [ ] **Checkpoint:** proposal, as skill `lernapps-practice-plan` says. Ask for one yes or for changes. Stop and wait.
      Changes → change, write them under "Answers", show only what changed. No code before the yes.

### Content method

<!-- One line each: exercise patterns and where; figures and how they are made; data files; each component, what it
checks and cannot. Becomes the content guide in Code. -->
<!-- archetype: content-method -->

### Completed

## Code

<!--
- Build the app from the explainer and the confirmed plan, in this folder. Work on your own.
- Undecidable → choose, mark "(Vorschlag)" under "Key decisions", go on.
- Creator asks for a change → first say your reading in one sentence; never narrow it silently.
- Skills: `lernapps-explainer`, `lernapps-content-questions`, `lernapps-practice-photos` (the figures).

-->

### Tasks

- [ ] Load skill `lernapps-explainer`. Questions with options and feedback: also skill `lernapps-content-questions`.
- [ ] The figures: as skill `lernapps-practice-photos` says, in `src/images/`, with `source` and `licence`.
- [ ] The scope, once the pages stand, as skill `lernapps-explainer` says (`runtime.md`).
- [ ] Every box of Explore, Plan and Code ticked.
- [ ] No checkpoint here: start Commit in the same message.

### Completed

## Commit

<!--
- Hand the app over: the creator gets the app ZIP of `src/` and opens it in the browser at
  https://lernapps.net/practice/open/.
-->

### Tasks

- [ ] **Checkpoint:** pages. Show the creator every page of the built app. Highlight what you decided in Code
      ("(Vorschlag)" under "Key decisions"). Stop and wait for a yes. Changes → change, check, show the changed pages
      again.
- [ ] Make the app ZIP of `src/` (`src/app.yaml` inside it).
- [ ] Give the creator the app ZIP and the link https://lernapps.net/practice/open/.
- [ ] Fill the retrospective.

### Completed

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; app handed over". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
