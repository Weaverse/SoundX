# FAQ implementation plan

## Implemented

1. Register the FAQ and four namespaced block types in the client and shared schema registries. Seed nine preset peers and keep schema content defaults blank.
2. Read authored child IDs and live block snapshots. Preserve explicit clearing and filter storefront visibility before allocating the intro and question panel.
3. Render native question buttons with ID-based single selection, unique answer relationships, inert collapsed panels, and reduced-motion styles.
4. Style the responsive card with existing heading, vertical padding, width, typography, and color tokens. Use the exact exported glyph paths with theme-driven stroke colors.

## Verification

- Automated rendering covers both editor modes, saved preset suppression, blank edits, opt-in content, child order, unique panel IDs, ARIA state, duplicate default candidates, deletion, and escaped multiline answers.
- Browser verification covers the preset geometry at 1728, 834, and 430 px. Expected card sizes are 1400×654, 786×892, and 390×1109 px. Card height follows content.
- Studio verification covers all five types in the outline, editing and clearing content, dragging an active row, deleting or disabling the active row, and editing visibility. Use a non-persisted session.
- Browser interaction checks cover click, touch, Enter, Space, hover, focus visibility, and reduced motion.

## Deferred work

Saving and reopening in Studio requires an approved test draft. The local preview for the dedicated test page returned HTTP 404; the live Studio checks used unsaved Home edits and did not write them back. No external data changes or publication are part of this implementation.

## Files touched

- `src/sections/faq/`
- `src/lib/weaverse/components.ts`
- `src/lib/weaverse/section-schemas.ts`
- `tests/faq.test.ts`
- `tests/fixtures/weaverse-server.mjs`
- `.weaverse/specs/2026-11-29--faq/`
