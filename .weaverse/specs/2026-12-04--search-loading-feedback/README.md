# Search loading feedback

- **Status** — Implemented. Local Chromium verified; Studio not tested.
- **Owner** — SoundX
- **Created** — 2026-12-04
- **Last Updated** — 2026-12-04

## Original Prompt

The implementation request came through OMP. No issue URL was supplied. The
request covers opening Search from the drawer and inline form, updating Search
filters and sort, and showing a retryable Load More error below the existing
button. Preserve the native GET path, the authored Studio composition, and
the existing pagination behavior.

## Summary

Add localized, in-place feedback. Keep the toolbar and old results legible
while updating. Preserve the Load More link and use the same link to retry.

Pilot `21e920c0` keeps loading feedback next to its existing pagination
control. Forward `9b95aded` keeps a plain server-backed GET search and
separate empty/result states. SoundX combines those patterns without a
full-page skeleton or a second retry button.
