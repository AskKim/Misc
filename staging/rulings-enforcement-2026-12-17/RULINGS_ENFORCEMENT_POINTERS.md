# Rulings enforcement pointers — the 8 entries without one

Casey, 2026-12-17, token-free work while the chats were out of hours.
Base: `origin/main` `1cb4d3ae4`.
Target page: `docs/agent/team/RULINGS_2026-12-13.md`.
Source of the ask: `docs/agent/findings/MEMORY_AND_JUDGEMENT_FRESH_EYES_2026-12-16.md` row 5 (line 25) and line 76.

Add one `Enforced by ...` line at the end of each of these 8 entries, as written below. The other 4 entries already have one and stay unchanged. Re-check each path on the tip before landing; if a path moved, fix the pointer to the file it moved to.

## 1. A field or button belongs to the module that shows it

Enforced by `src/components/ModuleOwned.tsx`, its render test `src/components/__tests__/hiddenModuleFieldHomes.render.test.tsx`, and the gate `verify:field-owners` (`scripts/verify-field-owners.ts`), which exits 1 when a field the animal editor collects is neither read by a screen nor declared with a reason. The audit record is `docs/agent/rules/MODULE_FIELD_HOMES.md`.

## 2. Money goes with its module and goes away with it

Enforced by `src/components/__tests__/hiddenModuleFieldHomes.render.test.tsx` (the Acquisition Cost input sits inside `ModuleOwned moduleId="economics"`, is absent while Economics is hidden, and returns when the module is turned on) and by `verify:field-owners` (`scripts/verify-field-owners.ts`), the gate built for this defect.

## 3. A temporary holding field is better than touching a module

No check enforces this ruling; it stands on this page. No holding field is in the animal profile on `1cb4d3ae4`. The Money ruling above limits it: no temporary holding field in the profile for the cost or sale price.

## 4. Tasks, Shows, Legs

Enforced by `src/app/moduleHiderIds.ts` (`MODULE_STATUS`: `tasks: 'active'`, `shows: 'hidden'`, `'e-legs': 'hidden'`), the keep-off gate `verify:keep-off` (`scripts/verify-keep-off-modules.ts`) against the `shows` and `e-legs` rows of `docs/agent/state/MODULE_KEEP_OFF.md`, the gate `verify:module-hidability` (`scripts/verify-module-hidability.ts`), and `src/components/__tests__/hiddenModuleFieldHomes.render.test.tsx`, which locks that Tasks stays a live module with its page and the Herd E-Legs button is owned by `e-legs`.

## 5. Hidden means not loaded

Enforced by `verify:hidden-boot` (`scripts/verify-hidden-boot.ts`) and `verify:hidden-omission` (`scripts/verify-hidden-omission.ts`), both run in the `build-size` job of `.github/workflows/ci.yml` after the build; by `verify:bundle-budget` (`scripts/verify-bundle-budget.ts`), a step in the Merge Train; and by `verify:hidden-builds` (`scripts/verify-hidden-builds.ts`) for a release whose switch hides modules.

## 6. Test data sets are dev tools, not throwaway herds

No gate of its own. The Storage Stress page (`src/components/StorageStressPage.tsx`, route `?route=storage-stress`) sits in Admin, and `MODULE_STATUS.admin` in `src/app/moduleHiderIds.ts` keeps it out of the keeper build, where `verify:hidden-omission` checks it is really gone. `scripts/verify-storage-stress.ts` and `npm run verify:storage-stress`, named in `docs/agent/rules/DOC_CLAIMS.md`, exist nowhere in `scripts/` or `package.json` on `1cb4d3ae4`.

## 7. The second, much lighter app (not "lean")

Not enforced by any check; it is a plan, not code. Recorded in `docs/agent/rules/PEDIGREE_EXPRESS_PLAN.md`, which holds the five preconditions and the go/no-go.

## 8. Ceilings

Enforced by the budget gates: `verify:bundle-budget` (`scripts/verify-bundle-budget.ts`, a step in the Merge Train), `verify:chunks` (`scripts/verify-chunk-graph.ts`, figures in `scripts/chunk-budget.json`) and `verify:audit-budget -- --build` (`scripts/verify-audit-budget.ts`). The re-record rule and its commands are in `docs/agent/rules/MEASURING.md`, which cites this ruling.

## 9. Land one at a time

Enforced by the single-writer Merge Train: `npm run land` (`scripts/land.ts`), `.github/workflows/land-queue.yml` and `scripts/merge-train.ts`; `main` refuses direct pushes, and a branch that loses the race is kept as `failed-*`. `verify:merge-integrity` (`scripts/verify-merge-integrity.ts`) and `verify:wire-index` (`scripts/verify-wire-index.ts`) check the shared files.

## Also record

- On `docs/agent/findings/MEMORY_AND_JUDGEMENT_FRESH_EYES_2026-12-16.md`, add the fix status for row 5 (line 25): the 8 pointers added in the fix commit, dated.
- Update the `Last-Edited Timestamp` of `docs/agent/team/RULINGS_2026-12-13.md` to the fix date.
- Check the count: the page has 12 entries; 4 already carry `Enforced by` (ARBA registration number; pedigree drawing depth; and the header says each entry names where it must be enforced). Count the entries on the tip when applying; if the count differs from 12, say so in the fix report.
