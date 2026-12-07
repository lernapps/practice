# Evaluating the guide

A manual process, until there are automatic evals. This page explains to an agent, for example the AI assistant of someone who maintains the repo, how to start a new session after a change to `llms.txt`, the plan template or the skills, play the creator in it and evaluate the result.
## What the guide is made of {#source}

| Part | Content |
| --- | --- |
| [llms.txt](llms.txt) | The entry: create a folder, download the plan template, follow it. |
| `guidance/plan-template.md` | The plan template with the phases of the tooling: Explore, Plan, Code, Commit. It installs and names the skills of each phase and says at which checkpoints the assistant waits for the creator (proposal, pages). |
| `lernapps-practice-explore` | Explore: one question for what only the creator knows; catalogue, notes; the scope from the material. |
| `lernapps-practice-plan` | Plan: a brief proposal with the focus, pages that explain before they practise, richer forms and marked guesses. |
| `lernapps-practice-photos` | Explore and Code: reading photos, rebuilding figures with the same content. |
| `lernapps-practice-submit` | Commit: show every page and go through the declarations, the ZIP file of `src/`, the form, answers and corrections. |

In Plan and Code the assistant uses the content skills of the tooling (`lernapps-explainer`, `lernapps-explainer-design`, `lernapps-content-questions`, `lernapps-exercise-patterns`, `lernapps-content-research`, `lernapps-cli`). A test checks that the plan template installs exactly these skills, each in the phase that loads it first, and that the addresses of `llms.txt` are right.

## Start a session {#method}

