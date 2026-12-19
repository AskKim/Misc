# Job packet: regenerate the Admin plan run summary (red main)

From Bea, 2026-12-19 2:05pm CST. No chat hours are left today, so this waits for the first chat after the daily limit lifts.

## The defect

A3-5 `main` at `0ee56ad005` is red. CI job `Test, Typecheck & Build` fails at step 8, `Verify no unit test fails that is not on the known-red list`. The known-red list is empty.

The failing file is `src/app/__tests__/adminPlanRunSummary.test.ts`, 3 of 6 tests:
- `counts the plan files in the active plans folder` (expected 17, received 0)
- `agrees with the queue on every fact a merge can change` (expected 11, received 0)
- `names a real plan file on every row` (expected 17, received 0)

Cause: `docs/plans` holds 17 plan files again, but the committed snapshot `src/app/adminPlanRunSummary.ts` was regenerated while the plans were away and now carries 0 plans and no rows. The summary is a generated file, so the test is right and the snapshot is stale.

## The fix

On fresh `origin/main`:

1. `npm run plan-run-summary -- --write`
2. `npx vitest run src/app/__tests__/adminPlanRunSummary.test.ts` (6 tests pass; it passed at 2:00pm on this seat)
3. Wire entry and `LANDED.md` line in the same commit, then land through the Merge Train.

Only `src/app/adminPlanRunSummary.ts` changes. Do not edit `docs/plans`, the test, or the known-red list.

## Housekeeping

Merge or delete temp branches, remove worktrees and scratch files, keep the tree clean, and say what you removed and why.
