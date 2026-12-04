# Work log

## 2026-11-30

- Invoked Codex with the workspace-write sandbox for the grid first. Measured the live `/collections` grid before the Weaverse registration. The Tailwind Turbopack rule processed CSS Modules as ordinary CSS and dropped the class mapping; using scoped stylesheets restored the intended layout without changing configuration.
- Chromium measured 6/4/2 columns, square 160 px media (desktop within 0.02 px), 36 px from media to labels, 64/47/40 px column gaps, 48 px row gaps and 80/80/48 px vertical padding at 1728/834/430 px. All widths had zero page overflow. At 320 px the circles reduced to 120 px and the longest existing Shopify title wrapped within its slot.
- The configured Theme Page width is 2000 px in the connected environment. The desktop wrapper honored its 1480 px cap and preserved 40 px inset on both sides; Theme Settings were not modified.
- The real Shopify catalog rendered 12 unique links on page one and 2 more after Next; no Next appeared on page two. Browser Back returned the original 12 links and URL. One Tab stop per tile and a 2 px keyboard outline were observed. Desktop hover settled at 0.7724 scale with a 500 ms ease-out transition; reduced motion disabled the transition without removing the interaction state.
- The installed SDK resolved an authored `COLLECTION_LIST` in both storefront and design mode (HTTP 200), containing the old `collection-list`, `heading` and `collections-items` types. The new directory is not inserted automatically. The final ordinary `/collections` responded with HTTP 200 but no directory because the current composition does not include it.
- The standalone SDK Section Preview exposed the Directory's Studio identity and default padding with an editor message, no synthetic collection tiles. Preview on `/collections` passed real route data through the provider: 12 and 2 tiles for the two cursors, with no next link on the latter.
- On the real Studio Collection list page, added the section without saving. Its 2 px selection outline matched its exact DOM bounds. Small, Large and Design default applied 64, 96 and 80 px respectively at the desktop editor width, keeping the same section ID and 12 Shopify tiles. Reload removed the unsaved section. No drafts were saved or published.
- An isolated regression covers the missing-image and long-title output, pending/empty/error messages, cursor encoding, registry gating and SDK Preview. Formatting, lint, TypeScript/GraphQL, all 45 tests and whitespace checks passed. The original worktree build hit a Turbopack port binding restriction while compiling the header CSS. The same production command succeeded on an isolated snapshot of the intended patch without local agent configuration.

### Two-way pagination follow-up

- Claude Code (Medium) measured the reference Nav at 46 px with a 20 px glyph and theme background/text bindings. Dev Mode confirmed the 2 px rounded arrow stroke, 5% drop shadow, and a 1 px Text main hover border (Smart Animate, 300 ms ease-out; variant `1170:12925`). The Directory keeps the controls centered below the grid, not over the tiles.
- Checked the real SDK Section Preview on `/collections`: Next loaded two items from the initial twelve, Previous restored exactly the same twelve in order, and reload and browser Back/Forward restored their respective groups. All 14 handles were distinct. Public and SDK Section Preview parameters survived without mixing cursor directions. The fixture covers one-page catalogs, missing cursors/images, and stripping draft/revision parameters.
- Chromium measured the unchanged 6/4/2-column grid, ~160 px tiles and 36 px title gaps at 1728/834/430 px, with no overflow. The arrows were 46 px with 20 px glyphs and a 48 px gap below the grid. Verified hover, 2 px keyboard focus, Enter navigation, reduced motion, and wrapping of the longest real title at 320 px.
- Real Studio: Add section inserted the Directory with 12 tiles and one Next arrow. The outline matched its bounds; padding changed 80 → 64 → 80 px on the same ID. Reload discarded the test instance without saving or publishing. The authored storefront composition remains unchanged.
- The requested format, lint, TypeScript/GraphQL, test (45 passed), production build, and whitespace checks passed. Automated verification used an isolated snapshot without local agent configuration; whitespace was also checked in the worktree.

### Root DOM props and side pagination

