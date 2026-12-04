# Search Initial, No Results, and Title Matching

- Status: Verified against the six Figma header frames in Chromium, with live Shopify data and the authored Search canvas in Studio. No content was saved or published.
- Owner: @HoangHuy1305HP
- Created: 2026-12-04
- Last Updated: 2026-12-04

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

## Approved follow-up scope

Implement the initial and no-results search headers from six approved Figma frames. Preserve the canonical Weaverse CUSTOM page at `/search`, native GET, hydrated navigation and history, the populated listing and cards, and Header predictive search.

## Summary

Submitted search and Load More compute case-insensitive literal title eligibility from the same-market Shopify catalog. A stable ID-ordered scan reads only IDs and titles. The result query sends a parenthesized OR of Shopify product IDs, so Shopify applies filters, counts, sorting, facets, and cursors to the eligible set. This follows the live EN/US Storefront API 2026-10 probe, where the exact ID query returned 23 of 23 title matches for `a` and the Voyage 45 ID returned only that product. The original shopper query stays in shopper-facing copy and URLs.

Initial Search describes product-name search only; it does not promise a
material, room, or collection search. No Results keeps the term in the URL
and message while showing an empty field for the next search.
Both states reuse the shared Input and existing SoundX color tokens.
