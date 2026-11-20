# Articles

- Status: Both responsive layouts, schema, query/loader and registration implemented; Studio review pending
- Owner: SoundX maintainers
- Created: 2026-11-19
- Last Updated: 2026-11-19

## Original Prompt

Within [Issue #3](https://github.com/Weaverse/SoundX/issues/3), implement schemas for an Articles section and Article item children, limited to four manually selected articles. Reading time should be calculated automatically from content. Figma file oJ1u6eu6ZPxP9FY3BFcipu: scenario 1 desktop 1728:28861/mobile 1732:23381; scenario 2 desktop 1728:28936/mobile 1728:28688.

## Summary

Parent schema offers grid/featured layouts, editable heading/view-all link, grid publication date/reading-time toggles and featured summary/read-more settings. Child schema has limit 4 and an article URL input with revalidation. The installed SDK has a blog picker but no article input type; article selection therefore uses a URL/path instead of an unsupported picker. No blog-feed auto-selection or automatic order is introduced. The first child will be featured in scenario 2.
