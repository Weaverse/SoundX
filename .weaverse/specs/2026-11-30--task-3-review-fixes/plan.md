# Plan

1. Exercise the reported regressions against the installed Weaverse SDK and the homepage renderers. Correct only confirmed behavior, retaining section types and saved settings.
2. Validate Shopify Specifications URLs and Purchase gallery fallback. A missing Specifications URL must not link to the absent local product route. Preserve the Purchase flow.
3. Check responsive CTA clearance, browser motion controls, no-JavaScript implicit form submission, accessibility and Studio updates. Keep Studio verification unsaved.
4. Verify the intended branch snapshot plus the two scoped patches, excluding local preview changes and tooling files. Check Promotion separately and leave the index untouched.

## Verification

Run formatting, lint, TypeScript and GraphQL checks, tests, production build, and diff whitespace checks. Record real Shopify, browser, SDK fixture and Studio evidence separately.

## Deferred work

A public Shop Now destination for products without an eligible Shopify URL requires either publishable Shopify URLs or a product detail route. The Specifications CTA remains non-navigable in their absence.

## Files touched

- Homepage section renderers and styles: Accordion, Articles, Collection, Comparison, Contact Form, Content Grid, Featured Product, Image Banner, Insta, Scrolling Text, Testimonials, and Video.
- Shared URL parsing, live child snapshots, and static UI labels; Shopify Featured Product query and catalog image utilities.
- Focused renderer, synthetic SDK payload and loader regressions in `tests/`.
