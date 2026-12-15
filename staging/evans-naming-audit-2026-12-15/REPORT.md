# Evans naming audit — AskKim/A3-5

Date: 2026-12-15 (Central). Read-only survey on fresh `origin/main` `8b82301830150580cb6007b0de38bb8a5289ba03`. No branch, commit or edit made in A3-5.

## Count (two ways, agree)

- Grep: `git grep -n -I -i evans origin/main` = 417 matching lines in 110 files; `-o` count = 519 case-insensitive occurrences. A "mention" below is one occurrence; multiple on a line are shown `xN`.
- Own list: every line sorted below sums to 519.
- Classes: Real data path 9 mentions on 9 lines (1 file); Stale claim 11 on 11 (9 files); Name only 499 on 397 (104 files). 9 + 11 + 499 = 519.

## What exists

- Real Evans data arrived 2026-12-14: 132 printed PDFs and 111 `.XPEDX` flat files; shape measured in `docs/agent/findings/EVANS_XPEDX_FORMAT.md`. No `.XPEDX` reader exists.
- Only code that reads an Evans/ARBA-style `.HTM` chart page is `src/domain/importers/evansPedigreeImporter.ts` (`parseEvansHtmlEntry`, `parseEvansPedigreeFiles`, `EvansPedigreeImporter.parse`). It is hidden (`evans-importer: hidden`) and has only run on the invented sample `docs/fixtures/import-samples/evans-copper-cp-1.htm`; no real Evans `.HTM` file has been run through it. Real data path = this reader only, unproven on real vendor output.
- The app's own printable HTML pedigree (`generateFormalPedigreeHtml`; exporter id `formal-pedigree-htm`, name "Formal Pedigree") is our print format, not an Evans Software export. `src/domain/exporters/registry.ts` says "There is no Evans exporter."

## 1. Real data path — 9 mentions, 9 lines, 1 file

`src/domain/importers/evansPedigreeImporter.ts` — lines 180, 453, 481, 482, 486, 526, 563, 564, 573. Functions/objects: `parseEvansHtmlEntry` (line 180, called 453), `EVANS_IMPORTER_META` with id `evans-pedigree` (481-482), `parseEvansPedigreeFiles` (486) and its preview call (526), `EvansPedigreeImporter` export object (563-564) and `parse` wiring (573). Note: `evans-pedigree` is a load-bearing importer id; keep it. Labels and comments in the same file are Name only (see below).

## 2. Stale claim — 11 mentions, 11 lines, 9 files

1. `src/domain/models.ts:15` — "clean 1:1 compatibility with JSON, CSV, Evans .HTM, and PDF exports." No Evans exporter exists.
2. `src/domain/syncAndExports.ts:9` — "(.json, .csv, Evans .HTM Pedigrees, Thermal Labels, and PDF-Ready Snapshots)." Lists Evans .HTM as an export serializer; the HTML pedigree is our own formal print.
3. `src/app/adminModuleReference.ts:286` — "Reads Evans Software / ARBA .HTM and .HTML pedigree charts into animals with Sire, Dam and grandparent links." Audit row sits with `evidence: 'tested'` (line 288); only an invented HTML sample is tested and the module is hidden.
4. `src/domain/importers/herdBossSecondaryAndPhotos.ts:752` — "Export your herd as CSV/UTF-8 CSV or switch to the \"Universal Pedigree / Evans .HTM / Spreadsheets\" importer." Implies a combined Evans .HTM importer; that title does not exist and the chart reader is hidden.
5. `src/domain/importers/herdBossSecondaryAndPhotos.ts:760` — same stale importer title: "...or try \"Universal Pedigree / Evans .HTM / Spreadsheets\"."
6. `KNOWLEDGE_BASE.md:166` — "**Alpha Preview Import** (Everbreed/Hutch, Evans) pulls core fields with an unmissable notice that unmapped fields are left behind until Beta." Implies Evans import pulls fields; hidden and unproven, and moved post-V3/pre-V4 on 2026-12-14.
7. `KNOWLEDGE_BASE.md:712` — "in Public Alpha mode, Everbreed/Hutch and Evans core-only import paths must show a non-dismissable-by-accident notice that only core fields are imported and unmapped fields are not yet retained until Beta." Implies Evans import paths exist; none is proven.
8. `docs/knowledge/01-system-overview.md:108` — same sentence as KNOWLEDGE_BASE.md:166.
9. `docs/knowledge/04-domain-engines.md:157` — same sentence as KNOWLEDGE_BASE.md:712.
10. `docs/archive/sweep-ledger-2026-12-04.md:169` — "`binder-htm`, `evans-htm`, `shareable-pedigree-card`, `pdf-report-dto-json` and `breeder-showcase-html` all return real payloads with record counts that match the scope" — old exporter id `evans-htm`; today's registry says there is no Evans exporter (formal print is `formal-pedigree-htm`). Archived row.
11. `docs/agent/team/wire/bea.md:67` — "frank: the Evans importer is active again as of cf1b4cd12, so the hub CSV control may be back, but build nothing on that." Wire note repeats a past active state; keeper build currently hides `evans-importer`.

