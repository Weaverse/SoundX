# Image with Text

- Status: Implemented for review
- Owner: SoundX maintainers
- Created: 2026-11-29
- Last Updated: 2026-11-30

## Original Prompt

[Homepage sections · issue #3](https://github.com/Weaverse/SoundX/issues/3) requests the homepage sections and their editable Studio schemas. The approved Split follow-up requests a single image and copy card with five flat blocks in the order Subheading, Heading, Paragraph, Button, and Image.

Figma references are [desktop](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1650-18716&m=dev), [tablet](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1664-20886&m=dev), and [mobile](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1671-20613&m=dev).

## Summary

Split has one section control for vertical padding. Merchants can reorder the copy blocks and remove any block. An authored image always occupies the media slot after the copy in the DOM. Copy fills the card if the image is absent on the storefront. Image settings include optional mobile art, focal position, and alternative text. An explicit blank alt marks the image as decorative. A CTA with a blank or invalid destination is inactive in Studio and SDK Section Preview and absent on the storefront.

The Studio title is Image with Text. Its stored type remains `image-with-text-split`. The three legacy Story presets remain on their original stored type, displayed as Promotions · Story.
