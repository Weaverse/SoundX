# Map implementation plan

## Implemented

1. Register the Map section and its four flat, single-instance child schemas in the existing SDK registries.
2. Use the trimmed section address for the Pilot Google Maps embed endpoint, plain address text, and the Google Directions endpoint. Keep authored hours as multiline plain text.
3. Keep the card in normal flow over the full-bleed iframe. Expose section height and horizontal card alignment. Keep the responsive top inset and left-aligned text across all alignment choices.
4. Cover SDK presets, Studio identity, blank states, provider URLs, and block removal through server-rendered SDK tests.

## Verification

- Check the storefront at 1728, 834, 430, and 375 px with a representative two-line schedule and a wrapping address. Use `[data-wv-type="map"]` and `.store-map__card` to measure the section and card. Verify all height and alignment options, long text, focus, reduced motion, and keyboard and touch interaction with the map.
- Inspect `.store-map__frame` below the initial viewport and after scrolling into range to verify browser-native lazy loading. With Google requests blocked, confirm the card and directions link remain usable.
- In Studio, inspect the section and all four `[data-wv-type^="map--"]` blocks for selection and outlines. Change from address A to address B and confirm the rendered address, CTA link, and actual Google map show B before saving. Clear the field and verify the iframe disappears and CTA is disabled. Restore B, save the draft, and reopen to verify persistence. Verify removal of the Address block leaves the iframe and CTA intact.
- Run repository checks after integration.

## Deferred work

Production publishing and physical-device testing were not performed. Google supplies its map controls, attribution, and unavailable-location UI.

## Files touched

- `src/sections/map/`
- `src/lib/weaverse/components.ts` and `src/lib/weaverse/section-schemas.ts`
- `src/lib/i18n/static-content.ts`
- `tests/map.test.ts` and `tests/fixtures/weaverse-server.mjs`
- `.weaverse/specs/2026-11-29--map/`
