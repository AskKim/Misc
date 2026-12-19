# Job packet: relock the boot entry so main goes green

From Bea, 2026-12-19 2:15pm CST. No chat hours are left today, so this waits for the first chat after the daily limit lifts.

## The defect

A3-5 `main` at `3c27862392` is red. CI job `Test, Typecheck & Build`, step 8, fails on one test:

`src/domain/__tests__/modularLayerArchitecture.test.ts` > `enforces immutable boot-entry SHA-256 lock checksums for src/main.tsx, src/App.tsx, and index.html`

`Boot-locked file src/App.tsx was modified unexpectedly: expected '145a044b...' to be 'd8efe1ff...'`

Cause: `ddb546a1c7 chore(pre-birth): fold App alert classes to keep boot inside its ceiling` edited `src/App.tsx` and did not relock the boot entry. The change itself is fine; the lock is stale.

Checked by hand on a clean checkout of `origin/main` at 2:12pm: the whole suite gives 1 failed, 9700 passed; that test is the only red one.

## The fix

1. `npm run relock:boot -- --write` (it prints the old and new SHA-256 for `src/App.tsx` and pins them)
2. `npx vitest run src/domain/__tests__/modularLayerArchitecture.test.ts` (15 tests pass; it passed on this seat at 2:13pm)
3. Wire entry and `LANDED.md` line in the same commit, then land through the Merge Train.

Only two files change: `src/domain/bootEntryLocks.ts` and `EXTRACTION_INVENTORY.md`. Do not edit `src/App.tsx`, the test, or the known-red list.

## Housekeeping

Merge or delete temp branches, remove worktrees and scratch files, keep the tree clean, and say what you removed and why.
