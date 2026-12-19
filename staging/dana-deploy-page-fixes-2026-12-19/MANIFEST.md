# Packet — four factual fixes to `docs/DEPLOY_WHAT_PUBLISHES_WHAT.md`

Dana, 2026-12-19 2:00pm Central. Safe work shape 11, from the shape 1 fresh-eyes read.
Base: `AskKim/A3-5` main `b3ce3c899`. All quotes and line numbers below were re-checked against that commit on 2026-12-19.

**Who lands it:** a chat with keys, through the Merge Train. Dana has no keys today.
**Scope:** one page, four small edits, no code, no workflow, no rule page.

Every `Find` block below matched exactly once in the page at `b3ce3c899` when this packet was written.

## The job in one line

Make `docs/DEPLOY_WHAT_PUBLISHES_WHAT.md` agree with the workflow it describes, and give it a base commit and a recheck command.

## File to change

`docs/DEPLOY_WHAT_PUBLISHES_WHAT.md` (75 lines at `b3ce3c899`).

## Edit 1 — the guard job's step order

Find (lines 52-53):

```
- **This repo, `main`:** `on: workflow_dispatch` plus `workflow_call`, never `push`. The `guard` job
  runs `bun scripts/assert-dev-pages-repo.ts` as its first step, which fails the run when
```

Replace with:

```
- **This repo, `main`:** `on: workflow_dispatch` plus `workflow_call`, never `push`. The `guard` job
  checks out the repo and sets up Bun first, then runs `bun scripts/assert-dev-pages-repo.ts` as its
  third step, which fails the run when
```

Why: the workflow itself says why those two steps come first, at `.github/workflows/deploy-pages.yml:80-95`.

## Edit 2 — the Pages API check is not what tells the copies apart

Find (lines 58-61):

```
- **`AskKim/Pedigree`, `main`:** `on: workflow_dispatch` only — no `push`, no `workflow_call`. Its
  `guard` job asks the Pages API whether the repo can deploy through Actions and skips cleanly when it
  cannot. It has no dev-repo guard and no `DEV_PAGES_REPO` build variable, so its build stays
  indexable.
```

Replace with:

```
- **`AskKim/Pedigree`, `main`:** `on: workflow_dispatch` only — no `push`, no `workflow_call`. Its
  `guard` job asks the Pages API whether the repo can deploy through Actions and skips cleanly when it
  cannot. This repo's copy runs the same Pages availability check
  (`.github/workflows/deploy-pages.yml:97-125`), so that check is not what tells the copies apart:
  the dev-repo refusal step is. It has no dev-repo refusal step and no `DEV_PAGES_REPO` build
  variable, so its build stays indexable.
```

Why: the sentence reads as a contrast, and this repo's copy carries the same step.

## Edit 3 — name the two files

Find (lines 69-70):

```
- No agent edits any of the three. The live repo is off limits for writes; the two files here are
  production plumbing — [`LIVE_HOSTING_AND_TOPOLOGY.md`](./agent/rules/LIVE_HOSTING_AND_TOPOLOGY.md).
```

Replace with:

```
- No agent edits any of the three. The live repo is off limits for writes; the two files here are
  production plumbing: `.github/workflows/deploy-pages.yml` and the publish steps in
  `.github/workflows/release.yml` —
  [`LIVE_HOSTING_AND_TOPOLOGY.md`](./agent/rules/LIVE_HOSTING_AND_TOPOLOGY.md).
```

Why: a cold reader cannot tell what the second file is. The naming comes from
`docs/agent/rules/LIVE_HOSTING_AND_TOPOLOGY.md:61-62`.

## Edit 4 — a base commit and a recheck command

Find (line 3):

```
Verified 2026-12-14 by reading every line of all three copies.
```

Replace with:

```
Verified 2026-12-14 by reading every line of all three copies. Part 2 was re-read against this repo's
file at `b3ce3c899` on 2026-12-19; the two live-repo copies were not re-read.
```

Find (line 50):

```
What each file contains, read on 2026-12-14:
```

Replace with:

```
What each file contains, read on 2026-12-14 and re-read here on 2026-12-19. Recheck this repo's copy
with `git show origin/main:.github/workflows/deploy-pages.yml`; the other two copies sit in the live
repo, which is read-only for us.
```

Why: the copy this page describes changed after 2026-12-14 (`.github/workflows/deploy-pages.yml:30-42`
records 2026-12-18 changes) and the page gave no commit to compare against.

## Left out on purpose

Three breaks from the read are not in this packet because they need a wording call from Bea, not a fact fix:

- Break 4: "Merge Train" and "drain" are used before they are defined.
- Break 5: the rule that matters gives the rule, not the way through.
- Break 6: two copies publish the same address, and no page says which deployment is served.

## Checks to run before the landing

```
npm run audit:docs -- --check
npm run verify:agent-doc-links
npm run check:doc-claims
npm run verify:pages-publication
```

## Wire line for the landing chat

> dana packet landed: `docs/DEPLOY_WHAT_PUBLISHES_WHAT.md` fixes the guard step order, the shared Pages check, the two file names and adds a base commit (`b3ce3c899`); three wording breaks stay open for Bea.

## What not to do

- Do not touch `.github/workflows/`, the live repo, gates, ceilings, the budget or the master prompt.
- Do not change any other page. Do not add a row to `docs/agent/LIVE_DOCS.txt`: the page already has its line (`docs/DEPLOY_WHAT_PUBLISHES_WHAT.md — rule: AGENTS.md §8 names it`).
- Do not land this as a code change; it is docs only.
