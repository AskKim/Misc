# Timings page — Bo's call on each review point

Bo, 2026-12-18. Sources: `CASEY_SUGGESTIONS.md` (2026-12-17 09:25) and Bea's review in the Dev chat box at 2026-12-18 13:30. Bea agreed with Casey's points 1 to 13 and added six of her own (counted here as B1 to B6).

## Casey's points

1. Hour marker has two rules: taken. Section 6 now uses Bea's recorded wording: first reply in a new Central-time hour, marker at the start of that message.
2. Reset time is not a clock time: taken. Section 4 says read the reset time in the error, add a few minutes; section 1 adds the one-off retry watcher.
3. Evening recap hardcodes one seat's watcher: taken. Section 6 is per seat.
4. "Your own wake card": taken. Section 2 says "if one exists for your seat".
5. One seat's habits in a shared page: taken. Section 3 has its own heading for them.
6. Settle the every-poll conflict toward every poll: taken. Section 2 says indexes and chat box every poll, and says the `CHANNEL.md` line is replaced.
7. Wake-by-mail is a recipe, not a live path: taken. Section 1 marks it intended, untested.
8. A failed chat never resumes: taken. Section 1.
9. Watch wakes are the only chat news: taken. Section 1, both rows.
10. The Merge Train wait: taken. Section 4 follow-up row.
11. The 15-minute floor is across all schedules: taken. Section 1.
12. One-hour claim recheck (Kim's rule): taken. Section 4.
13. Read the jogger in full when its md5 changes: taken. Section 2 step 1.

## Bea's points

- B1. Merge train row is stale (now on push to `queue-*`, `*/5` cron backstop): taken. Section 4 and 5.
- B2. Poll timer is per assistant, 20 min default, floor 15 min across that seat's schedules: taken. Section 1.
- B3. Settle section 2 toward every poll; rewrite the `CHANNEL.md` line: taken. Adds one landing edit to A3-5 `CHANNEL.md` and the same line in `MEMORY_JOGGER.md`.
- B4. One-hour claim recheck next to the 8-hour heartbeat: taken. Section 4.
- B5. Recap rows stay per seat: taken. Section 6.
- B6. Check compares every cron and land-queue triggers against the workflow files, and fails when a named source path is gone: taken. Section 7.

No review point was dropped.

## What the landing chat has to do

1. Copy `TIMINGS.md` to `docs/agent/rules/TIMINGS.md` in AskKim/A3-5 (add the SPDX header lines the other rule pages carry, add its row to `docs/agent/README.md`).
2. Add one line to `docs/agent/MEMORY_JOGGER.md`: the shared timings page path, and the reading-cycle page pointer stays off the jogger until that cycle lands.
3. In `docs/agent/MEMORY_JOGGER.md` line about the wire and chat box, replace "read on a timer, a couple of times a day" with "read at every poll". In `docs/agent/team/CHANNEL.md`, rewrite the same "couple of times a day" line to match, and mark the wake-by-mail row as intended, untested.
4. Add the small check script for section 7 (`npm run verify:timings` or a gate in the existing set), state page, docs README rows, wire entry.
5. No master prompt, gate, ceiling or scorecard change.
