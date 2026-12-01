# Implementation plan

1. Define a shared schema for the layout, video, responsive posters, text, and CTA.
2. Implement the responsive media and content overlay. Play the decorative video muted and on a loop. Use the poster when reduced motion is enabled or playback is unavailable.
3. Register the section in Weaverse and verify schema and rendering.
4. Review actual playback and crops in Studio with merchant-selected media.

## Files touched

- `src/sections/video/`
- `src/lib/weaverse/components.ts`
- `src/lib/weaverse/section-schemas.ts`
- `tests/fixtures/weaverse-server.mjs`
- `tests/video.test.ts`
