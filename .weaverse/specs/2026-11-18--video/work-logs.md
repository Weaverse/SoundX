# Work log

## 2026-11-18

- Read all four Figma frames and implemented the contained and full-width variants.
- Registered the Video section on both client and server via the existing schema list. Media is selected in Studio. The shared content fields start with the contained layout's copy.
- Live playback, media framing, and inspector edits remain pending testing with selected Studio media.
- Passed format, lint, typecheck with GraphQL validation, all 50 tests, and diff check. The render test covers layout selection, video markup, CTA, and Studio identity attributes.
- Aligned vertical section padding with Collection. Added a Round corners switch and a conditional 0–40 px radius slider, with 16 px as the suggested value. Verified radius on/off rendering, scoped Biome, typecheck, and diff check.
- Compared the two layouts against all four Figma frames. Chrome fixture verification passed at 320, 375, 768, 1024, and 1728 px for frame dimensions, poster selection, centered CTA, section spacing, and corner radius without horizontal overflow. Live merchant-video playback remains pending.
- The isolated commit snapshot passed format, lint, typecheck, tests, and production build after rerunning past the existing Next.js 16.4.4 security notice.
