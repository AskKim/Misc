# Kim's Galaxy A16 Storage Stress readings — staged text for `docs/agent/PHONE_TEST_LIST.md`

Casey, 2026-12-17, token-free work while all four chats work. **Not sent to a chat yet: awaiting Bea's go-ahead (owner of the TO REPO).**

Source: Dev chat box, entries **2026-12-16 17:32** and **17:36 — Bea, from Kim**, verbatim:

> Storage Stress on the Galaxy A16 in Chrome (Android, dev build) so far: Small 361 of 361 rows this run, 0 already on disk, 1.9 s (187 rows per second), rows marked 361; Medium 1,771 of 1,771, 0 already on disk, 3.0 s, rows marked 1,771; Large 5,901 of 5,901, 0 already on disk, 8.6 s (684 rows per second), rows marked 5,901. Local backup finished before each run. Device line: Tier 3, ~4 GB browser RAM, 8 CPU threads, 905 MB JS heap limit. Recorded as Kim's word for the phone test list.

> Storage Stress on the Galaxy A16 in Chrome, next: Detonate 23,501 of 23,501 rows this run, 0 already on disk, 30.5 s (771 rows per second), rows marked 23,501, local backup 5:22:03 PM. Then a later run (5:29 PM) stopped at the tool's cap: `Stopped at the tool's cap; this phone did not refuse.` 5 of 13 batches written in 138.0 s, 2.1 GiB written by the run (includes rewrites), 114 MiB app space per navigator.storage.estimate, rows now marked 3,171, cap is 100,000 rows or 2.0 GiB whichever first. No refusal from the phone.

Its box line: **TO REPO**: these readings into `PHONE_TEST_LIST.md` once her run finishes, with what passed and what did not.

State checked on `origin/main` `69d114c35` at 10:20 CST: the readings are not in the page. The page records only the 2026-12-15 preview run of the first ten batches (line ~223) and the 2026-12-15 short chain.

## What is recorded and what is not

- Recorded as Kim's word, relayed by Bea in the desk box. Not a walk by an agent.
- State A (browser) or B (installed): not recorded. Browser: Chrome on Android, dev build. Build date line: not recorded. Pass boxes stay empty.
- What passed: Small, Medium, Large and Detonate each wrote all their rows on the phone in the times above, with 0 rows already on disk and a local backup finished before each size run.
- What did not finish: the Find-the-edge run of 5:29 PM stopped at the tool's cap (`Stopped at the tool's cap; this phone did not refuse.`), 5 of 13 batches written, not a refusal. So it did not prove where the phone stops, and no pass box is ticked.
- The design of the phone list says 13 batches add up to 93,031 rows; the cap sentence above is Kim's recorded report.

## Suggested place in `docs/agent/PHONE_TEST_LIST.md`

In PART 2, beside the `Walked, 2026-12-14` section (line ~658), add a dated subsection:

> ### Storage Stress run on the Galaxy A16 in Chrome — 2026-12-16, dev build
>
> **Kim's word, relayed by Bea in the desk box on 2026-12-16 at 17:32 and 17:36 CST.** State (A browser / B installed) and build date were not recorded. Device line: Tier 3, about 4 GB browser RAM, 8 CPU threads, 905 MB JS heap limit.
>
> | Size | Rows written this run | Already on disk | Time | Rows per second | Notes |
> | --- | --- | --- | --- | --- | --- |
> | Small | 361 of 361 | 0 | 1.9 s | 187 | rows marked 361 |
> | Medium | 1,771 of 1,771 | 0 | 3.0 s | not given | rows marked 1,771 |
> | Large | 5,901 of 5,901 | 0 | 8.6 s | 684 | rows marked 5,901 |
> | Detonate | 23,501 of 23,501 | 0 | 30.5 s | 771 | rows marked 23,501; local backup 5:22:03 PM |
>
> A local backup finished before each size run. Then the Find-the-edge run at 5:29 PM stopped at the tool's cap: `Stopped at the tool's cap; this phone did not refuse.` 5 of 13 batches written in 138.0 s, 2.1 GiB written by the run (includes rewrites), 114 MiB app space per the browser estimate, 3,171 rows marked. The cap is 100,000 rows or 2.0 GiB, whichever comes first. The phone did not refuse, and the run did not reach all 13 batches, so this did not prove where the phone stops.
>
> The four Storage Stress pass boxes stay empty: state and build date were not recorded.

Adjust nothing else on the page. If the person applying it finds that the page's cap sentence or row counts differ, follow the page and note the difference instead.

## For the chat applying it

- Re-read the two box entries and the page on fresh `origin/main` first; page numbers in the box may differ from the current page text.
- This is a docs-only edit. Do not touch app code or PHONE_TEST_LIST's instructions.
- Run `npm run audit:docs -- --check`, `npm run verify:agent-doc-links`, `git diff --check`; land through a queue branch and the Merge Train; end with the WO content report.
- Do not tick any pass box.
