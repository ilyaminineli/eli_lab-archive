# Archive integrity console — N19 implementation

Date: 26 December 2026  
Branch: `main`  
Mode: read-only diagnostics; no YouTube or canonical archive data is modified.

## Implementation

Added `pgs/integrity.html` and `scr/catalog/integrity.js`, with styling in `css/style_main.css`. The existing media shelf links to the new console. The page reads:

- `data/works.json`
- `data/media.json`
- `data/video_context.json`
- `data/video_relations.json`
- `data/asset_candidates.json`
- `data/site_status.json`

The console distinguishes canonical work links from source-only video records, compares the context and relation registers, identifies invalid work IDs, flags zero-duration source records, and exposes a separate opt-in list of works without selected display media. Asset-candidate matches remain suggestions only. Search and finding filters are URL-addressable.

## Baseline discovered during implementation

| Check | Current archive-register result |
|---|---:|
| Public work records | 151 |
| Private work records | 5 |
| YouTube provenance rows | 126 |
| Canonical joins in `video_relations.json` | 79 |
| Source-only rows in `video_relations.json` | 47 |
| Context / relation disagreements | 3 |
| Invalid canonical work IDs | 0 |
| Media index entries | 156 |
| Works with selected display files | 0 |
| Zero-duration video rows in the archive source register | 2 |
| Asset-candidate entries | 103 |
| Rows matching legacy contact/support phrase heuristics | 16 |

### Three canonical-link disagreements

The two video registers disagree on these records:

| Video ID | `video_context.json` | `video_relations.json` |
|---|---|---|
| `qn902QYS6ik` | no canonical ID | `thirty-five-elias-adams` |
| `155inL5YMjI` | no canonical ID | `hehd` |
| `m5F8hrWrmro` | no canonical ID | `m3adows` |

The site status snapshot reports 79 canonical joins, matching `video_relations.json`. Do not change either register automatically; inspect provenance and reconcile the three rows deliberately.

### Interpretation cautions

- The 16 legacy-copy matches are **heuristic signals**, not 16 confirmed metadata defects. They are generated from phrases in the archive export; compare against current YouTube metadata before proposing any edit.
- The two zero-duration rows are source-register observations. The live YouTube state may have changed; in particular, ASMR Nuggets has since been made unlisted. The console does not infer current privacy.
- Zero selected display files means `data/media.json` has no selected display files registered. It does not prove that staged folders or original files are absent.
- The archive asset-candidate file contains 103 proposed matches. These are not verified files or canonical relations.
- The DVAR record (`LKpVG9MCpA8`) is elevated as the next source-media review. Its source record is still unlinked to a canonical work and the archive has no selected display media coverage. Actual video playback / original source export is still required before describing its imagery or sound.

## Scope and safety

The console is read-only. It does not call YouTube APIs, change privacy, rewrite metadata, assign canonical work IDs, delete records, or validate remote GitHub folder contents. It does not claim to inspect video playback. No archive records were altered as part of this implementation.

## Next sequence

1. Supply or recover the original DVAR video / representative source stills and inspect the actual visual sequence.
2. Resolve the three context/relations disagreements with provenance evidence.
3. Review CAKELINK's zero-duration record separately; retain its unresolved state until its meaning is clarified.
4. Refresh `data/site_status.json` only after a deliberate source-data reconciliation.
5. Continue media recovery with an explicit selected-file workflow rather than treating empty display lists as missing originals.
