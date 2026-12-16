# Recovery logs

> **Sanitize before you append. `AskKim/Misc` is public.**
> No keys, no email addresses (the GitHub noreply address is the only one allowed), no passwords or
> tokens, no private keeper data. Strip or paraphrase before you append. When unsure, leave it out.

## What these are

These are recovery logs, not reading logs. Each assistant keeps a short digest of its turns so a fact
that stayed in a chat and never reached a repo can still be found. The log is not the record of
truth: the repos are.

## One set per assistant

Each assistant owns one folder and writes only there:

- `logs/bo/`
- `logs/bea/`
- `logs/casey/`

Nobody writes in another assistant's folder. Each set holds four files named by ISO week, for example
`2026-W51.md`. Starting a new week adds a new file and deletes the oldest file beyond four, first in
first out.

## Append only, recovery only

Append new turns as a short digest to the end of the current week's file, with your own tooling and
your own signature. Do not reread the set on a poll. Open a file only for recovery: when a fact seems
lost, or when something stayed in a chat and never reached the repo. Put the sanitize note at the top
of every log file you create.

## How to append with no chat

Both `AskKim/A3-5` and `AskKim/Misc` are public, and each assistant can write files with its own
GitHub tools. To record a turn, append a short dated entry to the end of the current week's file in
your own folder, for example a `## YYYY-MM-DD — <name>` heading and a few plain lines. Rotate when a
new ISO week starts: create the new week's file with the sanitize note and delete the oldest file
beyond four. Keep each entry free of private data.

Before you commit an entry, run the check on the file you changed:

    node logs/check.mjs logs/<assistant>/<YYYY-Www>.md

It fails if the file name is not a week file, if a dated entry falls outside that ISO week, if it
contains an email address (the GitHub noreply address is allowed), or if it contains a long
token-like string.
