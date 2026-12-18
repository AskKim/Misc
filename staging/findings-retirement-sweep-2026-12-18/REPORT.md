# Findings retirement sweep — 2026-12-18

Casey, first pass over all 200 files under `docs/agent/findings/` on `origin/main` `c71eb2497`. (184 have a date in the name; 16 are undated.)

## What Kim asked

Sweep the findings files and assess whether each fact they reveal is already fixed or carried by a plan. Where the facts are covered somewhere, the standalone findings file is not needed.

## Method

Read each page's own status lines: Fix status, fixed in `<commit>`, landed, no defect found, open, not fixed, waits on Kim. Then checked the named defect ids, plan names and titles against `docs/plans/*.yaml`, `docs/agent/state/*.md`, `docs/decisions/decisions.json`, `src/domain/humanAttentionRegister.ts`, `docs/agent/team/LANDED.md` and the wire on main. This is a first pass: it does not re-run any check or re-read every line.

## Result

| Verdict | Count | Meaning |
| --- | --- | --- |
| RETIRE | 130 | Facts fixed, landed or a clean walk. Covered in code, tests, a state page or LANDED. File adds nothing current. |
| CARRIED | 17 | Open facts already live in a plan, state page, register row or decision. Retire the file; the carrier holds the fact. |
| REFERENCE | 7 | Not a findings report. Living reference that should move or stay, not be deleted. |
| NEEDS | 5 | Open facts with no carrier found. Give each a home or keep the file. |
| CHECK | 41 | Old look-and-record walks with open observations; carrier not confirmed. Needs a second pass before deciding. |

## NEEDS — open facts with no home found (5)

- `WEBKIT_SELECT_AND_VIEWPORT_2026-12-16.md` — rulings recorded; minor wording mismatches listed as not fixed; no carrier found.
- `APP_UPDATE_DURING_SAVE_2026-12-17.md` — done condition NOT met: automatic update can reload mid-write and lose the in-flight save; no defect id found in any plan or register.
- `ORPHAN_DOCS_AND_RETIRED_WAKE_CARDS_FRESH_EYES_2026-12-17.md` — open pointer for Kim or Bea about the orphan workflow header comment; no carrier found.
- `PHOTO_NON_IMAGE_AND_HUGE_2026-12-17.md` — `PHOTO-GALLERY-DIM-1`: record gallery hides the pixel-limit reason for a huge-dimension PNG; no carrier found.
- `ADMIN_QUICK_ADD_1_WALK_2026-12-18.md` — `QADD-NIT-2`: open-panel header height 475 vs 463 px, a nit; no carrier found.

## CARRIED — open facts already tracked (17)

- `ADD_ANIMAL_TAB_ORDER_2026-12-15.md` — state pages add-animal-focus, breed-list-tab-order, keyboard-lower-field (2026-12-17)
- `ANIMAL_FIELDS_WITH_NO_SCREEN_2026-12-15.md` — owner register show-field decisions
- `KEEPER_WALK_PEDIGREE_2026-12-15.md` — owner register row it names
- `PLAN_STALENESS_2026-12-15.md` — open Windows and device proofs in TAG_READINESS and owner register device rows
- `STORAGE_CLEARED_DIALOG.md` — owner register device-real-device-smoke
- `MODULE_SEAMS_2026-12-16.md` — owner register decision-shows-legs-count-rule
- `QR_HANDOFF_2026-12-16.md` — owner register decision-qr-module-scope
- `ENGINE_REPO_SETUP_FRESH_EYES_2026-12-17.md` — v4 handoff plan rows C2, C4, C5
- `NETWORK_BACK_AFTER_QUEUE_2026-12-17.md` — state page queue-stuck-1-8-outcome-2026-12-17
- `NETWORK_BACK_AFTER_QUEUE_CLOUD_WALK_2026-12-17.md` — state pages queue-stuck-1-8-outcome and queue-retrigger-on-online
- `NETWORK_EDGE_CASES_2026-12-17.md` — workorder-network-gain-loss-1 rows H to N
- `NETWORK_GAIN_LOSS_2026-12-17.md` — workorder-network-gain-loss-1 and after-tag list
- `NETWORK_FRESH_EYES_2026-12-18.md` — workorder-network-gain-loss-1 rows R to Y
- `OFFLINE_SWITCH_BUILD_UPDATE_2026-12-17.md` — landed OFFLINE-BUILD-UPDATE ids and register decision-offline-outbox-drain-or-stop
- `OFFLINE_SWITCH_NETWORK_REQUESTS_2026-12-17.md` — landed OFFLINE ids in LANDED and wire
- `OFFLINE_SWITCH_UPDATE_2026-12-17.md` — landed OFFLINE-UPDATE-WORDS-1 and UPDATE-PRECACHE-EMPTY-1
- `TEAM_DECISIONS_FRESH_EYES_2026-12-17.md` — owner register decisions rows

