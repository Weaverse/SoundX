# Work log

## 2026-12-04

- Added pending feedback for native and Studio drawer navigation, inline
  Search submission, Search filter/sort transitions, and Search Load More.
- Added a Search fixture regression for the failed, retrying, and recovered
  renders. It uses the real grid and representative search slices.
- Local Chromium at 1728, 834, and 430 px: Home → `/search?q=a` showed
  opening feedback and loaded 16 of 23 products from Shopify. Filtering
  to in-stock returned 16 of 19. Sorting by ascending price kept the
  19-product total and reordered the cards. While either request was
  pending, the old cards and first-row position were unchanged.
- Injected a delayed HTTP 503 for Search Load More. All three widths
  retained the same 16 cards and scroll offset; the 139 × 49 px Secondary
  control stayed mounted. Retrying that control against Shopify appended
  the remaining three cards and removed the control.
- On mobile with reduced motion, the opening and update labels remained
  visible without spinner animation. Studio was not tested.
- `format:check`, `lint`, `typecheck` (including GraphQL), `test` (218 pass),
  `build`, and `git diff --check` passed. Lint retained an existing Search
  heading specificity warning.
