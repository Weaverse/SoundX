# Layout controls for four sections

- Status: Implemented and verified in Studio draft; not published
- Owner: SoundX maintainers
- Created: 2026-11-28
- Last Updated: 2026-11-28

## Original Prompt

[Issue #3: Implement the homepage and editorial sections](https://github.com/Weaverse/SoundX/issues/3) requests approved layouts and merchant-editable presentation settings. This follow-up approves only two section-level controls, Content width and Vertical padding, for Collection, Articles, Image Hotspot, and Countdown.

## Summary

Use SoundX's existing layout vocabulary. Fixed follows Theme Settings → Page width. Stretch keeps responsive gutters; Full page removes frame gutters. Design default and a missing value retain each layout's original behavior. Layout controls must not alter section backgrounds, children, resource selection, or card, media, timer, and panel internals. The full-width Countdown keeps its media and dark background full bleed while the width control sizes its offer; its outer padding does not replace the offer's internal padding.
