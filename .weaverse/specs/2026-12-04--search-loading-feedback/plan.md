# Implementation plan

1. Use actual drawer form submission and ordinary suggested-query activation
   to signal opening. Keep the native GET and existing Studio in-place
   navigation. Clear the signal on page lifecycle reset or transition completion.
2. Show inline search form feedback in the existing header spacing. Use the
   Search results transition to display progress in the 32px toolbar gap.
3. Keep the Search pagination link sized for both labels. Render the existing
   error copy below it and reuse the current request state for retry.
4. Cover the feedback markup in the Search fixture. In the browser, delay
   navigation and pagination, fail the first append with HTTP 503, and allow
   the next append to succeed. Verify URL, scroll, focus, the previous cards,
   mobile wrapping, reduced motion, native GET, and the Studio in-place path.

## Reference evidence

- Pilot main at `21e920c0c2ce87c516a089f2aad0d543a02f8066`,
  `app/routes/search/products-tab.tsx:27-62` and
  `app/components/product-grid/products-loaded-on-scroll.tsx:35-64`.
  The OMP comparison found that pagination keeps displayed products and
  scroll in place and localizes progress to the pagination control.
- Forward at `65900ed310642634d5d66359783f703ba6b31dfd`,
  `src/app/[locale]/search/page.tsx:27-95`. The OMP comparison found a
  native GET form and explicit route states.

## Files touched

- Search drawer component and stylesheet
- Search results component and stylesheet
- Shared Search spinner, static translations, and Search branch of ProductGrid
- Search results fixture and this spec

## Deferred verification

OMP owns delayed navigation and HTTP failure/retry proof in a real browser
and the full repository checks.
