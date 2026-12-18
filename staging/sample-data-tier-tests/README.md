# Tier sample sets for storage estimates

Invented sample herds for test-driving the app storage estimates on a device in each tier bracket. No real keeper data is used.

## Files

| File | Tier | Animals | Animals with images | Photos | ZIP size | SHA-256 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `tier-1-1000.zip` | Tier 1 · Very small phone | 1,000 | 250 (25%) | 263 | 2,690,202 B (2.57 MiB) | `a10efcc08ca368608bb0e51b347506c292b5ccedd124ae20a09fe6d1a32610d8` |
| `tier-2-3000.zip` | Tier 2 · Everyday phone | 3,000 | 750 (25%) | 788 | 2,775,080 B (2.65 MiB) | `f80ca18ab578836a724e1c131df47e805032521fa0ab412da756a65b090dd196` |
| `tier-3-10000.zip` | Tier 3 · Main phone or tablet | 10,000 | 2,500 (25%) | 2,625 | 3,042,552 B (2.90 MiB) | `e405147014b4a4bd474ee4ec50199835b30534ef662db0a5f5fc2c03cff4aef4` |
| `tier-4-25000.zip` | Tier 4 · Newer phone or tablet | 25,000 | 6,250 (25%) | 6,563 | 3,598,035 B (3.43 MiB) | `783f6cd1202c5d5f5c38f61f66d95cec67fb0307ac5bd109b48eac4e33d96670` |

## Image bands

Each archive stores a small shared pool of deterministic PNG images. Each photo record in `photos/manifest.json` points to one pool image. On restore, the app expands each photo record to its own data URL, so the restored workspace carries the full per-photo bytes.

| Band | Full image | Thumbnail | Unique files | Unique image bytes | Photo records | Decoded bytes across photos | Data URL bytes across photos | Thumbnail data URL bytes across photos |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Compact | 960x720 px | 64x48 px | 8 | 474,659 B (463.5 KiB) | 2,523 | 149,681,983 B (142.7 MiB) | 199,635,690 B (190.4 MiB) | 11,401,470 B (10.9 MiB) |
| Middle of the road | 1280x960 px | 80x60 px | 12 | 1,385,884 B (1.32 MiB) | 7,566 | 873,743,419 B (833.3 MiB) | 1,165,166,920 B (1.09 GiB) | 39,781,124 B (37.9 MiB) |
| Quite large | 2048x1536 px | 96x72 px | 4 | 686,862 B (670.8 KiB) | 150 | 25,749,626 B (24.6 MiB) | 34,336,280 B (32.7 MiB) | 909,748 B (888.4 KiB) |

Per-band unique image byte range:

- **Compact** (960x720 px, thumbnail 64x48 px): 8 unique PNGs, 51,212–69,417 B each (50.0 KiB–67.8 KiB), average 57.9 KiB.
- **Middle of the road** (1280x960 px, thumbnail 80x60 px): 12 unique PNGs, 89,034–151,355 B each (86.9 KiB–147.8 KiB), average 112.8 KiB.
- **Quite large** (2048x1536 px, thumbnail 96x72 px): 4 unique PNGs, 156,725–201,705 B each (153.1 KiB–197.0 KiB), average 167.7 KiB.

## Pedigree depth mix

Depth is the number of ancestor generations the app can follow from the animal. Depth 8 is the deepest chart the app draws; depth 4 is the four-generation group.

| Set | Depth 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `tier-1-1000.zip` | 897 | 12 | 12 | 12 | 54 | 4 | 4 | 4 | 1 |
| `tier-2-3000.zip` | 2,793 | 12 | 12 | 12 | 154 | 4 | 4 | 4 | 5 |
| `tier-3-10000.zip` | 9,428 | 12 | 12 | 12 | 504 | 4 | 4 | 4 | 20 |
| `tier-4-25000.zip` | 23,638 | 12 | 12 | 12 | 1,254 | 4 | 4 | 4 | 60 |

## Estimated sizes

| Set | Estimated full JSON backup | Estimated compact JSON backup | Estimated storage (rolling snapshot estimate) | Estimated collection footprint |
| --- | ---: | ---: | ---: | ---: |
| `tier-1-1000.zip` | 38,653,872 B (36.9 MiB) | 38,254,216 B (36.5 MiB) | 37,908,580 B (36.2 MiB) | 28,576,841 B (27.3 MiB) |
| `tier-2-3000.zip` | 115,917,566 B (110.5 MiB) | 114,721,460 B (109.4 MiB) | 113,696,924 B (108.4 MiB) | 85,709,395 B (81.7 MiB) |
| `tier-3-10000.zip` | 386,571,515 B (368.7 MiB) | 382,587,903 B (364.9 MiB) | 379,170,844 B (361.6 MiB) | 285,834,633 B (272.6 MiB) |
| `tier-4-25000.zip` | 966,552,516 B (921.8 MiB) | 956,595,460 B (912.3 MiB) | 948,061,432 B (904.1 MiB) | 714,687,556 B (681.6 MiB) |

The full JSON backup estimate matches `exportWorkspaceBackupJson` pretty-print formatting with embedded image data URLs. The storage estimate mirrors `estimateSnapshotByteSize` in `src/storage/storageProtection.ts`. The collection footprint mirrors `computeSnapshotCollectionFootprint` in `src/domain/developmentGuardrails.ts`.

## How to load a set

1. Open the app and go to **Import / Export**.
2. Choose **Restore / Replace (.JSON / .ZIP)**.
3. Pick one `.zip` file from this folder.
4. Read the Pre-Restore Inspector and check the workspace name and counts.
5. Press **Confirm & Replace Workspace Data**.

Use replace, not merge. Each file is a complete workspace, so merging it with another workspace would mix two different sets of ids.

## How to regenerate

From the `AskKim/A3-5` repo root, with `AskKim/staging` cloned beside it as `../staging`:

```bash
TZ=UTC npx tsx scripts/generate-tier-sample-sets.ts --out ../staging/staging/sample-data-tier-tests
```

The generator uses fixed seeds and fixed timestamps, so the same images and the same `.zip` bytes come back every run. To check without writing:

```bash
TZ=UTC npx tsx scripts/generate-tier-sample-sets.ts --out ../staging/staging/sample-data-tier-tests --check
```

The generator, the manifest and the how-to page live in `AskKim/A3-5`: `scripts/generate-tier-sample-sets.ts`, `docs/fixtures/tier-sample-sets/manifest.json` and `docs/fixtures/tier-sample-sets/README.md`.

## Notes

- Every animal, name, tattoo, pedigree link and image is invented. No real keeper data is used.
- Each .zip stores a shared pool of deterministic PNG images; each photo record points to one pool image. On restore, the app expands each photo record to its own data URL, so the restored workspace carries the full per-photo bytes.
- estimatedBackupJsonBytes is the pretty-printed full JSON backup with embedded images, matching exportWorkspaceBackupJson formatting. estimatedBackupCompactJsonBytes is the compact JSON equivalent.
- estimatedStorageBytes mirrors estimateSnapshotByteSize in src/storage/storageProtection.ts. estimatedCollectionFootprintBytes mirrors computeSnapshotCollectionFootprint in src/domain/developmentGuardrails.ts.
- The 10,000 and 25,000 sets have full JSON backups above the app 150 MB JSON import limit; use the .zip files.
- No app estimate, ceiling, gate or budget was changed.
