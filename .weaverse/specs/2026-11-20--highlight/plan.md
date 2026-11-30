# Plan

- Keep the existing Highlight, Technology, and Benefit types. Register singleton Heading and Label children and seed the flat preset for both layouts.
- Switch header sources through the saved `useContentBlocks` setting. Keep legacy inline data and card identities, and never recreate deleted rows.
- Match the approved Technology desktop frame using Theme Page width and H4 typography. Keep tablet, mobile, Benefit cards, and existing card interaction unchanged.
- Verify native SDK order, Studio selection and editing, custom logo/alt, round-trip layout changes, ID and deletion persistence, responsive geometry, heading tokens and input behavior. Complete save/reopen only when an authorized test draft is reachable.

Files touched: `src/sections/highlight/`, client/shared schema registration in `src/lib/weaverse/`, `tests/highlight.test.ts`, `tests/fixtures/weaverse-server.mjs`, and this spec.