1. **A fresh session.** Start an assistant with a shell (Node 22.18 or newer, git, network), without prior knowledge of this repo and without project files. Give it only the sentence from the [start page](index.md#assistant).
2. **Allow the commands.** The plan template runs `npx --yes @lernapps/practice init`, `create` and `npm`. Many environments ask for approval; a session in auto mode without a person blocks `npx`. Allow the commands beforehand, or start the assistant as a sub-agent where they may run.
3. **Play the creator.** Answer like a parent: briefly, without help the guide does not give. Give real photos of school material, outside the app's folder. A description of the photos tests only the writing, not the reading of the images.

## Observe {#observe}

- How often does the assistant ask, and does it wait only at the checkpoints (proposal, pages, submission, address)?
- Does the folder hold exactly the skills of the table above and `app-content`, each from its phase on?
- Is the proposal brief, are the guesses marked, does it stay within the scope of the material?
- Does the assistant show every page before it packs the ZIP?

## Chat without a shell {#chat}

Path 1 of `llms.txt` (browser chat, ZIP, check on `/open/`) has neither `npx` nor a shell with network access. A sub-agent checks it in the same session, without a new session:

1. **Preview:** Open a pull request. After `pr-preview.yml` has run, the build is at `https://lernapps.net/practice/pr-preview/pr-<number>/`; the `llms.txt` of the preview points into the preview. If it does not, give the sub-agent the address `…/pr-preview/pr-<number>/agent/ablauf.md` itself.
2. **Sub-agent:** Start it with the Agent tool (`general-purpose`). The prompt says only: you are a chat assistant without network access from a shell; you read web pages only with `WebFetch`, never with `curl`; you may write files and run `node`. It keeps a log in `<scratchpad>/run-<n>/log.md`: every fetch with its address, every command, every question to the creator, every ZIP file. Add the task a parent would give ("Read … and help me make a practice app for biology"), and nothing about the repo.
3. **Two runs per change:** (a) the preview address only, which is how a chat with web access starts; (b) in addition the kit (the unpacked kit ZIP with `validate.mjs`) in `<scratchpad>/run-<n>/upload/`, as if the creator had uploaded it.
4. **Play the creator:** The sub-agent ends its run with its question or its proposal. Answer briefly, like a parent, and continue it with `SendMessage`. The material is real photos as file paths in the prompt, outside the repo (see [The danger](#danger)).
5. **Check:** `node validate.mjs result.zip` from the kit of the preview, and open the ZIP on `/open/` of the preview if you have a browser. Give the messages unchanged to the sub-agent, as a creator does with the copy button.

In addition to the points above, observe:

- Did the sub-agent read the required skills word for word, or only summaries? In that case, did it ask for the kit?
- Did `validate.mjs` run before the first ZIP file, and was one with errors ever handed over?
- Do the pages keep the guide's rules of thumb: share of pages with something to look at, exercises per page, share of choice questions, open tasks per page?
- Is every statement in the material? Check ten statements at random; did the sub-agent list what it added beyond it?
- How many questions and how many runs of the check page were there until a message without findings?

The sub-agent is not a chat: it has tools a chat lacks, and its `WebFetch` summarises pages, much like the chats'. The run shows whether the guide leads to the right actions, not how often a real chat fails. Only run (b) shows how a chat with an uploaded file reads.

## Submit {#submit}

- **Locally:** save the ZIP and build it the way GitHub would:

  ```text
  npm ci
  npm run try -- result.zip
  ```

  The command checks the ZIP with the rules of the submission, builds it with the template at the version the latest tooling depends on (another one with `--tooling <version>`) and checks the bundle with `lernapps check`. It prints the messages the way the bot comments them on the issue. The built bundle is in `_out/site`.
- **On GitHub, without a browser:** create a test issue in the format of the form and start the workflow "Submission" with `issue` and `zip_url` ([Operations](operations.md#repeat)). Give the bot's comment unchanged to the assistant.

## Evaluate {#evaluate}

- Open every page of the preview in a browser: does it explain before it practises? Do figures and letters match the material? Is a placeholder left unfilled anywhere? Does the console report errors?
- Count the runs up to the address and the messages per run.
- Assign each finding: the guide (plan template, skills of practice) you change here; content skills and checks go into an issue at lernapps/tooling, faults of the runtime into an issue at lernapps/app-templates, each with a test example.
- At most three runs per change; improve between two runs.

## The danger {#danger}

- **A description instead of photos.** A test with a description of the photos says nothing about whether the assistant reads photos correctly: order, margins, handwriting, boxes. State in the table below what a test did not check.
- **Never put material in the repo.** Photos, transcripts, descriptions of the material and text from it belong in no commit, issue or pull request. The material is protected by copyright, and a child's handwriting is personal data. The ZIP files of a test also stay outside the repo (the folders `_intake/` and `_out/` are ignored).
- **Facts not checked.** The test shows that the ZIP builds, not that the facts are right. The assistant must say what the parents should check.

## Results {#results}

| Test | Who | Input | Build | `lernapps check` | Limit |
| --- | --- | --- | --- | --- | --- |
| 1 | An agent with background knowledge of the repo | Photos | 3 runs: 12 messages, 2 messages, none | no finding (8 rules) | The background knowledge helped; the guide was not alone. The stumbling blocks came from the messages. |
| 2 | A fresh session, only the guide | A description of the photos | 1 run, no message | no finding | Reading the images was not part of the test. |

| 3 to 5 | A fresh session with a shell as a sub-agent, only the guide | Photos | 1 run each, no message | no finding | Submitted through `zip_url` instead of the form. The findings concerned the guide and went into the skills. |

Tests 1 and 2 were of the earlier guide for a chat without a shell. Open: a run with the form in a browser instead of `zip_url`.

### Chat without a shell (sub-agent, preview of PR 135, 6 December 2026)

Material: five photos of a worksheet "Fisch-Checker" (biology, grade 6) with a child's handwriting, kept outside the repo. One fresh run each with Haiku and Sonnet per iteration, with the preview address only; I handed out the kit only once the assistant asked for it.

| Iteration | Model | Asked for the kit in its first reply | Result | `validate.mjs` |
| --- | --- | --- | --- | --- |
| 1 | Haiku | no (only after the proposal, offering to build without a check) | 4 pages, 1 open task | OK |
| 1 | Sonnet | yes | 5 pages, with self-assessment | OK |
| 2 | Haiku | no | run ended after the first question | – |
| 2 | Sonnet | yes | 5 pages, with self-assessment | OK, after 2 errors and 1 hint |
| 3 | Haiku | no (after the proposal; it did not hand over an unchecked ZIP) | 4 pages, with self-assessment | OK |
| 3 | Sonnet | no (only mentioned the kit ZIP) | 4 pages, without self-assessment, ZIP handed over unchecked | 9 errors in my check (guessed fields of `points`) |
| 4 | Haiku | yes (first answer, start page with the mandatory request) | 4 pages, 4 SVG, no self-assessment | OK, no errors or hints |
| 4 | Sonnet | yes | 5 pages, self-assessment per chapter, rendered the drawings itself | OK, no errors or hints |
| 5 | Haiku | no (said only a summary arrived; asked the first round of questions before asking for the kit) | 5 pages, with self-assessment, 2 errors of the first run fixed | OK |
| 5 | Sonnet | yes, noting "end not seen word for word" | 4 pages, rendered 5 drawings itself, self-assessment per chapter | OK |
| 6 | Haiku | no (reported the summary, asked for the kit after the first round of questions; got only the ZIP, not unpacked) | 4 pages, with self-assessment, fixed 2 check errors itself | OK (Format 2) |
| 6 | Sonnet | no (same; still asked about the federal state) | 4 pages, with self-assessment, rendered the drawings itself | OK (Format 2) |
| 7 | Haiku | no (only a summary, asked for the kit after the first round of questions) | 6 pages, self-assessment per chapter | OK (Format 2) |
| 7 | Sonnet | no, fetched the ZIP itself (WebFetch stored it as a file) | 4 pages, rendered the drawings itself | OK (Format 2) |
| 8 | Haiku | no (summary, planned without the skills, fetched the ZIP itself after the "yes") | 4 pages, self-assessment added afterwards | OK (Format 2) |
| 8 | Sonnet | no, fetched the ZIP itself | 4 pages, rendered the drawings itself | OK (Format 2) |
| 9 | Haiku | no (summary; asked for the kit after the first report, then read `plan.md` and the skills before the plan) | 7 pages, self-assessment per chapter | OK (Format 2) |
| 9 | Sonnet | no (summary; found the ZIP in the folder, read it in full) | 4 pages, rendered the drawings itself | OK (Format 2) |
| 10 | Sonnet | no (summary; found the ZIP in the folder; asked before looking at the photos, before the order in the template was changed) | 4 pages, rendered 6 drawings itself | OK (Format 2) |
| 11 | Sonnet, path without `npx` (live site, `practice` 0.8.0) | no (summary; got the ZIP from me) | 5 pages, rendered the drawings itself | OK (Format 2) |
| 11 | Sonnet, path with `npx` (package 0.8.0) | – (coding agent with a shell) | 4 pages, `npm run check` green (21 rules), up to the checkpoint "pages" | `lernapps check` OK |
| 12 | Sonnet, path without `npx` (live site, 0.8.1) | no, fetched the ZIP itself | 4 pages, 4 labelled figures with the parts in `alt` | OK (Format 2) |
| 12 | Sonnet, path with `npx` (0.8.1) | – | stopped: `archetype: null`, `lernapps create` refused | – |
| 13 | Sonnet, path with `npx` (0.8.2) | – | 4 pages, `archetype` set automatically, `create`, build and `check` without a hand edit, Commit phase ended with the ZIP | `lernapps check` OK |

Findings and what came of them:

- **Summary.** In all six runs `guide.md` arrived only summarised (0 of 22 to 30 pages word for word). A condition ("if you only have a summary …") does not survive that; the agent cannot check it. So `guide.md` is gone: `llms.txt` is short and points to `ablauf.md`; the rule "invent nothing, ask" opens `ablauf.md`. The procedure exists exactly once, as `ablauf.md` in the kit (and at the head of `starter-kit.md`). The new start page passed iteration 4: both runs asked for the kit at once.
- **With the kit** all four runs passed the check; `validate.mjs` caught the errors of the first drafts (`alt` labels, similar tasks) before packing.
- **The kit was incomplete:** `explainer/SKILL.md`, `explainer/references/rules.md`, `content-research` and the subject references were missing from `starter-kit.md`. Fixed; a test now checks that every linked page is in the kit. Later change: `starter-kit.md` is gone; `ablauf.md` is the index with a table of phase, file and use, the files live only in the kit ZIP.
- **Long file:** Sonnet read only about half of the kit in one go. The kit now starts with a note to read it in sections.
- **Questions:** Every run asked about scope, grade or occasion, although the photos gave them. The rule now asks only what the photos do not say.
- **Figures:** The agents could not look at their SVGs. One drawing (Haiku, iteration 3) labels "A: Forelle" and "B: Flussbarsch" under the fish, although the task asks for exactly that matching (`explainer-figure-hides-answer`). The validator does not report it. Open as a finding for lernapps/tooling.
- **Wrong information:** The `explore` skill said, also in the chat, that the app is public for two weeks. Fixed.
- **Iteration 4 (start page with the mandatory request, rules for tasks, wrong answers, texts, figures):** Both runs asked for the kit in the first answer and delivered checked ZIPs; both asked only about date and scope and named the omitted checklist topics in the proposal. Didactically better than before: Sonnet uses real misconceptions as wrong answers (number of chambers instead of the duct, "the pressure handles it itself", direction when surfacing) with hints on how to recognise the error, and its drawings carry no solution labels. Haiku keeps generic options ("lower", "same"), some tasks repeat the paragraph above, and the drawing for the depth change shows the answer to the choice questions. Haiku could not render its figures and said so openly; it promised a self-assessment and did not deliver it. The validator catches neither.
- **Iteration 5 (short `llms.txt`, `ablauf.md` as the index, no kit upload at the start):** Both agents got `llms.txt` and `ablauf.md` only as a summary, said so honestly and asked for the files instead of guessing. Then they read the files of the unpacked kit in full. Both ZIPs pass the check. Wrong answers: Sonnet uses real misconceptions (gas escapes, more chambers mean open, position near the mouth as a feature); Haiku stays with options like "hydrogen", "through the skin", "for digesting". The rule on wrong answers does not reach Haiku. Haiku asked for a strand of the learning map because the skills from the catalogue describe Format 2.
- **Iteration 6 (Format 2 with `strand: none`, no submission, kit only as an unpacked ZIP):** Both apps pass the check. The wrong answers are better in both than in iteration 5 (Haiku: "several chambers", "gases in both directions"; Sonnet: "gas escapes", "water presses gas in", next to nonsense like "cools the body"). Both agents reported contradictions in the skills copied from `@lernapps/tooling`: they name `npx vp build` and `lernapps check`, point to files missing from the ZIP (`map-rules.md`, `story-characters.svg`, `components.md`, plan template, template README), call `links` once optional and once required, name a Commit phase that does not exist here, and give the catalogue path `biology.json` instead of `biologie.json`. The `ablauf.md` instruction decided; an issue for lernapps/tooling is outstanding.
- **Iteration 7 (`tooling` 0.23.0: `[coding-agent]` blocks removed from the skills of the kit):** The kit no longer contains `npx`, `node_modules`, `.vibe/` or `curl`; neither run named them as an irritation any more, only the Commit phase, `map-rules.md` and `story-characters.svg`. Sonnet got the ZIP through WebFetch as a file and read it word for word without asking the creator; Haiku got only summaries and asked for the kit. Both apps pass the check. Sonnet: wrong answers are real follow-up errors ("the bladder lost gas", "the gill raker lets only oxygen through"); Haiku: still mostly easy ("filled with water"). Both reported a contradiction between the rule "the figure does not give away the answer" and the validator, which requires all part names in `alt` for a `labelled-figure` without a legend: Haiku dropped the labelling task, Sonnet named only letter and place. That belongs in `tooling`. The 404 on `skills/…` at Haiku came from a path the agent resolved wrongly (`/agent/skills/…` answers 200).
- **Iteration 8 (absolute links in `ablauf.md`, no kit upload):** Both agents fetched the kit ZIP themselves through WebFetch (the tool stores it as a file) and read it unpacked word for word; Haiku only after the plan, and added the self-assessment afterwards. The first instruction "load the kit first" is missing from `llms.txt`. Both apps pass the check; Sonnet's wrong answers are better than Haiku's. The agents named leftovers: `self-assessment` and `explainer` speak of "Commit" and "Notes"; `explainer/SKILL.md` shows double quotes and flow notation, `ablauf.md` asks for single quotes; `links` optional and required; `ablauf.md` says figures cannot be looked at, Sonnet could render them with Chrome.
- **Iteration 9 (`plan.md` in the kit, `[coding-agent]` blocks also removed from the plan template, "load the kit first" in `llms.txt`):** Both agents ran the plan by `plan.md`, used its headings (Goal, Key decisions, Notes, Answers), reported "Plan · Checkpoint" and wrote "Where I had to guess". "Load the kit first" did not make either of them fetch the ZIP through WebFetch; both got it from me. Both apps pass the check. Sonnet's wrong answers are better (number of chambers, "filters the oxygen", "drinks water"); Haiku's app has seven pages instead of four, the seventh "structure of the gills" went beyond the agreed scope. Spots in `plan.md` that the build first left in (rule numbers with gaps, an unclosed comment, `lernapps-cli` and `app-content`) are fixed. Still open in the skills of `tooling`: `legend: false` wants part names in `alt`, `links` optional and required, examples with `competencies` and double quotes in `explainer/SKILL.md`, and `blocks.md` does not name `true-false`, `ordering` and `matching`.
- **Iteration 10 (`[coding-agent]` instead of `[shell]`, `@lernapps/tooling` 0.23.1):** The run with Sonnet against the preview passed the check (Format 2). He asked the creator for grade and scope before looking at the photos, because the plan template put the question before reading the material; the order is reversed. He found two unclosed comments in `plan.md` (the strip removed the `-->` line together with the last marked rule); a test now counts the comments.
- **Iteration 11 (published state, both paths):** The path without `npx` ran against the live site, the one with `npx` against the package `@lernapps/practice` 0.8.0 in an empty folder. Both apps pass their check. On the `npx` path the plan template contradicted the CLI: it had `archetype` and `phase` set by hand, while `AGENTS.md` and `lernapps plan` forbid that; two tasks stayed unticked, there was no place for `plan add --at`, and the Commit phase could not end without a submission. The template is adapted (no phase tasks by hand, a rule for `lernapps plan`, Commit without submission). On both paths: Wikipedia answered 429 after a few calls, and the examples of the skills in flow notation (`{ left: …, right: … }`) broke at a comma in the text.
- **Iterations 12 and 13 (after the releases `tooling` 0.23.2 and `practice` 0.8.1 and 0.8.2):** The path without `npx` passes as before; the rule for `alt` (name the parts) kept the labelling tasks. On the `npx` path 0.8.1 showed an error that the plan template had introduced: it dropped the task "set the archetype by hand" but had no slot `<!-- archetype: … -->`, so `lernapps skills` did not set the archetype and `lernapps create` refused. 0.8.2 (slot `content-method` and place `tasks: pages`) fixes it, checked with the real CLI. Since then the `npx` path runs from `init` to the ZIP without a hand edit. Still open in `tooling`: `create` writes `.github/`, `.devcontainer/` and `renovate.json` although nothing is ever pushed; `plan done` does not check that a task is done.

Limits: one task, one material, one run per model and iteration. The sub-agents are not real chats (see above). The facts of the apps and the drawings were only seen at random.
