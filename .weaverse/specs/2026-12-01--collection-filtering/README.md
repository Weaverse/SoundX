# Collection Filtering

- **Status** — Filtering and the right-hand drawer were verified on the authored local collection route with live Shopify data. The production build is pending in an environment that permits Turbopack's worker to bind a port.
- **Owner** — @HoangHuy1305HP
- **Created** — 2026-12-01
- **Last Updated** — 2026-12-02

## Original Prompt

[Issue #4, Implement collection, search and product discovery](https://github.com/Weaverse/SoundX/issues/4) requests a discovery journey backed by real Shopify data. It calls for collection and all-products pages with the approved grid and cards, supported filtering, sorting and pagination with mobile filtering, predictive search and search results, and loading, empty, error, sale and sold-out states with approved card interactions. It asks for URL-backed filters, sort and pagination, Back and Forward verification, retention of relevant query state across locale switches, and Weaverse configuration with desktop and mobile previews for design review.

## Approved scope

Implement filtering for `/collections/[handle]` in the existing Main Collection Toolbar. Step 1 implemented the native disclosure and GET form. Step 2 adopts the verified right-hand drawer styling and keeps explicit Apply and the native GET markup. Next.js partial prerendering still requires JavaScript to reveal the streamed collection content on the regular route. Keep the existing product-level sold-out check and cursor traversal. All Products filtering, sorting, shopper pagination, search, product-card work and Studio configuration remain outside this slice.

## Summary

The collection product query also reads Shopify facets and the currency of the active query context. The route resolves URL selections through Hydrogen, passes them to the existing reader, and supplies prepared controls and links through Main Collection context. The Toolbar uses Shopify-provided labels and serializer-supported inputs. Apply, removal and Clear all preserve unrelated repeated parameters and reset cursors. A filtered grid has its own empty message. Controls render inside the authored Toolbar.

The drawer uses the same layout and accessible header at every viewport. Availability and Price were the only facets reported in the reviewed Shopify responses. Any additional supported facets use the inputs and labels Shopify supplies. Active filters can be removed from the toolbar or drawer even if Shopify returns no facets. With an active price selection the first query includes an isolated price-bounds alias using the other selected filters, so the applied cap is never displayed as the highest price.

## 2026-12-02 update

Technical facet gating and the reviewed drawer are verified across all 14 authored local collection routes with the sample Shopify store. Twelve collections return and show their technical facet. Soundbars and Spatial Audio & Cinema are configured, but their real width values are unset because the catalog dimensions do not identify the axis order. Width filtering was verified separately with a fixture. See the [technical definitions and merchant handoff](technical-facets.md).
