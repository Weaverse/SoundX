# Plan

1. Reuse the image asset that matches the three Figma exports. Retain authored desktop and mobile image support.
2. Use a 16:9 desktop and tablet frame and a 4:3 mobile frame. Allow longer authored copy to grow beyond the minimum height.
3. Match each frame's content gutters, bottom padding, type sizes, and overlay. Use the shared button and theme tokens.
4. Add independent Content width and Vertical padding controls for both layouts. Use the theme Page width for Fixed and Pilot's responsive padding presets. Keep the background and scrolling text anchored to the banner.

## Verification

Check the Figma viewport sizes in Chromium, including the correct image, button position, and responsive overlay. Check merchant image overrides, Studio attributes, and the other Image Banner layout for regressions.

## Deferred

Live Studio review follows local verification. The merchant continues to choose the button destination through the existing link setting.

## Files touched

- src/sections/image-banner/index.tsx
- src/sections/image-banner/schema.ts
