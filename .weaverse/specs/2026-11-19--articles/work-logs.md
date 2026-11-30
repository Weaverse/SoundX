# Work logs

## 2026-11-19 — Schema authoring

Read repository/internal guidance, existing schema conventions and installed SDK source/types. Confirmed component limit and supported URL/blog inputs; official Weaverse input-settings docs also confirm blog input selects a blog rather than a post. Implemented parent articles schema and article-item child schema with limit 4. Added settings defaults/presets and layout-dependent controls. Reading time is documented as automatic at 200 words/minute for the future loader; there is no manual duration input. No data query, renderer or registration created.

Verification: schema formatting, project lint, typecheck/GraphQL and git diff --check passed. Imported both schemas successfully at runtime and confirmed articles childTypes contains article-item and the child limit is 4. Studio review remains pending registration; the user can review schema.ts now. No commit performed.

## 2026-11-19 — Selected article query and loader

User authorized query and loader implementation. Added server-only articles.ts with a typed Shopify blog(handle)/articleByHandle query for title, excerpt, plain content, published date and image metadata. GraphQL errors or missing blog/article return null; transport failures retain the existing client's throwing behavior. Added loadArticleItem, extracting blog/article handles from an HTTP(S) URL or Shopify-style path (optional locale, query/hash ignored). Invalid paths and encoded separators are rejected. Submitted URL hosts are never fetched; only the configured Shopify client is used. Any absolute host is treated as a source of handles, not a destination.

Reading time counts Unicode letter/number words at 200 words/minute, rounds up and returns null for empty content. The full article body is removed before returning card loaderData. Result contains article identity, title, excerpt, publishedAt, image, blog identity, canonical internal href and readingMinutes. No registration or UI changes.

Verification: formatting, project lint and typecheck/GraphQL validation passed. Isolated Bun assertions passed for relative/absolute/localized paths, invalid inputs, empty content and 200/201-word boundaries. The first standalone check could not resolve Next's server-only marker; reran with that marker mocked within the isolated process. No live store query or Studio verification performed in this step. git diff --check passed. No commit.

## 2026-11-19 — Responsive presentation and registration

User authorized rendering from updated Figma designs. Re-read all four nodes with screenshots in Figma session bf7d4cb6-e642-4a18-a2f1-67858679ccb9. Latest scenario 1 mobile uses two vertical cards side by side, not the older horizontal list. Latest scenario 2 mobile now includes heading/view-all, and desktop column gap is 24px. Implemented desktop 2x2 grid, native mobile two-card scroll snapping with shared Button navigation, and featured layout with first valid article spanning the left column and up to three side articles. Mobile featured summary is shown only on the lead card. Titles/metadata use shared tokens, images remain Shopify data, and empty loader results retain hidden Studio roots. CSS defensively hides valid children beyond four.

Registered both renderers/schemas and the child server loader. Added shared static navigation/reading-time copy and four regression tests for Studio identities, metadata toggles, missing data and actual Weaverse loaderData-to-render behavior. Downloaded Figma navigation SVG as local non-empty public/icons/articles-arrow-left.svg (513 bytes, native 20x20) and render it at 20x20 in 46px shared Button controls; the next control rotates the same icon.

Verification: formatting, lint, typecheck/GraphQL, all 66 tests, production build and git diff --check passed. A read-only live store query found a published article and the new readArticleItem successfully returned title, internal href, image and 4,131 characters of plain content. Initial typecheck nullability issues were corrected before final checks. No browser/Studio visual selection/editing or swipe verification is claimed; user review remains pending. Article destination routes are not implemented by this section. No external writes, commit or push.

## 2026-11-19 — Merchant-controlled article display count

Added articleLimit range setting (min 1, max 4, step 1, default/preset 4), applicable to both layouts. The renderer normalizes the count and exposes it through a dedicated data attribute; scoped CSS hides valid article items after the selected count in authored order. Existing block limit remains four. Grid navigation is omitted when the selected count is at most two. This changes display quantity only, preserving authored blocks and their Studio identity. Formatting, lint, typecheck/GraphQL, all five Articles tests and git diff --check passed. Browser review remains pending. No commit.

## 2026-11-19 — Desktop article image hover zoom

