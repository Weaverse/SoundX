# Plan

1. Read desktop/mobile Figma contexts and existing section/data code — done.
2. Add a fourth layout option and hide unused heading/link controls — done.
3. Render four staggered, seamless scrolling rows from existing loader data, preserving Studio identity once per authored child — done.
4. Add desktop-only hover image behind the text and purple text feedback; respect reduced motion — done.
5. Verify code and loader-to-render behavior — passed (format/lint/typecheck, 62 tests, production build and diff check).
6. Review desktop/mobile appearance and Studio selection/editing in browser — pending.

## Files touched

- src/sections/collection-list/{schema.ts,index.tsx,collection-item.tsx,collection-marquee.tsx,collection-list.css}
- tests/collection-list.test.ts
- This spec folder

## Implementation decisions

Collection data and optional custom images remain merchant supplied; no fixed sample imagery or new Shopify queries. Four rows repeat the selected collections, offset and reorder them for visual variety. One full list remains keyboard-accessible; decorative repetitions remain clickable for pointers. Motion pauses on hover or keyboard focus. The existing loader and registries already cover these section/block types, so no registration changes are needed.

Figma specifies 64px titles, 24px counts, 80px gaps, 24px row padding and section padding of 80px desktop/48px mobile. The hover screenshot supplies the purple text and central image appearance; 350ms fade/scale motion is an implementation choice for review. Animation timing is 70s per collection cycle, also subject to visual review. No external content changes or commit authorized for this addition.
