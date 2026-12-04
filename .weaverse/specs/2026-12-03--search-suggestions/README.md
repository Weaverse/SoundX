# Search Suggestions

- **Status:** Implemented locally. OMP owns full verification and design review.
- **Owner:** @HoangHuy1305HP. Technical reviewer @hta218.
- **Created:** 2026-12-03
- **Last Updated:** 2026-12-03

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

## Approved Search Suggestions scope

Use one theme-owned Header drawer with a merchant-authored Popular list and live Shopify suggestions. Add the minimal native GET results route needed by the Header links, Enter, See All Results, and Shopify query suggestions. Preserve existing catalog work and the app shell. The design reference is the six Search Suggestions frames for desktop, tablet, and mobile.

## Summary

Both Header search anchors enhance the same native dialog. Shopify serves suggestions through a narrowly matched Next.js proxy. A plain GET form leads to server-rendered results with a bounded initial result set. Products without a vetted Shopify Online Store destination appear as information. Pages are omitted until they have a destination.
