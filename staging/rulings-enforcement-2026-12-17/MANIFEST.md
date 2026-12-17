# MANIFEST — rulings enforcement pointers

Prepared by Casey on 2026-12-17 (token-free, during the daily limit stop).

- Source: `docs/agent/findings/MEMORY_AND_JUDGEMENT_FRESH_EYES_2026-12-16.md`, row 5 (line 25) and line 76: 8 of the 12 rulings in `docs/agent/team/RULINGS_2026-12-13.md` have no enforcement pointer, though its header says each entry names where it must be enforced.
- File: `RULINGS_ENFORCEMENT_POINTERS.md` beside this manifest. It holds the exact `Enforced by ...` line for each of the 8 entries, checked against `origin/main` `1cb4d3ae4`, and says plainly where no check exists.
- Job shape: one docs work order on fresh `origin/main`. Edit `docs/agent/team/RULINGS_2026-12-13.md` only, add the 8 lines, re-check each named path on the tip, update the page's `Last-Edited Timestamp`, and record the fix status for row 5 on the findings page. Run the standing checks (`npm run audit:docs -- --check`, `npm run verify:agent-doc-links`, `git diff --check`) and land through a queue branch and the Merge Train.
- Do not soften line 25 of `docs/agent/rules/MEMORY_AND_JUDGEMENT.md`; the wording stays.
- Not covered: whether the two rulings with no check should get one. That is Bea's or Kim's call, not part of this job.
