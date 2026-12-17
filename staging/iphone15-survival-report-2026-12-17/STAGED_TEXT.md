# Kim's iPhone 15 data survival report — staged text for the readiness pages

Casey, 2026-12-17, token-free work.
Source: Dev chat box, entry **2026-12-16 17:06 — Bea, from Kim**, verbatim:

> Kim reports her test rabbits from the iPhone 15 walkthrough (2026-12-15) are all still present and accounted for after this much time, after an app update, and after closing the tab. That is the iPhone data survival proof the readiness page said was missing: data written on the installed iPhone copy survives time, an update and a tab close.

Its box line: **TO REPO**: this report into the iPhone 15 lines of `TAG_READINESS_2026-12-14.md` section 3 and `V3_TAG.md` device bar, as Kim's word.

State on `origin/main` `269625481`: the report is still not in either page. `TAG_READINESS_2026-12-14.md` section 3 still says the iPhone 15 checks are not in the repo and that the device bar is partly met at most; `V3_TAG.md` device bar still says the bar is not met on this record. The report does not change either verdict by itself; it records one proof that was missing.

## What the report proves, and what it does not

- Proves: rabbits written on the installed iPhone copy on 2026-12-15 were all present and accounted for on 2026-12-16, after time passed, after an app update, and after closing the tab. Data written on the installed iPhone copy survives time, an update and a tab close.
- Does not prove: the four Storage Stress boxes on `PHONE_TEST_LIST.md` (not run on the iPhone), the database failures gone, or the full iPhone 15 check set. The tag call stays Kim's.
- Attribution: Kim's word, relayed by Bea in the box. Not a walk by an agent.

## Suggested wording — `docs/agent/TAG_READINESS_2026-12-14.md`

In section 3, the bullet "The Galaxy A16 short chain is done; the iPhone 15 checks are not in the repo." and the device-bar line ~408: add one paragraph after the handoff sentence, and adjust the "not proven in the repo" claim so it is true after this report.

Suggested added text:

> **iPhone 15 data survival, Kim's word (relayed by Bea in the desk box, 2026-12-16 17:06 CST).** Her test rabbits from the iPhone 15 walkthrough of 2026-12-15 were all still present and accounted for on 2026-12-16, after time passed, after an app update and after closing the tab. This is the iPhone data survival proof the page said was missing: data written on the installed iPhone copy survives time, an update and a tab close. It does not tick the four Storage Stress boxes and does not close the database failures.

Then edit the verdict sentences so they match: the iPhone data-survival proof is now in the repo as Kim's word, while the Storage Stress boxes and the rest of the iPhone 15 detail (Bea's record) stay as they are. Do not say the device bar is met.

## Suggested wording — `docs/agent/V3_TAG.md`

In "The device bar: not perfect on every device", after the paragraph that says the rest of the iPhone 15 detail lives in Bea's record:

> On 2026-12-16 Kim reported that her test rabbits from the iPhone 15 walkthrough were all still present and accounted for after time, after an app update and after closing the tab: data written on the installed iPhone copy survives time, an update and a tab close. *Kim's word, relayed by Bea in the desk box.*

Keep the sentence that the bar is not met on this record, unless Bea or Kim says otherwise.

## For the chat applying it

- Re-read the box entry and both pages on fresh `origin/main` before editing; line numbers have moved before.
- Do not edit any other claim, gate, test or app code.
- Run `npm run audit:docs -- --check`, `npm run verify:agent-doc-links`, `git diff --check`; land through a queue branch and the Merge Train; end with the WO content report.
- Also check the second TO REPO from the box, still unlanded at `269625481`: Kim's Storage Stress readings on the Galaxy A16 into `docs/agent/PHONE_TEST_LIST.md` (box entries 2026-12-16 17:32 and 17:36). That one is not in this staged file.
