# Countdown

- Status: Responsive and content-block update implemented; ready for diff review
- Owner: SoundX maintainers
- Created: 2026-11-22
- Last Updated: 2026-11-28

## Original Prompt

Review the Countdown designs under [homepage issue #3](https://github.com/Weaverse/SoundX/issues/3). The final design has three layouts, covered by desktop/mobile pairs 1728:26181 and 1728:23838, 1728:26352 and 1728:26270, and 1897:22240 and 1897:22275.

## Follow-up

Implement the reviewed schema so the merchant can check its settings in Studio.

After the merchant confirmed the schema appears in Studio, implement the three Figma layouts and connect the countdown to the approved schedule settings.

Apply the approved nine-frame review: full-width banner (1584:18447, 1634:18678, 1634:20053), split image (1650:18755, 1664:20963, 1671:20718), and bar (1897:22418, 1897:22444, 1897:22470). Keep three timer units in the full-width banner, including desktop. Add a shared flat content preset without changing the campaign schedule or replacing legacy values.

## Summary

The section owns layout, campaign schedule, expiration, and responsive image overrides. The preset adds four selectable children: Heading, Timer, Paragraph, and Button. Existing sections can keep reading their section-level content. The section does not use a Shopify loader.
