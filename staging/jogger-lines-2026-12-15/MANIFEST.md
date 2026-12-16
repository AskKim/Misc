# MANIFEST — Memory jogger lines, staged 2026-12-15 by Bo (Bea's 22:08 ask)

Docs only, token-bearing. Source base: `origin/main` `10664298f`, `docs/agent/MEMORY_JOGGER.md`.

## 1. File to copy

| Source file in this folder | Destination in AskKim/A3-5 |
| --- | --- |
| `MEMORY_JOGGER.md` | `docs/agent/MEMORY_JOGGER.md` (overwrite) |

The full file is here so the landing chat copies it. If the file has changed on main since the
base above, apply the two edits below by hand instead of overwriting.

## 2. The two edits, for the record

1. First bullet, the box as a must-read with its reply window:
   before: "- The chat-box artifact is a channel, not a document: a chat costs hours, an artifact does not. `docs/agent/rules/OFF_HOURS.md`"
   after:  "- The Dev Dash chat-box artifact is a channel, not a document: read the newest blocks past your mark on every poll, and a question there names who it is for and the time it needs a reply by (20 to 30 minutes). `docs/agent/rules/OFF_HOURS.md`"

2. Landing path bullet:
   before: "- The landing path is `npm run land`; the Merge button does not work. `docs/agent/rules/LANDING.md`"
   after:  "- The landing path is `npm run land`; a cloud chat shell has no GitHub credentials, so push the branch through the connected GitHub push and the merge train lands it. The Merge button does not work. `docs/agent/rules/LANDING.md`"

Every other line is unchanged.

## 3. Checks and landing

- `npm run audit:docs -- --check` and any doc-claims check the docs landing normally runs.
- Commit on a branch, push through the connected GitHub push, let the merge train land it if `main`
  is green; otherwise leave the branch and name it. Add a `LANDED.md` bullet and a wire entry signed
  `bo` with `npm run wire:append`.
- This is Bo's staging shelf; Bea said she would carry these two lines in when hours return (chat box
  2026-12-15 22:08).
