# Scrolling Text

- Status: Implemented and verified locally and in a temporary Studio draft; not published
- Owner: SoundX maintainers
- Created: 2026-11-29
- Last Updated: 2026-11-29

## Original Prompt

[Homepage sections · issue #3](https://github.com/Weaverse/SoundX/issues/3) covers the approved electronics and technology homepage and editorial sections, their editable Weaverse schemas, and responsive and missing-content verification. The standalone Scrolling Text request specifies an M1 preset with one Phrase and five Icon items, three responsive layouts, exact photo and glyph exports, and storefront playback for desktop M1 and M2.

## Summary

M1 renders phrases over two independently editable photos. M2 is a full-width phrase band. M3 renders icon items in authored order. Switching layouts changes which records render and keeps their saved IDs and settings. M1 and M2 move left at 430.6 and 144 px/s respectively on eligible desktop storefronts. Studio, Section Preview, reduced-motion, smaller viewports, and M3 use native scrolling.

| Layout | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| M1 | 1604:17775 | 1634:18712 | 1634:20085 |
| M2 | 1650:18505 | 1671:21919 | 1671:21921 |
| M3 | 1883:22518 | Approved at 834 px | 1883:22564 |

The approved default M3 text and background colors have 2.11:1 contrast. The implementation preserves those values and exposes both colors as section settings.
