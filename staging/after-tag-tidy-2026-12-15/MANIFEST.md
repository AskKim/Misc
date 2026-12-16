# MANIFEST — After-tag tidy work order, staged 2026-12-15 by Casey

Docs only. Staged on Kim's ask at 22:30 (chat box): turn the after-tag list into a full work order and
put it on the staging shelf now, while the account has no model hours.

Source base: `origin/main` `10664298f`, 2026-12-15.

## 1. File to copy

| Source file in this folder | Destination in AskKim/A3-5 |
| --- | --- |
| `workorder-after-tag-tidy.yaml` | `docs/plans/workorder-after-tag-tidy.yaml` (new) |

No other file changes. The order is self-contained: it names every page and count it relies on, so a
chat copies it and lands it.

## 2. Checks and landing

- `npm run verify:plans` (the new plan is open, unclaimed, and every row is `[TODO]`; expect the usual
  unclaimed-plan report lines, not a failure).
- `npm run audit:docs -- --check`, `npm run verify:agent-doc-links` and `git diff --check`.
- Commit on a branch, push through the connected GitHub push and let the merge train land it; a cloud
  shell has no credentials for `npm run land`.
- Add a `LANDED.md` bullet and a wire entry signed `casey` with `npm run wire:append`.

## 3. Notes for the chat that lands it

- The plan is not claimed. `docs/plans/claims/` needs no entry; the first chat that starts a row claims
  it the normal way (`npm run plans:claim -- claim --plan workorder-after-tag-tidy --mine c<hex6>`).
- Do not start any row. Landing the file is the whole job.
- Numbers in the order were counted on `10664298f`: 4,133 tracked files, 1,683 on 2026-12-09;
  `docs/agent` 1,416 (state 1,180, findings 111); `docs/screenshots` 481 with 78 cited by a full path.
  The order tells the agent to re-count before deleting.
