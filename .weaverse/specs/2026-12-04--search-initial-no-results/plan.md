# Implementation plan

## Approved header frames

| State | Width | Figma frame | Header node | Header height |
| --- | ---: | --- | --- | ---: |
| Initial | 1728 | 6213:17541 | 6213:17546 | 277 px |
| Initial | 834 | 6213:20215 | 6213:20233 | 291 px |
| Initial | 430 | 6213:21045 | 6213:21063 | 291 px |
| No Results | 1728 | 6213:18602 | 6213:18607 | 357 px |
| No Results | 834 | 6213:22289 | 6213:22307 | 347 px |
| No Results | 430 | 6213:22355 | 6213:22373 | 387 px |

- Share the route-owned search header markup. Use 24 px desktop outer block padding and 40 px inner padding. Place the initial hint below the inner box. Tablet and mobile use 40 px block padding, 24/20 px side gutters, and the Home → Search breadcrumb. Use the shared magnifier-submit Input at 600 × 49 px on desktop and tablet and 390 × 49 px at the measured mobile width.
- Localize the display copy and use the existing muted text token. The initial hint describes only product-name search. Apply the existing alignment setting to the populated results H1 only.
- Show the No Results message only after a successful unfiltered zero on the first page. Keep filter controls and removal links for filtered zero and retain the distinct search error alert.
- Scan ID/title pages in the result query's market. Trim surrounding whitespace for matching, treat punctuation literally, ignore case, and validate numeric Shopify GIDs before building the result predicate. Preserve the original `q`. Keep Shopify's result fragment and conditional metadata. Reject incomplete cursors, GraphQL errors, and inconsistent results. A complete scan with no matches needs no result query.
- Use request-time index reads so direct reloads do not reuse a stale index. The scan has a five-second deadline. Timeouts surface as the search error, as do predicates Shopify rejects.

## Verification and deferred work

- Focused fixture covers literal terms, multi-page membership, cursor stalls, query failures, filter and sort URLs, Load More predicates, visible states, and canonical SDK composition identity.
- Chromium verified the six route headers, Enter and magnifier submission, native GET without JavaScript, filtered zero, Load More and browser history. Real Studio showed the same authored Highlight IDs in the initial, no-results and populated states; save and publish were not exercised.
- Recommendations, new Studio controls, and other authored sections are outside the approved scope. Prototype interactions were unverified in the read-only Figma review.

## Files touched

- `src/app/search/page.tsx`, `src/app/search/results.tsx`, `src/app/search/search-results.css`, and removed `src/app/search/copy.tsx`
- `src/lib/storefront/shopify/search.ts`
- `src/lib/i18n/static-content.ts`
- `tests/search-results.test.ts`, `tests/fixtures/search-results.mjs`, and `tests/fixtures/search-suggestions.mjs`
- `.weaverse/specs/2026-12-04--search-initial-no-results/{README,plan,work-logs}.md`