## REFERENCE — move or keep, do not delete (7)

`EVANS_XPEDX_FORMAT.md`, `ONE_OWNER_STORE.md`, `DEVICE_CLOCK_AND_ZONE.md`, `DATA_DICTIONARY_2026-12-16.md`, `MEMORY_MAP.md`, `SITE_FIELD_GUIDE.md`, `V4_ENGINE_SHAPE_SURVEY.md`.
These are reference or survey pages that happen to sit in findings. Move them to state or rules, do not retire them.

## CHECK — second pass needed (41)

These are mostly the 2026-12-15 to 2026-12-17 look-and-record walks. They list open observations or "left open" choices, and this pass could not confirm a plan, state page or register row that holds each one. Read one, mark each open item either carried or not, then retire or keep.

`KEEPER_WALK_CALENDAR_AND_IMPORT_2026-12-14.md`, `KEEPER_WALK_IMPORT_EXPORT_FLOWS_2026-12-14.md`, `ABOUT_PANEL_PLAIN_WORDS_2026-12-15.md`, `EMPTY_STATES_2026-12-15.md`, `ERROR_MESSAGES_2026-12-15.md`, `IMPORT_RECEIPT_WORDS.md`, `KEEPER_WALK_ANIMAL_RECORD_2026-12-15.md`, `KEEPER_WALK_BACKUP_RESTORE_COLD_STORE_2026-12-15.md`, `KEEPER_WALK_BREEDING_AND_KINDLING_2026-12-15.md`, `KEEPER_WALK_HERD_2026-12-15.md`, `KEEPER_WALK_SETTINGS_AND_DEVICE_SETUP_2026-12-15.md`, `KEYBOARD_AND_CONTROL_NAMES_2026-12-15.md`, `LOW_END_ONBOARDING_2026-12-15.md`, `NEW_KEEPER_FIRST_TEN_MINUTES_2026-12-15.md`, `ONE_THING_TWO_NAMES_2026-12-15.md`, `PHONE_WIDTH_PEDIGREE_CERTIFICATE_PRINT_2026-12-15.md`, `TAP_TARGETS_AND_CONTRAST_2026-12-15.md`, `WINDOWS_SHELL_FRESH_EYES_2026-12-15.md`, `ZOOM_REFLOW_2026-12-15.md`, `COUNTS_AFTER_STRESS_2026-12-16.md`, `CSV_IMPORT_CLICKS_2026-12-16.md`, `CSV_IMPORT_REVIEW_WORDING_2026-12-16.md`, `DELETE_RESTORE_WHOLE_2026-12-16.md`, `DOC_IMAGE_REFS_2026-12-16.md`, `DOC_REACHABILITY_2026-12-16.md`, `JOB_10_DELETE_RESTORE_COUNTS_2026-12-16.md`, `JOB_8_NETWORK_AND_FULL_STORAGE_2026-12-16.md`, `NEW_KEEPER_FIRST_TEN_MINUTES_2026-12-16.md`, `OFFLINE_INVENTORY_2026-12-16.md`, `ONE_THING_TWO_NAMES_2026-12-16.md`, `SCREEN_READER_FLOW_2026-12-16.md`, `SLOW_SAVE_LOADED_STORE_2026-12-16.md`, `STANDING_CHECK_COSTS_2026-12-16.md`, `TWO_TABS.md`, `AT_REAL_SIZE_5000_ANIMALS_5000_PHOTOS_2026-12-17.md`, `CALENDAR_BRED_DUE_2026-12-17.md`, `DATABASE_MIGRATION_KILL_2026-12-17.md`, `EVERY_SCREEN_390_1280_2026-12-17.md`, `ICS_AUTO_ADD_CSV_ROUNDTRIP_2026-12-17.md`, `NEW_KEEPER_FIRST_TEN_MINUTES_2026-12-17.md`, `ZOOM_REFLOW_200_400_2026-12-17.md`.

