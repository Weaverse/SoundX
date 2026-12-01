# Collection List scenario 4

- Status: Implemented; visual Studio review pending
- Owner: SoundX maintainers
- Created: 2026-11-19
- Last Updated: 2026-11-19

## Original Prompt

Extend Collection List within [Issue #3](https://github.com/Weaverse/SoundX/issues/3) with scenario 4. Figma file oJ1u6eu6ZPxP9FY3BFcipu, desktop 1940:24224 and mobile 1940:24355. On desktop, hovering a collection highlights its text and displays its image behind the text, matching the supplied screenshot. Mobile has the text interaction without images.

## Summary

Adds the Scrolling collections layout to the existing section settings. Four staggered full-width rows use existing child collection loader data, uppercase collection titles and counts. Authored children retain their Studio identities once; additional visual repetitions omit those attributes and keyboard tab stops. Desktop fine-pointer hover shows a central 320px square image with 350ms entrance/exit transitions. Mobile/touch uses text color feedback and collection navigation. Existing scenarios retain their renderer and settings.
