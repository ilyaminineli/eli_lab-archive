# Data architecture

- `client_orders.json` — private client-site provenance kept outside the personal art-practice manifest and relation graph.
- `site_status.json` — canonical current system snapshot for UI status and archive counts.

## Canonical work data

`works.json` is the machine-readable master index. Each work has one stable `id` and may reference several mediums, contexts, sources and related works.

Private records use `visibility: "private"` and are excluded from public rendering.

## Relations

`relations.json` stores edges between works, people and places. Use it instead of duplicating collaborators or institutional context into every page.

## Themes

`themes/*.json` stores thematic indexes. A theme points to work IDs; it does not create duplicate work records.

## Source rule

Keep source URLs with the record. Search/social traces can be candidates; primary project repositories and institutional records should be preferred for canonical metadata.

## Aliases and video joins

- `aliases.json` — old titles and labels mapped to canonical work IDs.
- `video_relations.json` — YouTube source-row joins to canonical works where a first-pass relationship is established.
- `video_context.json` — structured 126-row YouTube descriptions, source links and credit-line context for record pages.
- `asset_candidates.json` — conservative machine-generated matches from the 595-image inventory; candidates require manual review.
- `dossiers.json` — structured detail scaffold for every canonical work.
- `csv_entities.json` — exact naming, role and limited persona observations from the YouTube CSV.
- `video_links.json` — cross-video links extracted from descriptions.
- `assets.json` — 595-image inventory from the historical visual archive.
