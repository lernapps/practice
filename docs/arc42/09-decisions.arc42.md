# Architecture Decisions

The decisions are the owner's. Each one gives its context, the decision, what was rejected and the consequences.

## Issue instead of pull request

**Context:** A pull request from a fork gets a token without write rights, so it gets no preview, and creators should
not have to fork a repository. A workflow can load the attachment of an issue without a login (measured).
**Decision:** A submission is a GitHub issue from a form, with the content attached as a ZIP file. **Rejected:** a pull
request from a fork. **Consequences:** Any GitHub account can start a run (`risk-any-account-starts-runs`). The
submitter attaches a corrected version as a comment of the issue (`term-latest-upload`).

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-issue-not-pull-request
title: Issue instead of pull request
status: accepted
addresses: con-github, qg-quick, qg-understandable, risk-any-account-starts-runs
:::
```

## GitHub builds, not the browser

**Context:** The tools that build the template need native programs, which the browser cannot load: WebContainers do
not load the `.node` file that `vite-plus` needs (measured). **Decision:** GitHub Actions build the app on a runner.
**Rejected:** a build in the browser. **Consequences:** The block depends on Actions (`risk-github-dependence`). A run
takes minutes, not seconds.

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-github-builds
title: GitHub builds, not the browser
status: accepted
addresses: con-github, con-explainer-only, risk-github-dependence
:::
```

## Content and components, checked by the build

**Context:** A preview serves what any GitHub account sent, from the shared origin (`con-shared-origin`). The
creator's assistant builds the explainer with `create` and may write components and figures, as any explainer has.
**Decision:** A submission is the explainer's `src/`: data, images and components. The explainer's build checks the
content and each component's code (no network, no `eval` or `innerHTML`, allowed imports, size, a test, the exercise
contract), and the build job runs the components' tests; an SVG image passes only when it only draws
(`concept-svg-only-draws`); the template's `main.ts` stays. **Rejected:** content as data only, without components and
figures; code in other places than `src/components/`. **Consequences:** The build job runs submitted code without
review (`risk-submitted-code`), which is why it holds nothing (`dec-rights-split`). The checks look at form and code,
not at meaning (`risk-content-unchecked`).

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-content-and-components
title: Content and components, checked by the build
status: accepted
addresses: qg-safe-input, con-explainer-only, con-shared-origin, risk-shared-origin, risk-submitted-code, risk-content-unchecked
:::
```

## Rights apart

**Context:** The build runs the template's tools and the submitted components' code on files from outside. **Decision:** The jobs are split as
`concept-rights-split` says. **Rejected:** one job that reads, builds and writes. **Consequences:** More plumbing:
artifacts to pass on, a second check in `publish`, and a comment for the case that `build` fails.

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-rights-split
title: Rights apart
status: accepted
addresses: qg-safe-input, con-github, risk-any-account-starts-runs
:::
```

## Nothing about the student is stored

**Context:** The student's progress is private, and the preview is public. **Decision:** The app stores nothing about the
student; the page counts answers in memory while it is open, and a state that a later learning control keeps stays on the
student's device. The rules of the platform for a bundle check it at every build (`qs-preview-collects-nothing`).
**Rejected:** a state kept by the platform, which would need a server (`con-static-pages`). **Consequences:** A reload
or another device starts again, and the preview needs no sign-up.

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-nothing-stored
title: Nothing about the student is stored
status: accepted
addresses: qg-nothing-collected, con-static-pages, con-public-by-default
:::
```

## Previews are temporary

**Context:** A preparation is for one occasion, and its content comes from a private person. **Decision:** A preview has an end
that a person can lift (`concept-temporary-preview`). **Rejected:** permanent previews. **Consequences:** Removed
content is in no history of the branch. GitHub may keep unreachable commits for a while
(`risk-history-kept-by-github`).

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-temporary-preview
title: Previews are temporary
status: accepted
addresses: qg-nothing-collected, con-public-by-default, risk-material-copyright, risk-history-kept-by-github
:::
```

## The template at the tooling's version, read from npm

**Context:** The explainer template and the rules of `lernapps check` (`docs/checks.md`) belong to other
repositories, and the assistant creates the app with `create` of the npm package `@lernapps/tooling`. **Decision:** At every
run the build asks the npm registry for the latest version of `@lernapps/tooling` (without a token), takes the exact version
of `@lernapps/app-templates` it depends on, unpacks that package for the template and checks with that tooling; it stops
when it cannot. This repository keeps no pin of its own. **Rejected:** a pin here, moved by hand; a copy of the template
or of the rules; a git commit as the pin, which an assistant behind a summarising fetch tool could not read.
**Consequences:** GitHub builds with the template version the creator's app was made from, and a new release of the
tooling reaches the next build at once (`risk-template-pin`). The rules cannot be loosened here.

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-pin-from-tooling-version
title: The template at the tooling's version, read from npm
status: accepted
addresses: con-pinned-sources, con-explainer-only, risk-template-pin
:::
```

## A plan and skills per phase for the assistant

**Context:** The assistant has a shell, and the tooling leads its assistants through a plan in phases. **Decision:**
The guide is a short start, the plan template and three skills of this repository (`concept-plan-and-phase-skills`);
the content skills and `create` are the tooling's. **Rejected:** a chat flow in one document; own copies of the
tooling's skills. **Consequences:** The assistant needs Node, git and the npm registry on the creator's computer. A new
release of the tooling's skills reaches the next practice app made.

```arc42
:::ignore W008 the day of the owner's decision is not recorded :::
:::decision
id: dec-plan-and-phase-skills
title: A plan and skills per phase for the assistant
status: accepted
addresses: qg-understandable, con-explainer-only, risk-content-unchecked
:::
```

## Local isolated playback and offline export

**Context.** Requiring a local development environment and a GitHub account creates a high barrier for parents and
teachers using everyday browser chats. **Decision.** Practice publishes a static no-`npx` agent bundle alongside a local
player (`concept-local-sandbox-player`) that applies the same intake and explainer checks in the browser, runs the
resulting app isolated from the platform origin without network access, and exports that same self-contained app for
offline use. **Rejected:** rendering untrusted content on the platform's own origin (`risk-shared-origin`); server-side
compilation (`con-static-pages`). **Consequences.** Casual users need neither local tools nor an account, and private
school-material derivations never leave their device. Public GitHub submission remains available as an optional path for
sharing or catalog review.

```arc42
:::decision
id: dec-local-sandbox-player
title: Local isolated playback and offline export
status: accepted
date: 2026-11-28
addresses: qg-understandable, qg-nothing-collected, qg-safe-input, con-static-pages, con-explainer-only, risk-shared-origin
:::
```

## Store original validated archives locally on the device

**Context.** Learners return to a practice app over several days before a test, while key-value browser storage is small
and shared with catalog apps on the same origin. **Decision.** `bb-local-player` keeps each validated original content
archive in dedicated local device storage and re-renders it with the current browser runtime when reopened.
**Rejected:** storing rendered app snapshots (larger and frozen at an older runtime version); sharing small key-value
storage with catalog apps. **Consequences.** Returning learners reopen saved apps with one click and receive runtime
updates automatically; browser eviction of site storage (`risk-browser-storage-eviction`) is mitigated by offline export
and archive download.

```arc42
:::decision
id: dec-local-archive-storage
title: Store original validated archives locally on the device
status: accepted
date: 2026-11-28
addresses: qg-nothing-collected, qg-quick, con-static-pages, risk-browser-storage-eviction
:::
```