- Reproduced the React warning in the SDK render fixture by providing `dataContext` on the authored root. Registered a theme `main` that filters DOM props through `elementAttributes()` and retains root Studio identity. The regression fixture verifies the root attributes and the absence of `dataContext` in the HTML.
- Moved Previous and Next to the sides of the grid, centered vertically. Reserved space for arrows on paginated pages at narrower widths. Local SDK Section Preview measured a 6 px horizontal gap between the grid and arrow and exact vertical centering at 1728, 834, and 430 px. Next and Previous navigated between 12 and 2 Shopify collections, and the browser logged no `dataContext` warning.
- Formatting, lint, TypeScript/GraphQL, all 45 tests, and the whitespace check passed. Studio was not exercised for this follow-up.

### In-place pagination

- `/collections` server-renders the first 12 items and passes the original request query into Weaverse. Side buttons swap only the directory grid. The public, same-origin cursor endpoint reuses the server-only Shopify reader. Loaded pages stay in memory until the grid unmounts, and a delayed or failed request leaves the current items visible.
- Local browser, live Shopify: 12 → 2 → 12 → 2 with one API request and no document navigation. The preview query, scroll position, and header/footer nodes stayed unchanged. Refresh restored the original 12. The controls were centered on the current grid at 1728, 834, and 430 px without page overflow.
- Chromium with a deliberately held 503: Enter/Space could not start a duplicate request while loading, the current items stayed visible, and retry succeeded against live Shopify. Keyboard focus moved to the remaining arrow at each end. Reduced motion removed the arrow transition. The regression fixture separately covered a single-page catalog, missing cursors, forward/backward reads, and server errors.
- Format, lint, TypeScript/GraphQL, all 45 tests, the production build, and whitespace checks passed. The build used an isolated copy of application and test changes. Studio and the published storefront were not rechecked or modified.

### Directional slides and symmetric arrows

- Added clipped 300 ms ease-out slides in both directions. Requests keep the current group visible; paging remains locked until the slide finishes. Reduced motion skips the slide. Both arrows use the same frame, with the shorter group centered in the preserved space so it stays visible without changing scroll.
- Chromium local SDK Preview with real Shopify data measured 12 → 2 → 12 tiles at 1728, 834, and 430 px. Both slides measured 300 ms in the requested directions. The gap was 6 px on each side; button sizes were 46/46/36 px. URL and scroll were unchanged, and images never caused document overflow. A browser middle-page fixture verified that the two arrows share the same height and vertical position. A held request, 503, rapid input, retry, keyboard focus, hover, and reduced motion were checked.
- Format, lint, TypeScript/GraphQL, 45 tests, production build, and whitespace checks passed. Studio and the published storefront were not rechecked.

### Responsive pagination placement

- Below 768 px, the pagination row is centered 48 px below the grid, with a 12 px button gap and no lateral reservation. Shorter groups are aligned toward the row within the reserved grid height so the new items remain visible without changing scroll. From 768 px, the arrows retain their 6 px side offsets and vertical centering.
- Chromium local SDK Preview with live Shopify data verified first and last groups, both slide directions, fixed controls, unchanged scroll and URL, and no horizontal overflow at 430, 767, 768, 834, and 1728 px. A network fixture covered both buttons together and an absent navigation row. Enter/Space and visible focus were verified at 430 px.
- Format, lint, TypeScript/GraphQL, all 45 tests, the production build, and whitespace checks passed.

### Full catalog in one grid

- Replaced client pagination with a forward-only Storefront connection read in batches of 250. The server keeps the first occurrence of each GID in Shopify order and returns only after the final batch. Deleted the directory-only endpoint, controls, slide, client cache, and pagination copy; kept the provider, Studio schema, and tile behavior.
- The fixture verified three batches, cursor order, duplicate GIDs, failed subsequent requests (including GraphQL errors with partial data), and missing, blank, or cycling cursors. It also verified no partial grid on failure and exact Weaverse preview query forwarding.
- A separate live Storefront query returned 14 collections in a single batch. Chromium found the same 14 in order in one grid at 1728/834/430 px: rows 6+6+2, 4+4+4+2, and seven rows of two, with centered final rows and no horizontal overflow. Images remained lazy, hover and keyboard focus worked, and scrolling reached the footer. The local composition did not have Ads. Clicking a tile reached the existing collection URL, which returns 404 until the detail route is implemented.
- Format, lint, TypeScript/GraphQL, 45 tests, the isolated production build, and whitespace checks passed. The retired endpoint returned 404. Studio and the published storefront were not rechecked.

