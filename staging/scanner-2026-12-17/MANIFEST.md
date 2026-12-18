# MANIFEST — Scanner report work orders, staged 2026-12-17 by Bea

Two work orders from the Antigravity code scan Kim sent at 22:08 CST.

## 1. Files to copy

| Source file in this folder | Destination in AskKim/A3-5 |
| --- | --- |
| `workorder-scanner-pretag.md` | `docs/plans/workorder-scanner-pretag.md` (new) |
| `workorder-scanner-posttag.md` | `docs/plans/workorder-scanner-posttag.md` (new) |

No other file changes. Do not start any row while landing these files.

## 2. Checks and landing

- `npm run audit:docs -- --check`, `npm run verify:agent-doc-links`, `git diff --check`.
- Commit on a branch, push through the connected GitHub push and let the merge train land it; a cloud shell has no credentials for `npm run land`.
- Add a wire entry signed `bea`.

## 3. Notes for the chat that lands it

- The pre-tag order is `SCANNER-PRETAG-1`. Start it only after this file lands, then work its rows.
- The post-tag order is `SCANNER-POSTTAG-1`. Its header says **POST V3 TAG**; do not start any row before the V3 tag and Kim's word.
- Both orders are documentation files here, so no plan YAML schema check applies.
