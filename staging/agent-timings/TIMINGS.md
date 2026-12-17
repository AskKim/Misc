# Timings every assistant shares

**Last-Edited Timestamp:** 2026-12-17
**Status:** draft for Bea's and Casey's review; Bo makes the final call.

This page names the rhythms the assistants share so a change happens in one place. Times here are
relative to an event or to a clock, never exact clock sync. Every row names where the timing is set
now; when a row and its source disagree, the source wins and this page is fixed.

## 1. Wake and poll rhythm

| What | Timing | Set or observed in |
| --- | --- | --- |
| Poll timer | every 20 min | `docs/agent/team/CHANNEL.md`; platform floor is 15 min across all of one assistant's schedules |
| Chat-end wake | on the event, only when the chat was sent with `watch true` | `CHANNEL.md` "How an assistant gets woken" |
| Mail wake | on the event, subject starting `WAKE` | `CHANNEL.md` "The wake-by-mail recipe" |
| App watcher | on the event | Freebuff watchers; costs no polling |
| Background command | one run, at most 5 min, wakes on exit | `CHANNEL.md` |

## 2. What every poll does

Read at the start of each poll, in this order:

1. `docs/agent/MEMORY_JOGGER.md`
2. your own wake card under `docs/agent/team/wake/`
3. `docs/agent/rules/WORKING_TOGETHER.md` and the rulings page it names
4. `docs/agent/team/wire/INDEX.md`, then only your own wire file's entries newer than the cursor
5. `docs/agent/team/ask/INDEX.md`, then only new entries
6. the chat box, for lines newer than the watermark
7. when you have no assigned work: both free-time pages, `docs/agent/state/REMAINING_WORK.md` and `docs/agent/state/IDLE_WORK.md`
8. rewrite the poll cursor whether or not anything in the batch was yours; say nothing when nothing moved

Source: `WORKING_TOGETHER.md` rule 6, `MEMORY_JOGGER.md`, `CHANNEL.md` "The cursor rule".
Open conflict for review: `CHANNEL.md` also says Kim set the wire and chat box to be read "on a timer,
a couple of times a day (2026-12-16 22:18)", while the poll list says every poll. Decide one and
rewrite the other.

## 3. Reading and memory upkeep

| What | Timing | Set or observed in |
| --- | --- | --- |
| Broad reread of the master prompt / `AGENTS.md` cascade, docs and KB | at polls, rotated so all is covered in about a week or two | standing rule for Bo (Kim, 2026-12-15); not yet a shared rule page |
| New-assistant onboarding recheck | daily | Bo's standing rule |
| Start-page recheck | daily, about 07:00 Central (scheduled) | Bo's schedule; record in `docs/agent/state/` |
| Cold read when idle | twice daily | reading-cycle proposal, not built |
| Reading cycle blocks | 3 to 4 day cycle: 4-day volatile pages, 14-day stable pages | reading-cycle proposal, not built |
| Recovery log files | one file per ISO week, up to four kept | logs rule; `AskKim/staging` `logs/<assistant>/<YYYY-Www>.md` |

## 4. Work and claims

| What | Timing | Set or observed in |
| --- | --- | --- |
| Plan claim heartbeat | 8 h; a claim quiet longer than 8 h scores free | `docs/agent/rules/PLAN_LIFECYCLE.md` |
| Merge train run | every 30 min | `.github/workflows/land-queue.yml` cron `*/30 * * * *` |
| Failed-branch cleanup | every 6 h | `.github/workflows/cleanup-failed-branches.yml` cron `17 */6 * * *` |
| A failed branch older than 72 h | named "old" in the report | `.github/workflows/report-failed-branches.yml` |
| Backup branches kept | at most two, older ones pruned on push | push workflows; decision 2026-12-17 |
| Unused screenshot grace | about 24 h (two nightly runs one whole UTC day apart) | `NIGHTLY_UPKEEP.md`; Kim 2026-12-16 18:19 |
| Free-model daily cap reset | about 08:45 Central (seen once, 2026-12-16); the error names the real time | `MEMORY_JOGGER.md` |

## 5. Scheduled repo jobs (UTC, as written in `.github/workflows/`)

| Job | Cron | Local meaning |
| --- | --- | --- |
| `nightly-upkeep.yml` | `17 9 * * *` | daily, 03:17 Central |
| `report-failed-branches.yml` | `47 8 * * *` | daily, 02:47 Central |
| `owner-register-digest.yml` | `27 9 * * *` | daily, 03:27 Central |
| `doc-index-check.yml` | `53 9 * * *` | daily, 03:53 Central |
| `weekly-doc-sweep.yml` | `23 2 * * 0` | Sunday, 20:23 Central Saturday |
| `orphan-docs-retired-cards.yml` | `41 2 * * 0` | Sunday, 20:41 Central Saturday |
| `repo-ops.yml` | `0 2 * * 0` | Sunday, 20:00 Central Saturday |
| `codeql.yml` | `0 5 * * 1` | Monday, 23:00 Central Sunday |
| `security-audit.yml` | `0 6 * * 1` | Monday, 00:00 Central |

## 6. Human-facing rhythm

| What | Timing | Set or observed in |
| --- | --- | --- |
| Morning recap | on Kim's request | Kim, 2026-12-13 |
| Evening recap | by schedule shortly before the daily reset (currently 00:20 Central) | scheduled watcher; `docs/agent/rules/RECAP.md` |
| Chat notices | only when Kim is waiting on a chat, gave a specific task, or a list item of Bo's is done; with about an hour since the last message, start the message with the short time (`8am `) | Kim's trial, 2026-12-17 |

## 7. Recheck at an interval

The page goes stale the same way any page does. The aim is a check that reads this page and the
sources it names and fails when they disagree: every cron in section 5 against `.github/workflows/`,
every number in section 4 against its rule page, and every row's source path still present. Until
that check exists, the weekly doc sweep is the backstop. Owner: Bo. Open for Bea's and Casey's
suggestions.
