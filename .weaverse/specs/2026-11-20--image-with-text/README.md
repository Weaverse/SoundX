# Image with Text

- Status: Implemented for review
- Owner: SoundX maintainers
- Created: 2026-11-20
- Last Updated: 2026-11-27

## Original Prompt

Review the desktop and mobile Image with Text frames and propose a Studio schema for the single layout under [homepage issue #3](https://github.com/Weaverse/SoundX/issues/3).

- Desktop Figma node 1720:22186
- Mobile Figma node 1720:22214

## Follow-up

Implement the section with Figma defaults for every setting, independent desktop and mobile corner controls, and image zoom on hover.

The 2026-11-23 design review adds a two-column tablet layout and confirms three desktop stories with separately editable headings. The current Figma references are desktop 1907:20814, tablet 1914:19419, and mobile 1914:19450.

The 2026-11-27 Studio update moves the three preset rows into direct Story
blocks. Each Story owns its Image, Subheading, Heading, Paragraph, and Button.
The section keeps its layout and corner settings. Previously saved sections
retain their original settings and content without migration.

## Summary

Display merchant-authored copy, calls to action, and responsive imagery. Desktop can scroll through three stories in one viewport. Tablet shows the primary story with text on the left and the image on the right. Mobile puts the primary image above the text. Storefront product and collection data are outside the section's data contract.