## RETIRE — facts covered (130)

`CSV_IMPORT_EDGE_CASES.md`, `KEEPER_WALK_SETUP_AND_FIRST_ANIMAL_2026-12-14.md`, `EVANS_NAMING_2026-12-15.md`, `HIDDEN_MODULE_SURFACE_SWEEP_2026-12-15.md`, `INSTALL_HINT_WORDING_OPTIONS_2026-12-15.md`, `KEEPER_WALK_REPORTS_ECONOMICS_2026-12-15.md`, `KEEPER_WALK_SHOWS_AWARDS_AND_LEGS_2026-12-15.md`, `KEEPER_WALK_TASKS_AND_REMINDERS_2026-12-15.md`, `NOTICE_HEADER_SWEEP_2026-12-15.md`, `RESTORE_ONTO_A_WORKSPACE.md`, `STALE_RECORD_COUNT_PROMPT.md`, `STORAGE_STRESS_DETONATE_WHAT_IT_PROVES_2026-12-15.md`, `STORAGE_WRITTEN_VS_HELD_2026-12-15.md`, `empty-workspace-screens-2026-12-15.md`, `ASK_FRESH_EYES_2026-12-16.md`, `ASSISTANT_ROUND_FRESH_EYES_2026-12-16.md`, `BROWSER_EVIDENCE_FRESH_EYES_2026-12-16.md`, `CHANNEL_FRESH_EYES_2026-12-16.md`, `DAILY_MODEL_LIMIT_2026-12-16.md`, `DONE_WITHOUT_CHECK_2026-12-16.md`, `FAILED_BRANCH_RESCUE_2026-12-16.md`, `HOUSEKEEPING_FRESH_EYES_2026-12-16.md`, `LANDING_FRESH_EYES_2026-12-16.md`, `MEASURING_FRESH_EYES_2026-12-16.md`, `MEMORY_AND_JUDGEMENT_FRESH_EYES_2026-12-16.md`, `MEMORY_JOGGER_TRUTH_2026-12-16.md`, `MESSY-5-WORDING-OPTIONS_2026-12-16.md`, `MESSY_DATA_2026-12-16.md`, `NIGHTLY_UPKEEP_FRESH_EYES_2026-12-16.md`, `ONE_ANIMAL_AMONG_2000_2026-12-16.md`, `PLAN_LIFECYCLE_FRESH_EYES_2026-12-16.md`, `QUARANTINE_BRANCH_PILE_2026-12-16.md`, `START_PAGE_FRESH_EYES_2026-12-16.md`, `TEAM_README_FRESH_EYES_2026-12-16.md`, `WIRE_HOWTO_FRESH_EYES_2026-12-16.md`, `WORKING_TOGETHER_FRESH_EYES_2026-12-16.md`, `ADMIN_INSTALLER_BUILDS_FRESH_EYES_2026-12-17.md`, `AGENT_READING_MAP_FRESH_EYES_2026-12-17.md`, `AI_STUDIO_FAST_BOOT_FRESH_EYES_2026-12-17.md`, `ALPHA_3_RELEASE_READINESS_FRESH_EYES_2026-12-17.md`, `APP_OPEN_THREE_DAYS_MEMORY_2026-12-17.md`, `ARCHITECTURE_PASS_FRESH_EYES_2026-12-17.md`, `BACKUP_DURING_STRESS_RUN_2026-12-17.md`, `BRIEF_VARIETY_FRESH_EYES_2026-12-17.md`, `BUDGET_DIRECTIONS_FRESH_EYES_2026-12-17.md`, `CALENDAR_IMPORT_SAMPLE_GUARD_FRESH_EYES_2026-12-17.md`, `COVERAGE_FLOORS_2026-12-17.md`, `COVERAGE_FRESH_EYES_2026-12-17.md`, `DEPLOY_CHUNKS_BUDGET_1_FRESH_EYES_2026-12-17.md`, `DOCS_MOVE_BATCH_3_FRESH_EYES_2026-12-17.md`, `DOCS_MOVE_INVENTORY_2026-12-17.md`, `DOC_CLAIMS_AFTER_DOCS_MOVE_FRESH_EYES_2026-12-17.md`, `DOC_CLAIMS_FRESH_EYES_2026-12-17.md`, `DOC_INDEX_CHECK_STATE_FRESH_EYES_2026-12-17.md`, `DOC_INDEX_ROWS_FRESH_EYES_2026-12-17.md`, `ENGINE_DIGEST_FRESH_EYES_2026-12-17.md`, `FAILED_BRANCH_CLEANUP_FRESH_EYES_2026-12-17.md`, `FAILED_BRANCH_UNMERGED_REPORT_FRESH_EYES_2026-12-17.md`, `FIRE_DRILL_BACKUP_WIPE_RESTORE_2026-12-17.md`, `FIX_REMINDER_COPY_FRESH_EYES_2026-12-17.md`, `FIX_TASKS_STATUS_WORDS_FRESH_EYES_2026-12-17.md`, `FRIEND_READY_FLOOR_FRESH_EYES_2026-12-17.md`, `FRIEND_TEST_KIT_FRESH_EYES_2026-12-17.md`, `FULL_SWEEP_RUNBOOK_FRESH_EYES_2026-12-17.md`, `GOOGLE_CALENDAR_DOWNLOAD_FRESH_EYES_2026-12-17.md`, `HERD_WALK_FRESH_EYES_2026-12-17.md`, `HIDE_MODULE_FRESH_EYES_2026-12-17.md`, `IDLE_WORK_FRESH_EYES_2026-12-17.md`, `IMPORT_FILE_NAME_LIVE_FRESH_EYES_2026-12-17.md`, `IOS_STORAGE_ROUTING_FRESH_EYES_2026-12-17.md`, `IPHONE_UPDATE_PAGE_NOT_FOUND_2026-12-17.md`, `KB_REFRESH_FRESH_EYES_2026-12-17.md`, `LEGACY_V4_BACKUP_FIXTURE_FRESH_EYES_2026-12-17.md`, `LIVE_HOSTING_AND_TOPOLOGY_FRESH_EYES_2026-12-17.md`, `MISC_BRIDGE_FRESH_EYES_2026-12-17.md`, `MODULES_AND_OVERLAPS_FRESH_EYES_2026-12-17.md`, `MODULE_FIELD_HOMES_FRESH_EYES_2026-12-17.md`, `MODULE_KEEP_OFF_FRESH_EYES_2026-12-17.md`, `NETWORK_CUT_MID_SAVE_2026-12-17.md`, `OFFLINE_COLD_BOOT_2026-12-17.md`, `OFFLINE_DEEP_LINKS_FRESH_EYES_2026-12-17.md`, `OFFLINE_KEEPER_DAY_2026-12-17.md`, `OFFLINE_SWITCH_NETWORK_LOG_2026-12-17.md`, `OFFLOAD_CANDIDATES_2026-12-17.md`, `OFF_HOURS_FRESH_EYES_2026-12-17.md`, `OLD_DEVICE_AND_BROWSER_FLOOR_FRESH_EYES_2026-12-17.md`, `OWNERSHIP_FRESH_EYES_2026-12-17.md`, `OWNER_REGISTER_DIGEST_FRESH_EYES_2026-12-17.md`, `PEDIGREE_EXPRESS_PLAN_FRESH_EYES_2026-12-17.md`, `PEDIGREE_FROM_BACKUP_FRESH_EYES_2026-12-17.md`, `PLATFORM_RULES_FINDINGS_FRESH_EYES_2026-12-17.md`, `PLATFORM_SHELLS_FRESH_EYES_2026-12-17.md`, `RECAP_FRESH_EYES_2026-12-17.md`, `RECAP_TEMPLATE_FRESH_EYES_2026-12-17.md`, `RED_TESTS_FRESH_EYES_2026-12-17.md`, `REFACTOR_PLAN_WORKSPACE_STORE_FRESH_EYES_2026-12-17.md`, `REMAINING_WORK_FRESH_EYES_2026-12-17.md`, `RULE_DETAILS_FRESH_EYES_2026-12-17.md`, `SCREENSHOT_CLEANUP_FRESH_EYES_2026-12-17.md`, `SETTINGS_STICKY_SAVE_AND_CALENDAR_WORDS_FRESH_EYES_2026-12-17.md`, `SHAPES_AND_WORDS_FRESH_EYES_2026-12-17.md`, `SILENT_CATCH_REASONS_FRESH_EYES_2026-12-17.md`, `START_AS_A_NEW_ASSISTANT_FRESH_EYES_2026-12-17.md`, `START_FAST_FRESH_EYES_2026-12-17.md`, `START_HERE_FRESH_EYES_2026-12-17.md`, `STATE_OF_PLAY_FRESH_EYES_2026-12-17.md`, `STATE_PAGES_FRESH_EYES_2026-12-17.md`, `STORAGE_STRESS_REAL_LITTER_SAFETY_2026-12-17.md`, `SWEEP_RULED_OUT_AND_PHASES_FRESH_EYES_2026-12-17.md`, `TWO_TABS_FIX_FRESH_EYES_2026-12-17.md`, `UNTESTED_AREA_BACKUP_WORKER_2026-12-17.md`, `UPDATE_A16_FOLLOWUP_2026-12-17.md`, `WAKE_CARDS_FRESH_EYES_2026-12-17.md`, `WEEKLY_DOC_SWEEP_FRESH_EYES_2026-12-17.md`, `WHAT_AN_ASSISTANT_CAN_DO_FRESH_EYES_2026-12-17.md`, `WORKER_UPDATE_FRESH_EYES_2026-12-17.md`, `WORK_ORDER_PROTOCOL_FRESH_EYES_2026-12-17.md`, `ADMIN_QUICK_ADD_1_2026-12-18.md`, `HERD_NOBREED_FILTER_1_2026-12-18.md`, `HOME_BANNER_CALM_1_2026-12-18.md`, `INSTALLER_GITHUB_UNREACHABLE_MSG_1_2026-12-18.md`, `NEW_USER_ONBOARDING_TIDY_1_2026-12-18.md`, `SCANNER_PRETAG_1_2026-12-18.md`, `STRESS_MARKED_COUNT_MIXUP_1_2026-12-18.md`, `UNREACHABLE_U5_FRESH_EYES_2026-12-18.md`, `WEIGHT_UNITS_ENTRY_1_FINDING_2026-12-18.md`, `BREED_SPELLING_F10-4.md`, `DURABILITY_KILL_POINTS.md`, `SAMPLE_DATA_AUDIT.md`, `SAVE_FAILURE_VISIBILITY.md`.

## Suggested next step

1. A second-pass chat takes the 41 CHECK files, marks each open item carried or not, and gives the 5 NEEDS a home in a plan or the owner register, or keeps those five files.
2. Then one retirement work order removes the confirmed RETIRE plus CARRIED files. It must also remove their rows from `docs/README.md` and `docs/agent/README.md`, fix inbound links, and run `npm run audit:docs -- --check` and `npm run verify:agent-doc-links`. Move the 7 REFERENCE files first.
3. Do not delete screenshots by this sweep; Kim's 24-hour screenshot rule is separate.

A full 200-row table with the basis for each verdict is in Casey's working folder (`casey/sweep/TABLE.md`); ask Casey for it when the retirement brief is written.
