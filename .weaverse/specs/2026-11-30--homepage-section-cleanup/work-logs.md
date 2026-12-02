# Work log

## 2026-11-30

- Audited the local branch. Ten remaining section directories have no commit
  history and sixteen tracked section directories have local changes.
- Removed both retired section families from the registries and deleted their
  standalone code and tests. Found no duplicate enabled section titles.
- Formatting, lint, TypeScript and GraphQL, 189 tests, and diff whitespace checks passed.
- The connected Weaverse credential could not read the target project.
- The running local Home response still showed one saved instance of each
  retired section and the footer email form. An SSR smoke check using the
  updated registry and saved references to both retired types confirmed they
  are skipped in storefront and design modes while FAQ still renders.
- Production build remained unverified on retry. Turbopack reported
  `Operation not permitted` when its CSS worker tried to bind to a port.

## 2026-12-02

- Implemented the newly approved standalone Newsletter for the homepage body.
  Its preset adds one Intro label, Heading, and Newsletter form. The new scope
  leaves Promotion Grid retired and the footer newsletter untouched.
- Compared the responsive styles with the supplied Figma measurements. At the
  430px and 834px reference widths, the card widths are 398px and 770px. The
  corresponding minimum heights are 651px and 302px with all preset blocks.
  At 1728px the 1440px card is centered with 144px outer margins.
- The form uses browser email validation after hydration and reports that
  signup is unavailable. Server markup disables submission and the email
  control has no submission name. No provider or endpoint was added.
- Scoped Biome formatting and lint passed. All 13 tests in the focused SDK and
  registry run passed, covering preset identity, explicit heading overrides,
  legacy child links, deletion, and server-rendered form safeguards.
- The direct TypeScript run encountered stale generated Next route validators.
  A separate source-and-test TypeScript run excluding those validators passed.
  Full checks, browser layout and keyboard behavior, and Studio selection and
  editing remain pending with OMP.

- Final Chromium comparison against Figma nodes 6111:23429, 6111:23447
  and 6111:23465 measured content panels of 1440 × 302, 770 × 302 and
  398 × 653.5 px. Mobile is 2.5 px taller than the reference; text keeps
  the live theme line-height rather than a fixed height. The theme Button
  measured 14 px radius against 16 px in Figma.
- The live Studio homepage Add section menu showed one Newsletter. An unsaved
  insertion created three distinct direct child IDs. Selected both headings
  from the canvas, toggled the two panel radii independently, and confirmed
  a long edited heading grew the panel without horizontal overflow. Removed
  the temporary section without saving or publishing. An isolated SDK
  fixture covered authored colors, both custom radii, Small padding and
  Fixed versus Full width (2000 vs 2496 px at 2560 px with this theme).
- Browser validation rejected both missing and malformed email inputs. A
  valid email entered by keyboard showed the unavailable message and made no
  document, fetch or XHR request. No real subscription provider is connected.
- Final format, lint, TypeScript/GraphQL, 211 tests and whitespace checks passed.
  The production build was blocked by Turbopack's worker port restriction:
  `binding to a port: Operation not permitted`.
