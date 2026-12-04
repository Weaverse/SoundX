# Collections Ads

- Status: Implemented and verified locally and in an unsaved Studio session; gradient contrast decision pending
- Owner: SoundX maintainers
- Created: 2026-11-30
- Last Updated: 2026-11-30

## Original Prompt

[Issue #4](https://github.com/Weaverse/SoundX/issues/4) requests collection, search, and product discovery. The approved Ads slice adds the independently authored three-banner section to the body of `COLLECTION_LIST` without changing Collection Directory or implementing collection detail pages.

## Summary

The first banner carries the verified speaker image; the other two use the original Figma diamond gradients. Page width, type, and actions use SoundX theme tokens. Each banner resolves an optional Shopify collection by its ID on the server; the canvas can show an inactive CTA before a collection is selected.
