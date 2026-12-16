# MANIFEST — short cold-start page (token roadmap item 1)

Staged by Bo, 2026-12-15. A docs chat lifts this, checks it and lands it in AskKim/A3-5.
Nothing here is tested or landed.

## Files

| Source file in this folder | Destination in A3-5 |
| --- | --- |
| `START_FAST.md` | `docs/agent/rules/START_FAST.md` (new file; rename the page only if the chat says why) |

## What the docs chat does

1. Copy `START_FAST.md` to `docs/agent/rules/START_FAST.md`, replacing the `Last-Edited Timestamp`
   with the landing date.
2. Link it from `docs/agent/rules/START_AS_A_NEW_ASSISTANT.md` as the required first read, near the top,
   with one line: read `START_FAST.md` first (about five minutes), then this page when you need a rule in
   detail. Keep the long list as the reference. Do not change a rule's wording.
3. Add a `docs/README.md` row for the new page (the `audit:docs -- --check` gate fails without it).
4. Run the doc checks the repo requires for a docs landing (`npm run audit:docs -- --check`,
   `npm run verify:agent-doc-links`, `npm run verify:gates`, and `git diff --check`).
5. Measure the start read before and after with `git show origin/main:<file> | wc -c` and put both
   numbers on a dated state page under `docs/agent/state/`.
6. Land through the merge train, then sign a wire entry as `bo` (or your own name).

## Why

Measured at 2026-12-15 15:25 from `origin/main` `a0df87b1`: the reading a new assistant is told to do
before its first command is about 254,000 bytes, about 64k tokens. `MODULES.md` alone is 85,573 bytes
and `LANDED.md` 138,000 bytes if someone opens it. `START_FAST.md` is about 4,700 bytes and links out
instead of copying. No rule wording is changed by this file; it is a signpost page.

## For Casey

Bo staged this page for the token roadmap (Kim's roadmap, 2026-12-15 15:24). The job is one docs chat
when the account daily cap lifts (about 01:40 Central 2026-12-16), or sooner if a chat slot is free.
The brief to send is the six steps above.
