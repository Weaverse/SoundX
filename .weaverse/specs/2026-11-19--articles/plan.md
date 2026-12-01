# Plan

1. Review four Figma nodes — done in the design review turn.
2. Confirm manually selected articles and automatic reading time — confirmed by user.
3. Check installed SDK inputs and component limits; create schemas — done.
4. Review schemas with user — pending.
5. Add server-only Shopify article query/loader — implemented and statically validated; live store query passed.
6. Implement both responsive layouts and register schemas/renderers/loaders — implemented; 66 tests and build pass.
7. Verify Studio selection/editing and desktop/mobile appearance — pending user review.

## Files touched

- src/sections/articles/{schema.ts,loader.ts,index.tsx,article-item.tsx,context.ts,articles.css}
- public/icons/articles-arrow-left.svg
- src/lib/weaverse/{components.ts,section-schemas.ts,server-components.ts}
- src/lib/i18n/static-content.ts
- tests/{articles.test.ts,fixtures/weaverse-server.mjs}
- src/lib/storefront/shopify/articles.ts
- This spec folder

## Decisions and limitations

- Article item schema uses limit: 4; enforcement in Studio can be verified after registration. Add defensive rendering/data limits during implementation.
- No native article picker exists in installed @weaverse/hydrogen 6.2.0 input types. Use an article URL/path. The future server loader must validate the Shopify article path and resolve its blog/article handles through Shopify rather than fetch arbitrary submitted URLs.
- Titles, images, dates and summaries come from Shopify. Manual order controls layout; first item is featured in scenario 2.
- Reading-time implementation: plain article text word count divided by 200, rounded up with a one-minute minimum for non-empty content. No reading-time calculation has been implemented in this schema-only step.
- View-all URL is explicit because individual articles may belong to different blogs.
- Mobile scenario 1 title overflow and carousel behavior remain subject to designer review. Scenario 2 mobile reference only includes content, not heading.
- Subsequent implementation registered schema/renderers/loader. No external-service writes or Git commits.
