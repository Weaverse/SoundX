# FAQ

- Status — Implemented and verified locally and in unsaved Studio edits. Saving and reopening in a dedicated test draft remains unverified.
- Owner — SoundX storefront maintainers
- Created — 2026-11-29
- Last Updated — 2026-11-29

## Original Prompt

[Homepage sections issue #3](https://github.com/Weaverse/SoundX/issues/3) requests the approved homepage and editorial sections with editable Weaverse schemas and responsive storefront layouts.

The FAQ implementation request approves a flat FAQ with a Heading, Description, Support info, and six FAQ item siblings. It specifies Figma nodes 3964:24792, 3964:24960, and 3964:25012, exact Figma headset and chevron glyphs, explicit storefront visibility, and a single open answer. The fourth preset row starts open in the editor. The fourth row and support start with storefront visibility off.

## Summary

The FAQ separates intro roles from the question panel and follows authored row order. Studio and section preview render drafts for selection. A storefront row requires an enabled visibility switch and a nonblank question and answer. Enabled support can display either authored line independently. The storefront omits empty columns and skips the entire section when all its content is ineligible.
