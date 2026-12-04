# Implementation plan

1. Await the homepage composition in the route so the current page remains
   visible during client navigation.
2. Attach a themed progress bar and localized status to home links. Reveal
   the bar after a short delay to avoid flashing on quick navigations.
3. Verify the previous page remains visible, the homepage renders, and Back
   restores the homepage. Run formatting, lint, typecheck, and automated tests.

## Files touched

- `src/app/page.tsx`
- `src/app/search/results.tsx`
- `src/components/home-link.tsx`
- `src/components/home-link.css`
- `src/components/header/logo.tsx`
- `src/components/header/mobile-menu.tsx`
- `src/components/footer/logo.tsx`
- `src/lib/i18n/static-content.ts`
- `tests/fixtures/weaverse-server.mjs`
