# Search Results

- Status: Follow-up verified in Chromium with the real Studio picker, the local SDK authoring fixture, and live Shopify results. Saving and publishing were not exercised.
- Owner: @HoangHuy1305HP
- Created: 2026-12-03
- Last Updated: 2026-12-03

## Original Prompt

[Issue #4, Implement collection, search and product discovery](https://github.com/Weaverse/SoundX/issues/4)

> Implement the storefront discovery journey against real Shopify data.
>
> 1. Build collection and all-products pages with the approved grid and product cards.
> 2. Implement supported filtering, sorting and pagination, including the mobile filter interaction.
> 3. Build predictive search and search results using the approved design.
> 4. Cover loading, empty, error, sale and sold-out states, plus approved product-card interactions.
> 5. Keep filters, sorting and pagination in the URL; verify back/forward navigation and preserve relevant query state when switching locale.
> 6. Make applicable collection/page content configurable through Weaverse and hand desktop/mobile previews to @imsinhp.
>
> Implementation owner: @HoangHuy1305HP. Technical reviewer: @hta218.
>
> Depends on: #2.
> Design review: #9.

## Approved Search Results scope

Implement populated `/search` using approved Figma frames `1195:13420`, `1238:10141`, and `1243:10876`. The blank GET route and Header predictive search retain their existing behavior. The listing uses real Shopify results and shared browse controls. The merchant can author an optional `CUSTOM` page at `/search` for Highlight Benefit cards or other authored content. The route renders that content below the listing when available.

## Summary

The route renders an intrinsic-height search header, a responsive 4/3/2-column product grid, and 16 products per Shopify request. Search exposes relevance and price order, Shopify facets for in-stock, price, vendor, and Finish, and cursor pagination. A native GET path supports blank queries, form submission, filters, sort links, and direct cursor reloads. Hydrated Load More keeps a snapshot per history entry and discards outdated requests when the browse selection changes.

Theme Settings → Search Results → Results heading alignment controls the H1 only. Design default centers the heading on desktop and aligns it left on tablet and mobile. Left, Center, and Right apply at all widths. Missing or invalid settings use the design default.

## Issue #4 follow-up

Blank and populated Search share one canonical Weaverse CUSTOM page at `/search`. Saved sections appear immediately below the route-owned search UI in both states, in authored order. A missing page leaves the storefront search UI alone. Design Mode uses the SDK's editable fallback root and existing section registry, including Highlight with Benefit cards. Studio parameters survive search submission, suggestions, filters, sorting, and pagination. Blank searches make no Shopify product-search request.

The Search canvas uses the site's existing theme store for route UI and authored sections. On initial Search entry the root theme read receives Studio request options, and in-place query navigation keeps the live store.

Search query, filter, sort, and cursor changes keep the same Studio runtime. Only Studio parameters identify the canvas; SDK-generated empty Search roots use a stable project-scoped ID so unsaved section changes survive navigation in Design Mode.
