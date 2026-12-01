# Work log

## 2026-11-23

- Fetched main at b531407 and merged it into feat/homepage-sections at ec9b899.
  Restored the tracked and untracked work and verified the pre-merge file list.
- Counted 184 settings across 32 registered types. Added explicit defaults to
  51 settings. An empty selector preserves the merchant's choice of Shopify
  resource or destination.
- Matched starter assets to Figma and reused byte-identical assets already
  present in the theme. Video uses original poster images.
- Format, lint, typecheck, GraphQL validation, all 79 tests, and production
  build passed. The build completed with the permissions Turbopack needed for
  its compile worker.
- A fixture using the Weaverse renderer verified 20 layout presets and 35
  asset paths. It checked Studio placeholders, authored media and link
  overrides, and the absence of sample catalogue content on the storefront.
- Chrome fixture checks at 500, 834, and 1440 px loaded all visible images
  and measured nonzero dimensions for the checked media slots.
- Live Studio selection, editing, and publishing remain pending.

## 2026-11-27 — Heading levels in seven sections

- Shared the Design default and H1–H6 selector across Image with Text, Image
  Banner, Collection List, Discover the Brands, Video, Accordion, and Content
  Grid. Missing values preserve the original tags and breakpoint typography.
  Explicit values apply the matching theme token to the visible text, including
  the Accordion trigger. Kept the saved Video Heading block key `level`.
- Compared 19 SDK-rendered layout and data combinations in Chromium at 1728,
  834, and 430 px for missing, Design default, and explicit values. Verified
  heading tags, font size, line height, weight, and Content Grid child order.
  Enter and Space toggled the Accordion in the local default Section Preview.
- Format, lint, typecheck, GraphQL validation, 123 tests, and diff whitespace
  checks passed. Selection, editing, and persistence in live Studio were not
  verified.
