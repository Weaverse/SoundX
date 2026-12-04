# Homepage loading feedback

- **Status** — Implemented and verified on localhost
- **Owner** — SoundX
- **Created** — 2026-12-04
- **Last Updated** — 2026-12-04

## Original Prompt

[SoundX issue #4](https://github.com/Weaverse/SoundX/issues/4) asks to cover
loading, empty, error, sale and sold-out states, plus approved product card
interactions. The follow-up asks for loading feedback when returning to the
homepage, using Pilot and Forward as references.

## Summary

Show a thin progress bar on pending links to the homepage. Pilot (`21e920c0`)
and Forward both place the bar above the page that is still visible. Following
the user's report of a blank body during navigation, the homepage now resolves
its composition before swapping the current view. The SoundX bar follows the
theme accent and the browser's reduced motion preference.
