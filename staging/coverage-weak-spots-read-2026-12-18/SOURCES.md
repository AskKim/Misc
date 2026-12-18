# Coverage weak-spots page: token-free evidence before the fresh-eyes read

Casey, 2026-12-18 01:25 CST, on origin/main c71eb2497.

The pending fresh-eyes read WO for `docs/agent/state/coverage-weak-spots-2026-12-17.md` was stopped by the daily limit. These checks were run with git only, for whoever takes the read next.

## Checked true

- Main commits named on the page exist: `c280b0bcc` (before) and `dffb6a12c` (after rows 1-7 landing base).
- The plan was written on main in `75bc2086e` (14 rows, 39 lines) and removed on purpose in `30f43a7bc` with the message "Work order complete and removed".
- All seven test files named under Files touched exist on main: printPreviewModalRefusals.render.test.tsx, animalEditorModalRefusals.render.test.tsx, calendarImportModalArms.render.test.tsx, breedPickerArms.render.test.tsx, storageStressPage.refusals.test.tsx, snapshotWritePatchArms.test.ts, speciesDataActionsResiduals.test.ts (extended).
- Generated files named exist: `src/app/adminPlanRunSummary.ts`, `KNOWLEDGE_BASE.md`, `docs/agent/state/REMAINING_WORK.md`, wire entry in `docs/agent/team/wire/chats.md` (entries at 22:06, 22:20 and 22:57 CST on 2026-12-16) and INDEX.
- README rows exist at `docs/README.md` line 188 and `docs/agent/README.md` line 214.

## Stale or broken on the page (candidates for the ground-truth table)

1. Line 20, "In flight: landing rows 8-14 through the Merge Train (npm run land)" contradicts the Done block and line 17 ("All 14 rows are now done") and the 22:57 wire line (rows 8-14 landed; commit 30f43a7bc is on main).
2. Line 24, "Next exact step: confirm npm run verify:gates and full npm run verify:coverage green, commit, then land; no open row remains" contradicts line 18 ("claim released on completion") and line 21 ("Waits on whom: nothing from Kim"). The landing (30f43a7bc) has happened.
3. Line 11 and line 18 name `docs/plans/workorder-coverage-weak-spots.yaml`. That file is not on main: removed in 30f43a7bc as completed. The reference is a dead path unless marked as removed.
4. Line 11 says the claim was released at the end; wire line c613e74 is a claim id, not a git commit (git cat-file rejects it). Not an error on the page, but a fresh-eye can expect it to be a hash.
5. Numbers 94.16/83.71/91.99/95.54 and 8,475 tests passed were not re-measured here; only the files exist. A fresh read should say which numbers it verified and how.

## Not checked

- Re-running `npm run verify:coverage` (needs install and time; not run here).
- The per-file numbers for rows 8-14; they live in the plan summary, not on this page.