Added image scale to 1.05 on article-link hover in both layouts, with a 450ms ease-out transform transition for entry/exit. Existing image wrappers clip the zoom within their rounded corners. Effect is limited to desktop widths >=1024px with fine hover pointers and no reduced-motion preference. Mobile/tablet remain unchanged. Biome check for the changed CSS and git diff --check passed. Browser visual review pending; no commit.

## 2026-11-19 — Mobile carousel boundaries and smoother paging

Removed circular paging. Navigation now observes actual scroll boundaries and overflow, updating on native swipe/scroll, resize and article DOM changes. Prev hides at the beginning; Next hides at the end; hidden controls are disabled and excluded from accessibility. Controls fade over 200ms while preserving their edge positions. Button paging uses a 500ms cubic ease-out animation, temporarily suspending snap during movement. Touch, wheel and keyboard input cancel pending animation; cleanup cancels frames/listeners. Reduced-motion uses immediate paging. Formatting, lint, typecheck/GraphQL, all five Articles tests and git diff --check passed. Browser touch/animation verification remains pending. No commit.

## 2026-11-28 — Content width and Vertical padding

Added both controls to Layout for Grid and Featured. Kept the 1480px design frame cap, layout-specific padding defaults, square images, and authored order. Verified the Grid carousel and save/reopen of both fields in Studio. See the [layout verification log](../2026-11-28--four-section-layout-controls/work-logs.md).

## 2026-11-28 — Figma alignment and flat Articles blocks

Updated only Articles, its client/server schema registrations, and related tests. Add section opens Grid with Heading, View all link and four namespaced Article items. The saved `useContentBlocks` flag keeps older section fields, including intentional blanks, separate from newer content that has been deleted. The original `article-item` remains renderable and uses the same read-only Shopify loader, but is not insertable. Both editor modes display four distinct examples for blank URLs; a failed configured URL is not replaced with an example.

Aligned Grid's desktop and tablet card geometry, repositioned the mobile arrows, and replaced Grid image zoom with a 30% overlay and Read More. Both the overlay and arrow hover use 300 ms ease-out. Featured retains its first-valid-article lead, updated overlays and responsive excerpts. Section and article titles support explicit H1–H6 tokens; Grid metadata defaults to `#6B7280`. Fixed still inherits the Theme Page width.

Chromium measured, in CSS pixels:

| Layout | Viewport | Usable list | Lead/first image | Secondary image | Outer top/bottom | Header-to-list |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Grid | 1728 | 1320 | 312 | 312 | 80/80 | 64 |
| Grid | 834 | 786 | 179.5 | 179.5 | 56/56 | 64 |
| Grid | 430 | 390 | 185 | 185 | 48/48 | 40 |
| Featured | 1728 | 1320 | 648 | 196 | 80/80 | 64 |
| Featured | 834 | 786 | 786 | 160 | 80/120 | 50 |
| Featured | 430 | 382 | 382 | 160 | 48/48 | 50 |

Also measured 767/768 and 1023/1024, verified computed H1–H6 at the three design widths, and checked hover, focus outline, native touch swipe, tap destinations, reduced motion and both carousel ends. Fixed followed the real SDK Theme Styles provider at Page widths 1000 and 1500. Checked Stretch, Full page and reset; tested a long title, missing image/metadata/summary, an invalid first item, blank storefront items, and a legacy empty header in a browser fixture. Grid tablet/mobile runs 33 px taller with the full sample title instead of Figma's shortened copy. Featured mobile keeps the requested 48 px lower padding; it does not include the extra 40 px at the bottom of the Figma card group. Preview image assignments use existing SoundX assets; visual comparisons are not a pixel match of photography.

Verified the native SDK Section Preview produced six blocks and four examples without article links; the native storefront did not show editor samples. In the authenticated Studio draft, Add section showed only Articles; the preset had six children, and Add item exposed the namespaced article item and View all after freeing their slots. Selected Heading from the canvas and verified H5, loaded two published Shopify articles, dragged the second into the Featured lead, deleted View all and verified layout, selection data, order and deletion after saving and reopening the draft. Removed only the temporary section and reopened the restored draft. No publish. There was no saved legacy Articles section in that Studio draft; legacy compatibility was verified in automated tests and the browser fixture.

Verification: `bun run format:check`, `bun run lint`, `bun run typecheck` including GraphQL validation, `bun run test` (175 passed), `bun run build` (isolated mirror of the worktree) and `git diff --check` passed. No commit or push.
