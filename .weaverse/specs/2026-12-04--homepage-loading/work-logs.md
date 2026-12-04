# Work log

## 2026-12-04

- Reviewed Pilot's `app/components/root/global-loading.tsx` at `21e920c0`
  and Forward's `src/components/navigation-progress.tsx` on `main`.
- Wired the homepage fallback to the Weaverse translation and theme accent.
  React removes it when the existing homepage data resolves.
- The homepage HTTP stream delivered the loading status before its content.
  Collection detail emitted its own content without the homepage fallback.
- In the browser, the logo opened the homepage from Headphones, All Products,
  and Search. The fallback mounted during each navigation and was gone after
  the homepage rendered. Back from All Collections restored the cached
  homepage without mounting the fallback.
- Formatting, TypeScript, GraphQL, all 218 tests, and `git diff --check`
  passed. Lint reported the existing Search heading specificity warning.
  The production build could not finish because the environment denied a
  Turbopack worker permission to bind to a port.

- The user reported that the first implementation replaced the page body
  with the progress fallback. Home now awaits its composition, and the
  Home links use Next's pending link status to render the progress bar.
- In Chromium, the Quietform card stayed visible while the header logo was
  pending, and the Voyage 45 result stayed visible while the Search breadcrumb
  link was pending. In both cases the bar disappeared after Home rendered.
  Back from All Collections restored Home without a visible bar.
- Formatting, TypeScript, GraphQL, all 218 tests, and `git diff --check`
  passed again. Lint still reported the Search heading specificity warning,
  and the production build was still blocked by the worker port permission.
