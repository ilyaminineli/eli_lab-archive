# Archive data correction — tensh1 YouTube ID — 19 December 2026

**Repository:** `ilyaminineli/eli_lab-archive`  
**Branch:** `main`  
**Work:** `↹➑∑∷ᆰ⇝ tensh1`  
**Correct YouTube ID:** `-0PSfYzfCto`  
**Canonical URL already present in source data:** `https://www.youtube.com/watch?v=-0PSfYzfCto`

## Finding

The CSV row and three derived JSON records contained an erroneous leading apostrophe in the `videoId` field:

`'-0PSfYzfCto`

The same row's watch URL and thumbnail URL already contained the correct identifier without the apostrophe. The YouTube catalogue record confirms the video title `↹➑∑∷ᆰ⇝ tensh1`, publication date `2020-03-21T21:05:19Z`, and description `Countdown 9`.

This is an identifier serialization / data-entry error, not a change to the video's title or description.

## Corrected files

- `Ilya-Minin-Eli.csv` — corrected the Video ID cell; retained the watch URL, date, duration, view count, description and thumbnail.
- `data/video_context.json` — corrected `rows[].videoId`.
- `data/video_candidates.json` — corrected `rows[].videoId`.
- `data/video_relations.json` — corrected `rows[].videoId`.
- `VIDEO_CATALOG_MAP.md` — corrected the generated YouTube watch URL.
- `research/audit/video-unclassified.md` — corrected the listed ID.

No work identifier was invented: `tensh1` remains a candidate work, not a confirmed canonical work. The title and short description remain unchanged.

## Verification

- All three JSON files parse successfully after the edit.
- Each corrected file now contains `-0PSfYzfCto`.
- The malformed `'-0PSfYzfCto` occurrence is absent from each corrected file's read-back.
- No YouTube metadata or visibility was changed by this archive-data correction.