### Content width

- Added Fixed and Full width under Layout, matching Ads. Fixed and older sections without the setting retain the previous width. Full width expands the inset grid and distributes equal slots without enlarging tiles beyond 160 px or changing row counts or catalog order.
- Chromium used 14 live Shopify collections and a 2000 px theme Page width. Fixed was capped at 1480 px with a 1280 px grid. Full width used 1920/1840 px and 2560/2480 px for section/grid respectively, with the two-item final row centered in both cases. Tablet and mobile kept four and two columns with no horizontal overflow.
- On the existing Collection List section in Studio, the control switched the canvas from a 1480 px section to 1943 px and back without saving. Save/reopen and the published storefront were not tested.
- Format, lint, TypeScript/GraphQL, all 46 tests, and the isolated production build passed.

### Highlight Benefit cards on Collection List

- Ported Highlight and its seven referenced assets from `feat/homepage-sections` without changing its schema IDs or shared preset. Reused this branch's heading and Weaverse element helpers and brought over the missing interaction helper. Extended the existing client/server registration and its fixture without changing Collection Directory or Ads.
- Studio's Collection List Add section menu showed Highlight as a parent item and did not show its children as independent sections. The default SDK Section Preview on `/collections` yielded eight Technology and four Benefit items with unique IDs. A disposable local copy of the SDK preview set Benefit cards and the requested two intro strings for this instance only.
- Chromium rendered four, two, and one Benefit cards per row at 1728, 834, and 430 px. The four card copies and package/clock/package/chat glyphs matched Badges frame `4058:59950`. At desktop the unchanged port used 332 px cards and `#F4F4F6` on the section instead of the design's 312 px card calculation and `#F3F1F3` fill; the 24 px grid gap, 32 px card padding, and 16 px radius matched. No tablet or mobile design was supplied.
- Format, lint, TypeScript/GraphQL, all 46 tests, and the isolated production build passed. No Studio content was edited or published. The saved composition and published storefront were not changed to add this instance.

### 2026-12-01 — Synchronize Issue #4 with the homepage merge

- Fast-forwarded `codex/collection-search-discovery` to `origin/main` at `d900479` after saving the local work in a Git stash. Highlight and its assets matched the merged files byte for byte.
- Restored local work and integrated Collection Directory and Ads with the merged registries, Shopify readers, and shared revalidation handler. Ads now uses the shared link-capable Button. The Ads fixture verifies that the SDK returns 422 for a registered section without a loader and 404 for an unknown type.
- Format, lint, TypeScript/GraphQL, all 212 tests, and whitespace checks passed. The workspace build hit a Turbopack worker port restriction. The same code passed an isolated production build with `/collections` in the route table. This integration did not change Studio content.

### Collection detail Hero

- Registered Collection Hero as a single body section for `COLLECTION`. The detail route supplies the selected collection's Shopify title, description, and image to the SDK renderer without changing the product grid. Storefront pages with no authored Hero retain their existing title.
- Chromium on the real local detail route in SDK Section Preview measured widths of 1400, 786, and 390 px at 1728, 834, and 430 px. The first two were 240 px tall; Wireless Audio Systems reached 274.6 px on mobile because its Shopify copy wrapped. Radius was 8 px and the top inset was 24 px at all three sizes. Headphones used its own Shopify image and omitted the missing description.
- Verified Add section and canvas selection on the actual Studio default collection template; unsaved inspector edits updated the label, heading level, alignment, radius, and image. Clearing the image restored the Shopify image. No draft was saved or published.
- Scoped formatting, lint, TypeScript/GraphQL, and all 213 tests passed. Repository-wide formatting reported the existing newline issue in `src/components/catalog-grid.tsx`. The worktree build hit the Turbopack worker port restriction; an isolated production build passed.

#### Collection Hero width and image position

