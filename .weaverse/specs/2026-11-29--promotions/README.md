# Promotions

- Status: Implemented with SDK render tests. Browser and Studio acceptance pending.
- Owner: SoundX maintainers
- Created: 2026-11-29
- Last Updated: 2026-11-29

## Original Prompt

[Homepage and editorial sections · issue #3](https://github.com/Weaverse/SoundX/issues/3) requests approved homepage sections with editable Studio schemas, responsive layouts, and missing-content states.

## Approved follow-up

Add Promotions · Tiles as a full-bleed grid with four ordered tiles for Speakers, Soundbars, TV Sets, and Accessories. Rename the existing Image with Text entry to Promotions · Story using its existing storage type. Keep Image with Text · Split and Promotion Grid as separate entries.

Design references are [desktop](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1898-19219), [tablet](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1898-22423), and [mobile](https://www.figma.com/design/oJ1u6eu6ZPxP9FY3BFcipu/Theme-Electronics---Tech?node-id=1898-22473).

## Summary

The SDK materializes four flat tile presets with existing SoundX image assets. Each tile owns its image, alt text, focal position, heading and level, description, colors, and CTA. A tile with copy and no image uses the dark media token. An empty tile stays selectable on the editor canvas and is omitted on the storefront.

A fine pointer on desktop reveals the copy and flat overlay on hover. Tabbing to a valid CTA reveals the same content and preserves the button focus outline. Tablet, mobile, coarse-pointer layouts, Studio, and SDK Section Preview show expanded tiles. Mobile hides the description. CTAs with blank or invalid URLs appear inactive in Studio and SDK Section Preview.

The November 30 follow-up removes the standalone Promotion Grid and displays
the separate split-layout section as Image with Text.
