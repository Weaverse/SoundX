# Testimonials

- Status: Implemented and verified in Chromium and a temporary Studio draft; not published
- Owner: SoundX maintainers
- Created: 2026-11-28
- Last Updated: 2026-11-28

## Original Prompt

[Homepage sections · issue #3](https://github.com/Weaverse/SoundX/issues/3). Implement both approved Testimonials scenarios from the desktop, tablet, and mobile Figma reviews. Use merchant-authored reviews on the storefront, and show the design's fixtures only in Studio and SDK Section Preview. Preserve a single flat preset, item identity and order, and keep Figma and published Studio data unchanged.

## Summary

Testimonials is a merchant-authored section with two responsive layouts: a single image beside a quote, or a full-bleed carousel with a centered card and clipped neighbors. The section owns Layout and Vertical padding. Heading and Testimonial item are direct Studio children. The data boundary allows a future review source to supply normalized content without coupling the carousel to Shopify, a database, or a provider.

| Layout | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Image with quote | `1584:20015` | `1634:18717` | `1634:20091` |
| Centered carousel | `1650:17497` | `1664:20988` | `1671:20743` |

Figma file: `oJ1u6eu6ZPxP9FY3BFcipu`.
