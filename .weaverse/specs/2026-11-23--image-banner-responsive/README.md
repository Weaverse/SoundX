# Image Banner responsive update

- Status: Implemented for merchant review
- Owner: SoundX maintainers
- Created: 2026-11-23
- Last Updated: 2026-11-27

## Original Prompt

Compare the latest desktop, tablet, and mobile Image Banner frames with the first implementation, then implement the updated design under [homepage issue #3](https://github.com/Weaverse/SoundX/issues/3).

- Desktop Figma node 1485:17267
- Tablet Figma node 1569:16351
- Mobile Figma node 1582:17307

## Summary

Update the Bottom split layout using the matching default image and responsive proportions, gutters, and overlay from Figma. Keep the existing Studio image and button settings.

Both layouts expose Content width and Vertical padding in Studio. Each setting defaults to the approved design, including for saved sections without the new fields.

The Studio preset now creates five direct content blocks: Eyebrow, Heading,
Description, Primary CTA, and Secondary CTA. A saved tree flag keeps the
original section-level fields editable on prior banners without migration.
Layout, media, overlay, and scrolling text remain section settings.
