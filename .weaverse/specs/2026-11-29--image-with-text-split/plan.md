# Implementation plan

1. Add an independent parent schema and five limited leaf schemas. Keep the parent preset aligned with leaf defaults so SDK Section Preview and Studio can build the same flat tree.
2. Render authored copy in order and move image references into the media slot. Keep Studio selection attributes on all six registered elements. Show an editor placeholder for existing blank blocks.
3. Reuse the heading level helper, vertical padding helper, SectionAction, Primary Button, and existing speaker asset. Apply card geometry, image clipping, and CTA timing in the Split section.
4. Add the six types immediately after the legacy family in both registries and the server registry fixture. Cover SDK preview rendering, blank and deleted blocks, image positioning in the DOM, alternative text, and CTA links with focused tests.

## Verification

Use the default Theme Page width of 1400px. In the measurement fixture, override the paragraph with the exact frame copy below and set the CTA URL to `/collections/new-arrivals`. These values are for measurement only.

> Dr. Oreo Coke is a MilkyWay aesthetics doctor, world-renowned for her anti-inflammatory philosophy and non-surgical anti-aging approach to a healthy and youthful complexion, firmly rooted in every science-based formula from her eponymous skincare brand.

- At 1728px, check a centered 1320 × 640px card with equal columns, 64px panel inset, 80px section padding, and vertically centered copy. At 1024px and 1440px, check that longer copy grows the card.
- At 834px, check a 24px gutter, 786px card and 393px columns with 40px panel padding and 64px section padding. Confirm the image follows the copy height. The mock copy and active CTA give a reference height of about 434px.
- At 430px, check a 20px gutter, 40px vertical and 36px horizontal panel padding, 48px section padding, and a 390 × 240px image after the text. The mock panel height is about 434px.
- Check 4px between adjacent Subheading and Heading, 32px between other visible blocks, focus-visible on the CTA, 400ms color transitions, and reduced motion.
- In Studio, add Split and compare its preset with SDK Section Preview. Select all six items, clear and select existing blanks, reorder copy, remove the image, and verify that removed blocks stay absent. Inspect the legacy three Stories in both published and draft views without persisting an external change.

## Deferred work

The parent owns automated checks and browser QA. The section has no loader or route fixture.

## Files touched

- `src/sections/image-with-text-split/`
- `src/lib/weaverse/components.ts`
- `src/lib/weaverse/section-schemas.ts`
- `tests/image-with-text-split.test.ts`
- `tests/fixtures/weaverse-server.mjs`
- `.weaverse/specs/2026-11-29--image-with-text-split/`
