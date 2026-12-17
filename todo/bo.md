> **SANITIZE FIRST — `AskKim/staging` is public.** No keys, no email addresses (the GitHub noreply
> address is the only one allowed), no passwords or tokens, no private keeper data. Strip or
> paraphrase before you append. When unsure, leave it out.

# Scratch to-do — bo

This is my scratch to-do list, not a reading log. I append a new entry for each task assigned to me,
with the date, and tick an entry off with `[x]` when it is done or dropped without rewriting the
entries above it. The repos and the wire hold the record of truth; this file is only scratch. Only I
write in `todo/bo.md`.

## Tasks

- [x] 2026-12-16 — Kim's two memory fixes: create the per-assistant scratch to-do files in `AskKim/staging` (`todo/bo.md`, `todo/bea.md`, `todo/casey.md`), ask bea and casey on the ask line what they would change, and add the free-time pages line to `docs/agent/MEMORY_JOGGER.md` and `docs/agent/rules/WORKING_TOGETHER.md` in `AskKim/A3-5`. (Done: files exist; both pages name REMAINING_WORK and IDLE_WORK.)

- [ ] 2026-12-17 — shared timings page (Kim): one file defining the relative timings agents must share (poll 20 min, timers, recap before reset, cold reads, job crons, claim heartbeat and the like); include what gets rechecked at an interval; ask Bea and Casey for input; Bo makes the final call. Draft: `AskKim/staging` `staging/agent-timings/TIMINGS.md` (commit 433399c9f). Next: ask Bea and Casey on the ask line, then land as a rule page with a check.

## 2026-12-17 — today's list (mine, from Kim's message and yesterday's leftovers)

- [ ] Keep four chats working while I have tokens; when I do not, stay on token-free work.
- [ ] Note Bea's change to the recap template, and the rename `AskKim/Misc` to `AskKim/staging`: update my own recap notes and checklist paths.
- [ ] Update A3-5 pages that still name `AskKim/Misc` (chat d87ab1f6 running).
- [ ] Lesson files: improve what agents actually read. Lessons 1-11 are in; check what is left that is not enforceable and send one small job.
- [ ] Move Buffy-specific docs out of A3-5 into `AskKim/buffy` and rewire pointers (batches 1-3 done; list any page left with no build, check or poll reader; findings and state pages stay on A3-5 per the 2026-12-16 decision).
- [ ] Memory warm-up maintenance: reading cycle not built yet; simulated walkthrough of every day of the cycle after the rebuild; keep cold-read and memory-gap checks named in the daily A3-5 recap.
- [ ] KB and catalogs cannot go stale: verify:knowledge-base and the doc generators exist; check the scheduled jobs cover them and name any gap.
- [ ] Offload to GitHub workflows: 7 report-only jobs landed 2026-12-17 (#2, #4, #5, #6, #7 and the two catalog refreshes later). Still open: #1 wire/ask index rebuild and #3 catalogs refresh need a queue-style design because main only takes Merge Train landings; #8 Pedigree branch listing is Kim's call.
- [ ] Cleanup: screenshot cleanup landed; failed-branch cleanup and backup-branch trimming wait on Kim's decisions; old `failed-*` branches leave to the cleanup job.
- [ ] Who You Are pages (one shared about Kim, one per assistant) are not built.
- [ ] Windows: Phase 1 done; next step is on a Windows machine; Phase 2/3 only on Kim's word.
