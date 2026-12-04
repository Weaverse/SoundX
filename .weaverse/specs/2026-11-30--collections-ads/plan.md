# Plan

1. Register `ads` and its `ads--banner` children in the shared schema list and client renderer. Restrict section insertion to the Collection List body and preserve identity and child order.
2. Apply the approved desktop ratio, tablet lead row, mobile stack, and spacing. Keep the speaker source and both original Figma paint transforms. Measure the contrast before proposing any darkening.
3. Resolve the selected collection ID in the banner loader and revalidate on Studio inspector changes. Reuse the shared Primary button styles for a semantic link. Hide invalid CTAs on the storefront.
4. Check Studio Add section and Add item, selection and rearrangement, SDK Preview, the real catalog CTA, and layout with 0–4 children. Run format, lint, GraphQL/TypeScript, tests, build, and the whitespace check.

## Deferred work

- `/collections/[handle]` is not part of Ads.
- Darkening the text area of the two diamond backgrounds needs review; the current rendering preserves the Figma paints.

## Files touched

- `src/sections/ads/`, `src/sections/heading-level.ts`, and `public/sections/image-banner/speaker.png`
- `src/components/ui/button.tsx`, `src/lib/weaverse/{components,section-schemas,server-components}.ts`, and `src/app/api/weaverse/revalidate/route.ts`
- `tests/ads.test.ts` and `tests/fixtures/{ads,weaverse-server}.mjs`