## 3. Name only — 499 mentions, 397 lines, 104 files

Line numbers, with `xN` where one line holds N occurrences. Each file note says in plain words what the word really is.

- `CHANGELOG.md` 68x2 — release note that hidden chart importer is off; module id.
- `EXTRACTION_INVENTORY.md` 165, 317, 469, 621 — generated file inventory naming reader file.
- `KNOWLEDGE_BASE.md` 681, 1272, 1579x2 — hidden reader registry description; npm script path; correct decision record (no import claimed).
- `MODULES.md` 205 — generated module inventory naming reader file.
- `ROADMAP.md` 95, 99 — roadmap notes placing imports post-V3/pre-V4.
- `docs/README.md` 222, 226x3, 401x3 — index rows for invented fixtures and real Evans flat-file finding (vendor doc title/filename).
- `docs/V3_SHIPPABLE_SURFACE.md` 36, 38 — disclaimer: imports post-V3, unproven.
- `docs/agent/AUDIT_SWEEP_2026-12-14.md` 188 — file list naming finding filename.
- `docs/agent/EMPTY_STATES_2026-12-14.md` 39, 117 — hidden module list.
- `docs/agent/FIRST_TEN_MINUTES_2026-12-14.md` 70, 398, 452x2 — walk question/limits; no Evans file used.
- `docs/agent/HELP_DOC_MEANINGS.md` 19, 20, 21x2 — notes/questions about real Evans archive boxes.
- `docs/agent/KEEPER_ERROR_MESSAGES_2026-12-14.md` 53, 59x2, 126, 203 — error audit; hidden id and quoted refusal.
- `docs/agent/README.md` 62x2, 117x3 — index rows for V3 tag and real Evans flat-file finding.
- `docs/agent/RELEASE_WALK_2026-12-14.md` 17, 88 — says importers not walked, outside tag.
- `docs/agent/TAG_READINESS_2026-12-14.md` 17, 278, 280 — importers not in tag/not walked; real weight column unknown.
- `docs/agent/TAG_WALK_2026-12-14.md` 80 — importers not walked.
- `docs/agent/V3_TAG.md` 18, 20, 27, 40x2, 41, 43, 116x2, 118, 120 — decision page: importers out of V3; Kim's own records are Evans files; module id keep-off.
- `docs/agent/findings/ERROR_MESSAGES_2026-12-15.md` 348, 350 — hidden module list and skipped error copy.
- `docs/agent/findings/EVANS_XPEDX_FORMAT.md` 4, 10, 12, 18, 20, 24, 30, 34, 37, 48, 71, 121, 124, 181, 182, 209, 212, 215 — real Evans flat-file research measured on real vendor exports; name earned, must keep Evans. No reader built.
- `docs/agent/findings/HIDDEN_MODULE_SURFACE_SWEEP_2026-12-15.md` 83 — table row: shipped hidden.
- `docs/agent/findings/IMPORT_RECEIPT_WORDS.md` 81, 185 — says real Evans export weight column unknown.
- `docs/agent/findings/PLAN_STALENESS_2026-12-15.md` 65x2 — workorder current, rows wait post-V3.
- `docs/agent/findings/SITE_FIELD_GUIDE.md` 292, 386 — internal file map and hidden module list.
- `docs/agent/reports/WALK_FINDINGS.md` 101, 720, 726x2, 731x2, 740, 743x2, 744, 747x2, 751x2, 889, 896x6, 906, 929x3, 930x2, 952, 953 — 2026-12-14 walk: chart dead end D1, hidden id, invented fixture; history.
- `docs/agent/rules/COVERAGE.md` 721 — coverage table row naming reader file.
- `docs/agent/rules/MODULES_AND_OVERLAPS.md` 102 — hidden module list on old base.
- `docs/agent/state/FRIEND_READY_FLOOR.md` 20 — says imports not part of V3 floor.
- `docs/agent/state/IDLE_WORK.md` 12, 90x2 — old timing note (files weeks away, now outdated, not support claim); fixtures are ours, not real.
- `docs/agent/state/MODULE_KEEP_OFF.md` 10, 26x2, 54, 68, 70 — keep-off rule/table/proof for hidden id.
- `docs/agent/state/calendar-import-apply.md` 33, 80 — state/waits note: importers stay out of release.
- `docs/agent/state/calendar-import-no-code.md` 80 — same waits note.
- `docs/agent/state/calendar-import-tasks.md` 76 — same waits note.
- `docs/agent/state/calendar-import-unprefixed.md` 181 — says importers untouched.
- `docs/agent/state/calendar-read-back.md` 75 — same waits note.
- `docs/agent/state/device-words-and-memo-2026-12-15/merged-checks.txt` 63 — build log hidden module list.
- `docs/agent/state/fix-f10-7-import-counts.md` 96 — walk limit: not seen real Evans file.
- `docs/agent/state/fix-import-counts-2026-12-14.md` 71 — same limit.
- `docs/agent/state/hide-growth-1.md` 119 — test output hidden module list.
- `docs/agent/team/DECISIONS.md` 41x4, 59 — Kim's quoted decision; "many readers" example (an Evans page).
- `docs/agent/team/LANDED.md` 45x3, 78 — landing log on V3 tag and own records after V3.
- `docs/agent/team/STATE_OF_PLAY.md` 21, 28, 35, 39, 42, 50x6, 53x2, 57x2, 59x2, 60, 69, 95 — scope page: imports post-V3, hidden; real Evans export row and `.XPEDX` research; no flat-file reader; no import claimed. Real vendor refs earned; keep Evans there.
- `docs/agent/team/wire/casey.md` 101x3, 103 — wire entry on V3 tag corrections and Evans work after V3.
- `docs/archive/agent/COVERAGE_POST_SPLIT_BASELINE.md` 442 — archived coverage table row naming reader file.
- `docs/archive/agent/FIRST_TEN_MINUTES_WALK.md` 10, 16x2, 21x2, 30, 33x2, 34, 37x2, 41x2, 179, 186x6, 196, 219x3, 220x2, 242, 243 — archived copy of 2026-12-14 walk; chart dead end and invented fixture.
- `docs/decisions/decisions.json` 1396x2, 1397x2 — active decision record: post-V3 imports, no import claimed; accurate.
- `docs/fixtures/import-samples/README.md` 12, 14, 19, 28x3, 29x5, 35, 54, 56 — labels every sample invented; vendor names in disclaimer; fixture names.
- `docs/fixtures/import-samples/evans-copper-cp-1.htm` 1, 9 — invented chart sample: disclaimer comment and fake "Evans Software Pedigree" header.
- `docs/fixtures/import-samples/evans-flat-file-sample.XPEDX` 1x2 — invented flat-file sample: disclaimer comment naming Evans Software.
- `docs/knowledge/04-domain-engines.md` 126 — accurate registry description.
- `docs/plans/workorder-mvp-transfer-importers-and-photos.yaml` 3, 7, 10x3 — open post-V3 TODO plan, guarded: no import claimed without real export.
- `docs/specs/ALPHA_TO_BETA_SPEC.md` 7, 16x2 — future post-V3/pre-V4 spec with notice; says no import claimed yet.
- `docs/specs/LOSSLESS_IMPORTS_SPEC.md` 9, 20 — long-term future outbound portability idea; no converter built.
- `out/import-audit-evans-no-name.htm` 8 — audit-generated invented chart with vendor header.
- `out/import-audit-evidence.txt` 10 — audit evidence line naming invented file.
- `out/import-audit-repro.ts` 13, 16, 26x2, 89, 113, 130, 131, 132, 138 — audit repro script calling reader on invented chart.
- `out/import-audit-truncated-chart.htm` 8 — audit-generated invented chart with vendor header.
- `package.json` 133 — npm script path to existing test file `evansFieldLabelNotName.test.ts`.
- `prompts/master_system_prompt_old_v1.md` 54, 60, 129, 130 — archived old prompt/competitor notes on Evans Software.
- `prompts/master_system_prompt_old_v2.md` 56 — same old competitor notes.
- `scripts/README.md` 97, 121x3 — script table descriptions (fixture disclaimer, field-label test).
- `scripts/verify-fixtures.ts` 6, 13, 29 — fixture label guard text naming real vendors.
- `scripts/verify-hidden-builds.ts` 75 — hidden-build test list includes module id.
- `src/app/README.md` 26 — module hider description lists module id.
- `src/app/__tests__/evansKeeperImport.test.ts` 6, 7, 13, 17, 18, 29, 32, 33, 34, 35, 36, 38, 41, 46, 68, 69x2, 70, 71 — tests/comments on hidden module and invented fixture; names and ids.
- `src/app/__tests__/hiddenOmissionPlan.test.ts` 192x2, 194, 302 — test comment/stub list (`EvansPedigreeImporter`).
- `src/app/adminModuleReference.ts` 282, 283, 284, 291 — admin registry module id, title, hide note.
- `src/app/moduleChangelog.ts` 56, 57, 58x2 — admin changelog label and search terms for module id.
- `src/app/moduleCrosstalk.ts` 49, 68 — gate-relationship keys using module id.
- `src/app/moduleHiderIds.ts` 59, 145x2, 148, 327, 329, 334, 341, 342, 344, 345 — module id, hidden status, comments, build-stub reader path/export name; load-bearing, keep.
- `src/components/ImportExportHubScreen.tsx` 15, 106, 111x2 — comments and importer-id/module-id map; load-bearing ids.
- `src/components/__tests__/backupExportSurfaces.render.test.tsx` 35, 44, 369, 447, 456, 466, 472, 476 — render test hidden ids, test names, UI label regex.
- `src/components/__tests__/externalImporterPanel.deep.render.test.tsx` 1098, 1113, 1115, 1124, 1127 — routing test names/ids on invented input.
- `src/components/__tests__/hubImportsPanel.render.test.tsx` 47, 51 — test comment/hidden id set.
- `src/components/external-importer/ArchiveStagingSection.tsx` 51, 52 — file-picker button label "Select Evans .HTM / .HTML File(s)"; UI label.
- `src/components/external-importer/useExternalImporterBindings.tsx` 224x2, 225, 227, 229, 463x2, 470x2, 502 — comments plus chart-routing flag and importer id `evans-pedigree`; ids load-bearing.
- `src/domain/__tests__/carrierGenetics.test.ts` 176 — test name for invented chart fixture.
- `src/domain/__tests__/domainImporterBacklogResiduals.test.ts` 7, 37x2, 431, 436, 459 — reader tests/import on invented HTML.
- `src/domain/__tests__/domainImportersTailResiduals.test.ts` 26x2, 216, 221, 222, 225, 234, 241, 245, 250, 257 — reader refusal tests; helper `evans`, refusal strings.
- `src/domain/__tests__/evansFieldLabelNotName.test.ts` 5, 13, 17x2, 26, 49, 54, 63, 65, 72, 81 — test file for heading/name bug with invented chart.
- `src/domain/__tests__/evansSubjectName.test.ts` 5, 10x2, 17, 18, 25, 48x2, 51, 58, 60x2, 69, 78, 81 — test file for subject/title parsing; invented `EVANS_CHART` constant.
- `src/domain/__tests__/pedigreeCellMeta.test.ts` 5, 11x2, 43, 56 — shared parser test comment/import/invented chart.
- `src/domain/__tests__/pedigreeImportRouting.test.ts` 5, 31, 37, 48, 58, 84, 118 — mixed-zip routing tests on invented chart.
- `src/domain/__tests__/resilienceAndUniversalImport.test.ts` 12, 201, 217, 249, 250, 278, 279x2, 297x2, 298, 310, 315, 317x2, 322, 323x2, 340 — invented chart tests; made-up "Evans Rabbit Export - Spring 2026" preamble.
- `src/domain/__tests__/showResults.test.ts` 250, 343, 344, 348, 349, 350, 351 — tests for app's formal pedigree print, called Evans .HTM in test names.
- `src/domain/__tests__/syncAndExports.test.ts` 180, 545 — test names for formal pedigree HTML print generator.
- `src/domain/__tests__/truncatedChartImport.test.ts` 11x2, 22, 48, 55 — test file/fixture for truncated invented chart.
- `src/domain/__tests__/universalPedigreeImporterFlows.test.ts` 3, 126, 154, 180, 202, 218, 228, 238, 246, 373, 380 — tests with invented chart files.
- `src/domain/__tests__/universalPedigreeImporterResiduals.test.ts` 6, 14, 21, 80, 89, 110 — tests/comments for invented chart with no subject cell.
- `src/domain/backupArchive.ts` 1173 — UI error message naming HerdBoss/Evans third-party exports; module hidden.
- `src/domain/batchPrint.ts` 13 — comment calling stacked formal pedigrees "Evans-Style"; our print layout.
- `src/domain/exporters/registry.ts` 14x2, 15 — comment explicitly says there is no Evans exporter; naming guard.
- `src/domain/importers/README.md` 17x3, 28x2, 32 — docs table naming reader/routing/re-export files.
- `src/domain/importers/csvPedigreeImporter.ts` 13, 745, 777 — comment naming sibling reader file; refusal warning and summary label.
- `src/domain/importers/evansPedigreeImporter.ts` 5, 9x2, 465, 466, 483, 520, 530, 534, 565, 569, 571 — comments, diagnostic label "Evans / HTML Pedigree Tree", display name/badge/summary/instructions/warning in the chart reader; labels/comments, unproven on real Evans file.
- `src/domain/importers/pedigreeImportEngine.ts` 5, 12, 13, 87, 245, 837, 965 — shared importer scaffolding comments and one warning message; shared with CSV reader, no Evans-specific logic.
- `src/domain/importers/pedigreeImportRouting.ts` 5, 12, 14, 16, 35, 79 — comments describing chart-entry routing; code uses extension/HTML check only.
- `src/domain/importers/registry.ts` 10, 13, 21x2, 26, 28 — comments and import/registration of `EvansPedigreeImporter`; wiring (hidden entry).
- `src/domain/importers/universalPedigreeImporter.ts` 5, 12x2, 23x2 — compatibility re-export comments and export line for `EvansPedigreeImporter`.
- `src/domain/lostAndFound.ts` 142 — Files hub card summary label listing "Evans charts".
- `src/domain/milestones.ts` 53 — module id list includes `evans-importer`.
- `src/domain/pdf/pedigreePdf.ts` 92 — comment "ARBA/Evans pedigrees" describing PDF layout style.
- `src/domain/syncExportBuilders.ts` 77 — comment "Evans-style HTML pedigree print" describing app's own formal HTML print.
- `src/storage/archiveAndImport.worker.ts` 103 — comment on `chartPlatformId` chart routing.
- `tsconfig.tsbuildinfo` 1x2 — tracked TypeScript build cache containing reader file path; generated artifact.

