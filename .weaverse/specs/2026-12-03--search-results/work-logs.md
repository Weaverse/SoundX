# Work log

## 2026-12-03

- Reviewed the issue, repository guidance, installed integration documentation, Forward and Pilot search routes, and the approved Figma screenshots, layout bindings, and reactions.
- Implemented the product-only search reader, route-owned header and listing, optional Weaverse content, and shared browse integration on `codex/collection-search-discovery`.
- Preserved the predictive drawer and blank GET route. Left changes in the workspace for the OMP handoff.
- Passed `bun test tests/search-results.test.ts tests/search-suggestions.test.ts` with two passing tests. The fixture renders populated and blank HTML without scripts and checks real reader variables, native links and forms, settings defaults, and append endpoint responses.
- Passed targeted Biome formatting and lint checks for 18 touched code and fixture files. Passed a temporary TypeScript project scoped to the Search route, append handler, and Search Results test entry.
- Preserved `weaverseIncarnation` through Search browse links after checking the Studio request. The regression verifies it survives filter and sort changes without carrying old cursors.
- Live Shopify: `/search?q=a` showed 16 of 32, In stock showed 16 of 28, and ascending price plus Load More showed 28 of 28. Back/Forward restored 16/28 cards; a fresh request to the cursor URL showed the next 12. Append kept the previous 16 in order, preserved `scrollY=2308`, and focused the first new card when the button disappeared. An injected HTTP 503 kept the 16 visible; retry against the live endpoint reached 32 of 32.
- Chromium at 1728/834/430 px measured 1416/786/390 px grids, 4/3/2 columns, desktop input 600×49 px, and heading 44/55 px on desktop versus 37/48 px on tablet and mobile. An isolated theme-settings fixture verified all four alignments plus missing settings with long text. Mobile touch, Escape and focus return, reduced motion, native GET without JavaScript, and both empty states passed. The catalog had a sold-out product but no sale variants; there was no second locale or authored `/search` page to verify in Studio.
- Passed `bun run format:check`, `bun run lint`, `bun run typecheck`, `bun run test` (218 tests), `bun run build`, and `git diff --check`.

### Issue #4 follow-up

- Loaded the canonical Search CUSTOM composition in both query states. Weaverse Hydrogen 6.2.0 generates a `fallback_page_` ID when the page is missing. The Search loader also recognizes explicit fallback metadata. Both forms of fallback are reserved for Search Design Mode.
- Used the existing SDK renderer and root provider. The renderer's Studio binder receives the root store, and the Search proxy forwards Studio options for the existing root config read. The fixture invoked the installed binder and observed a theme setting notification in the shared store across both query states.
- Passed `bun test tests/search-results.test.ts tests/search-suggestions.test.ts` with two passing tests. Applied targeted Biome formatting. Full repository checks and browser verification of the Studio picker, selection, and responsive alignment remain with the parent.
- Chromium reproduced a new empty SDK page ID on each query and a dropped unsaved section. Kept Search browse parameters out of the Studio runtime identity and stabilized the synthetic root. Verified adding Highlight (four Benefit cards), selecting by ID, reordering, hiding, removing, and switching to `q=head` and back without losing the remaining unsaved section.
- Confirmed the real Studio picker on blank and populated Search. The local fixture verified that two saved sections appear below the route UI in the same order on both storefront URLs and that the hidden one stays absent. No real Studio data or settings were modified.
- Updated the shared SDK theme store in Chromium. The global text color persisted across both states; Results heading alignment changed only the results heading and Design default computed as center/left/left at 1728/834/430 px.
- Live Shopify with Studio query parameters: `q=a` returned 16/32; In stock returned 16/28; price sort plus Load More reached 28/28. The URL, scroll position, and Back/Forward were verified. Passed `bun run format:check`, `bun run lint`, `bun run typecheck`, `bun run test` (218 tests), and `git diff --check`.