- Added Content width and Image position. Design default preserves the original Hero frame, including for saved sections without the field. Fixed uses Theme Page width for the outer frame with Hero gutters; Full width uses Ads gutters without the theme cap. One position input controls both image sources independently of text alignment.
- Chromium measured unchanged default card widths and typography at 1728/834/430 px. At 1920 px, changing Theme Page width from 1200 to 1600 px moved the Fixed card from 1120 to 1520 px. Full width rendered 1856 and 2496 px cards at 1920 and 2560 px, with 32 px gutters. Verified visible crop changes for both image sources and live canvas updates in Studio without saving.
- The SDK fixture covers new presets, saved sections with absent settings, and positions from both image sources. Lint, TypeScript/GraphQL, all 213 tests, and the isolated production build passed. Repository-wide formatting still reports an unrelated final newline in `src/components/catalog-grid.tsx`.

### Collection Navigation on collection detail

- Registered `collection-navigation` once in the `COLLECTION` body, with five Layout inputs and no children. The detail route reuses the complete Storefront collection reader and resolves the current tile from the collection handle. Empty or failed lists hide only Navigation outside preview; the authored Hero and product grid are unaffected.
- With Theme Page width set to 1400 px, Chromium measured rails of 1400/786/390 px and 6/4/2 complete tiles at 1728/834/430 px. With 14 live Shopify collections, each click moved one tile. At the end Next changed to Previous; one backward click restored Next without losing button focus or changing the URL. Tested touch swipe and a real collection link, both responsive breakpoints, count limits, all padding options, width options, and short lists.
- Verified actual Studio insertion, canvas selection, and updates from all five settings. Removed the unsaved test instance. The SDK fixture covers composition order, active handle, route data failures, and previews with and without route data.
- Scoped formatting, lint, TypeScript/GraphQL, 214 tests, and whitespace checks passed. Repository-wide formatting found the existing newline issue in `src/components/catalog-grid.tsx`. The worktree build hit the Turbopack worker port restriction; an isolated production build passed.

#### Collection Navigation group paging

- Replaced per-tile movement with breakpoint-sized snap groups. Each partial final group contains only the remaining Shopify collections. Previous and Next are independent and focus transfers when the focused arrow hides at an edge. Tablet and mobile controls overlay the active image edges; desktop controls follow Content width.
- Chromium verified group ranges, no peeking at rest, keyboard focus, native smooth and reduced motion, touch swipe and link activation. Default frames measured 1400/786/390 px. At 2560 px, Fixed/Full width measured 1400/2496 px; the full-width buttons left 5 px outer clearance. In real Studio, changing the mobile count from two to three regrouped live from seven pairs to 3/3/3/3/2. The test section was removed without saving.
- Scoped formatting, lint, TypeScript/GraphQL, all 214 tests, whitespace checks, and the isolated production build passed. Repository-wide format still flags the existing `catalog-grid.tsx` newline, and the worktree build remains blocked by the Turbopack worker port restriction.

#### 2026-12-02 — Collection Navigation active group

- The rail started at group zero and only measured its current offset. It now positions the track horizontally and instantly before paint using the active handle’s Shopify index and the current breakpoint count. The initial frame is withheld only where group zero would be incorrect; server markup and no-script access remain. Reapplying placement when Next.js reveals a cached route fixes Back/Forward without resetting manual paging on same-collection filter changes.
- On local routes with Shopify’s 14 collections, WebKit verified Next → Audiophile Essentials, direct loads, reload, Back/Forward, and Prev after placement. The active link was fully visible and underlined, with only Prev at the end: group 2/2 at 1728 px (saved count 7), 4/4 at 834 px, and 7/7 at 430 px. Applying the Vendor filter and using query-only Back/Forward preserved the manually selected group. Chromium kept `scrollY` at 180 px while regrouping across 767/768 and 1023/1024 px, and verified native swipe and keyboard navigation with reduced motion.
- The authored `/products` template had no rail. Its SDK Section Preview used the live directory and opened at group one, with no `aria-current`, both initially and after reload.
- `format:check`, lint, TypeScript/GraphQL, all 215 tests, and `git diff --check` passed. The normal production build was blocked when Turbopack tried to bind a worker port (`Operation not permitted`); the Webpack override cannot load Hydrogen’s HTTPS Shopify analytics module.