## Naming proposal

One line: use **"pedigree chart file (.HTM)"** for the chart reader, its file picker, importer label and diagnostics, and **"formal pedigree print (.HTM)"** for the app's own printable HTML pedigree; keep **Evans** only for real Evans Software exports and the measured `.XPEDX` flat-file finding.

- Rename unearned labels/comments/print names to plain words: "pedigree chart (.HTM) reader", "pedigree chart (.HTM) import", "formal pedigree print", "stacked formal pedigrees", "ARBA-style pedigree", "third-party export (HerdBoss / pedigree chart file)". Rewrite the stale claims above; remove old combined importer title from HerdBoss warnings.
- Keep Evans where it really is the vendor's format: `docs/agent/findings/EVANS_XPEDX_FORMAT.md` and index rows pointing to it; the real Evans export row, quotes and decisions in `STATE_OF_PLAY.md`, `V3_TAG.md`, `DECISIONS.md`, `decisions.json`, `LANDED.md`, wire entries; fixture disclaimers saying samples are not from Evans Software; old prompt/archive history if kept as history. Future `.XPEDX` reader can earn the name Evans flat file.
- Load-bearing names that should stay (no saved record, backup key or route contains Evans): module id `evans-importer` (MODULE_STATUS, MODULE_BUILD_STUBS, keep-off list/gate `verify:keep-off`, moduleCrosstalk, moduleChangelog, tests); importer id `evans-pedigree` (registry, hub flag map, chart routing, tests); code identifiers `EvansPedigreeImporter`, `EVANS_IMPORTER_META`, `parseEvansHtmlEntry`, `parseEvansPedigreeFiles`; file path `src/domain/importers/evansPedigreeImporter.ts`; test/fixture filenames `evansKeeperImport.test.ts`, `evansSubjectName.test.ts`, `evansFieldLabelNotName.test.ts`, `evans-copper-cp-1.htm`, `evans-flat-file-sample.XPEDX`, `out/import-audit-evans-*.htm`; npm script `verify:import-field-label`. Rename labels and wording first; change ids only in one coordinated pass, never as a display rename.
