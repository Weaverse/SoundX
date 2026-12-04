# Main Collection

- Status: Verified in local Section Preview, browser fixtures, and the live Studio Add section menu; Studio editing and production build remain unverified
- Owner: SoundX maintainers
- Created: 2026-12-01
- Last Updated: 2026-12-01

## Original Prompt

[Issue #4, Implement collection, search and product discovery](https://github.com/Weaverse/SoundX/issues/4) calls for storefront discovery backed by real Shopify data. It covers collection and all-products pages with approved cards, mobile filtering, sorting and pagination, predictive search and results, product and request states, URL history and locale behavior, and Weaverse configuration with desktop and mobile previews for design review.

## Approved scope

This slice adds Main Collection on collection detail pages. The Toolbar and Product Grid are optional authored children. The first 16 Shopify products feed the grid, with a disabled Load More control when Shopify reports another page. Filter, Sort, and the three card actions are UI-only. Existing collection swatches remain interactive.

## Summary

Main Collection uses one responsive frame for the Toolbar and Product Grid. Merchants can set section width and padding, choose column counts by breakpoint, override the empty message, and designate Best Seller products by their Shopify product IDs. Older compositions use the existing catalog grid layout. Shopify failure, empty collection, missing collection, and SDK preview without route data have distinct outcomes.

## Follow-up scope

The collection detail route supports an Availability trial through the URL. The Filter button, drawer, other filters, sorting, and shopper-facing pagination remain deferred.
