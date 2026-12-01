# Work log

## 2026-11-18

- Read all four Figma frames and implemented the contained and full-width variants.
- Registered the Video section on both client and server via the existing schema list. Media is selected in Studio. The shared content fields start with the contained layout's copy.
- Live playback, media framing, and inspector edits remain pending testing with selected Studio media.
- Passed format, lint, typecheck with GraphQL validation, all 50 tests, and diff check. The render test covers layout selection, video markup, CTA, and Studio identity attributes.
- Aligned vertical section padding with Collection. Added a Round corners switch and a conditional 0–40 px radius slider, with 16 px as the suggested value. Verified radius on/off rendering, scoped Biome, typecheck, and diff check.
- Compared the two layouts against all four Figma frames. Chrome fixture verification passed at 320, 375, 768, 1024, and 1728 px for frame dimensions, poster selection, centered CTA, section spacing, and corner radius without horizontal overflow. Live merchant-video playback remains pending.
- The isolated commit snapshot passed format, lint, typecheck, tests, and production build after rerunning past the existing Next.js 16.4.4 security notice.

## 2026-11-25

- Updated Contained from Figma frames `1154:12325`, `1569:16256`, and `1582:17213`. Desktop uses the theme page width, and tablet and mobile use full-bleed frames. Added layout-specific fallback posters and a Studio CTA preview for empty URLs.
- The new Contained preset enables a 16 px desktop radius. The Chrome fixture measured frame sizes of 1336 × 670 px at 1728 px, 834 × 469.125 px at 834 px, and 430 × 322.5 px at 430 px. It also checked long copy and desktop radius settings.
- The isolated snapshot passed format, lint, typecheck with GraphQL validation, all 74 tests, and the Next.js production build. The worktree passed format, lint, all 80 tests, and the diff check.
- Designer review remains pending for the radius carried over when switching a new Video section to Full width. Live Studio controls, CTA navigation, and merchant-video playback remain unverified.

## 2026-11-26

- Follow-up from Studio review: fix CTA alignment after introducing nested Video blocks and clarify the Heading level control. The Content block now inherits alignment in the Video stylesheet. The inspector explains that heading level changes the HTML tag while preserving the text size.
- The Chrome fixture verified left, center, and right alignment for both layouts at 1728, 834, and 430 px. All nine Video tests, targeted Biome checks, typecheck with GraphQL validation, and the diff check passed. Editing the heading in live Studio remains unverified.
- Follow-up: explicit heading levels now set both the HTML tag and the matching SoundX font size, line height, and font weight via the existing typography utilities. Design default retains the preset's responsive typography. The Video tests cover explicit H1 and H4 selections and the Full width default.
- Moved Subheading, Heading, Paragraph, and Button to the Video preset root. An internal layout wrapper preserves spacing and alignment. The previous Content block remains registered for compatibility with saved nested items. The SDK preset test verifies the direct children and their order. Format, lint, typecheck with GraphQL validation, all 104 tests, and the diff check passed. The live Studio tree remains pending verification.
