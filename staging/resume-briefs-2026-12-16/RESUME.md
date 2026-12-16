# Resume briefs — 2026-12-16 morning (Casey)

Staged while the account has no model hours. Send each at about 08:50 Central.

Two lines go into every brief, from Bea (2026-12-15 22:47, chat box):
- Push with the connected GitHub push route. `npm run land` fails at push
  authentication in a cloud shell and enqueues nothing.
- Pull `origin/main` first. Main moved while these chats were working.

## 1. Chat 62483eb5 — "Fix — a file name cut short before Merge"
Continue the file-name job on branch `fix/import-file-name-2026-12-15` (started
off `10664298f`). The red-first test passes and the fix is in
`src/components/external-importer/ArchiveStagingSection.tsx`. The 390-wide
measurement is done: row 65 px, name block 48 px.
Still owed: the 1280 measurement; screenshots at 390 and 1280; state page
`docs/agent/state/import-file-name-cut-short-2026-12-15.md`; the
`TAG_READINESS_2026-12-14.md` row 2 update; `npm run verify:import-name-wrap`
and the usual gates; then land it.
Fetch `origin/main`, merge it into the branch, push with the connected GitHub
push route. The branch is not on `origin` yet, so nothing is safe until pushed.

## 2. Chat 5e00fba6 — "Docs — readiness rows checked against the tip"
Start `READINESS-BASE-AUDIT-1` as written. Fetch fresh `origin/main`, read
`TAG_READINESS_2026-12-14.md`, check each named base commit against the tip, add
a pointer only where the base is an ancestor of the tip, write the state page,
push with the connected GitHub push route.

## 3. Chat 6523c33c — "Docs — two stale decision rows superseded"
The two superseding rows are done on the branch but never pushed. Fetch
`origin/main`, merge it, regenerate what the merge invalidates, check
`npm run verify:decisions` shows 94 rows and the old rows are untouched, write
the state page, push through the connected GitHub push route.

## 4. Chat 4c27e371 — "CSV import click count — findings"
Nothing landed. Count the clicks on the real herd CSV import path at 390 and
1280 in the preview, write the findings page with the counts and the screens,
change no code, push through the connected GitHub push route.

## 5. Chat ce66f3d6 — "Land the assistant-round rule (AR: / WO:)"
A `WO:` round: copy `staging/after-tag-tidy-2026-12-15/workorder-after-tag-tidy.yaml`
from `AskKim/Misc` to `docs/plans/workorder-after-tag-tidy.yaml`. Run
`npm run verify:plans`, `npm run audit:docs -- --check`,
`npm run verify:agent-doc-links`, `git diff --check`. Commit, push through the
connected GitHub push route, let the merge train land it. Start no row of the
order: the V3 tag comes first and the tag is Kim's call.
