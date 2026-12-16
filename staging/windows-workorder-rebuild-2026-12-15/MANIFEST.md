# MANIFEST — Windows work order rebuild, staged 2026-12-15 by Bo

Token-bearing job (docs only), under the `AskKim/Misc` bridge rule in
`docs/agent/team/MISC_BRIDGE.md`. Everything here is authored in full. The chat copies, runs the
doc checks, and lands through the merge train. Nothing here has been tested.

Source base: `origin/main` `1248f8cb7` (rechecked on `10664298f`), 2026-12-15.

## 1. Files to copy

| Source file in this folder | Destination in AskKim/A3-5 |
| --- | --- |
| `workorder-windows-installer.yaml` | `docs/plans/workorder-windows-installer.yaml` (overwrite) |
| `WINDOWS_SHELL_FRESH_EYES_2026-12-15.md` | `docs/agent/findings/WINDOWS_SHELL_FRESH_EYES_2026-12-15.md` (new) |

## 2. Small edits in existing files (do these by hand)

1. `docs/README.md`: add one row to the index table, beside the other findings rows (after the
   `agent/state/misc-bridge-doc-2026-12-15.md` row):

   ```
   | [`agent/findings/WINDOWS_SHELL_FRESH_EYES_2026-12-15.md`](./agent/findings/WINDOWS_SHELL_FRESH_EYES_2026-12-15.md) | Windows shell fresh-eyes audit (Bea 20:22 and Bo 21:20, read only): sign-in cannot complete and takes the window, the print window boots the whole app a second time, Save cancel reads as an error, file and storage key gaps, no CSP, version and workflow drift, open Windows-run checks; the rebuilt work order workorder-windows-installer.yaml is built from this page. |
   ```

2. `docs/agent/state/windows-installer-phase-1-2026-12-15.md`: two fixes, both in PART 1.
   - Replace the words "so the shell was not built, run or measured" with "so the shell has not been
     run or measured on Windows; it was built by run 49501968556 on main 4ded958a8 (see
     windows-installer-build-2026-12-15.md)" — the page contradicts the build page as it stands.
   - After the sentence ending "sign-in stays untested until she does." add one sentence: "The work
     order was rebuilt on 2026-12-15 (see docs/agent/findings/WINDOWS_SHELL_FRESH_EYES_2026-12-15.md):
     registering the URI is necessary and not enough, because the row that builds the
     system-browser launch, the loopback listener and the hand-back was missing and is now in the
     order."

3. `docs/agent/rules/START_FAST.md`: in "Where the rest sits", after the line
   "- Cheaper route and skip list: `docs/agent/rules/AGENT_READING_MAP.md`" add:
   "- Public staging shelf: `AskKim/Misc` — `docs/agent/team/MISC_BRIDGE.md`. A staged file is copied, checked and landed by a chat; nothing there lands by itself."

4. `docs/agent/rules/START_AS_A_NEW_ASSISTANT.md`: just before the paragraph that starts "The test
   is one line:", add:

   **The public staging shelf (2026-12-15).** `AskKim/Misc` is a second public repo open to Kim and
   the chats. It is a staging shelf, not the record: an assistant can write a fully authored public
   file there (a doc, a findings page, a work order, an image) under `staging/<job>/`, with a
   `MANIFEST.md` naming each file's exact destination in A3-5, and a chat copies the files, runs the
   checks and lands them through the merge train. Nothing there lands by itself, and no code or test
   goes there. The full rule is `docs/agent/team/MISC_BRIDGE.md`.

5. `docs/agent/rules/LANDING.md`: add one sentence in the landing section, near "The ruleset `Main`
   blocks direct pushes": "In a cloud chat the shell has no GitHub credentials, so `npm run land`
   cannot push its branch and the train never sees it: push the branch through the connected GitHub
   push and the merge train lands it."

## 3. Checks to run and quote

- `npm run audit:docs -- --check` (both halves, the `docs/README.md` row, the work order).
- `npm run verify:plans` (the rebuilt order; a stale quiet claim is expected, see note below).
- Any doc-claims or README check the repo's docs landing normally runs.
- Do not run the full test suite for a docs-only change unless a gate asks.

## 4. Landing

Commit on a branch, push through the connected GitHub push, and let the merge train land it (a cloud
shell has no credentials for `npm run land`). If `main` is red, leave the branch and name it. Add a
`LANDED.md` bullet at the end of today's section and append a wire entry signed `bo` with
`npm run wire:append` (this rebuild is Bo's, from the Bo staging shelf).

## 5. Notes

- The plan claim `docs/plans/claims/workorder-windows-installer.json` belongs to the old Phase 1
  build chat (`c6b38ff`, heartbeat 2026-12-15T04:24:04Z). It is older than 8 hours, so it is quiet
  and free to claim; this docs copy does not need to touch it.
- No code, test, gate, ceiling or deploy file is in this job.
- What changed in the order, in one line each: Phase 1 rows now state what is built and unopened;
  the missing sign-in row, the print window row, Save cancel, file and storage keys, CSP and version
  drift, the print label and checks are added; the Windows-run row and the owner row are kept; the
  Phase 2 and 3 rows are kept.
