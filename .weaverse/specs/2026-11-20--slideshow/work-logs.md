# Work logs

## 2026-11-20

Created the parent and slide schemas for review. Rendering, registration and interaction remain pending. Studio provides all slide content.

Biome and project typecheck, including GraphQL validation, passed.

Implemented both responsive layouts and registered the section and slide renderers. The slideshow observes authored children and preserves Studio identity. Valid slides get dot controls when more than one is present. The original dot assets render at 32px inside 48px targets. Ring opacity transitions in 300ms and background slides crossfade in 500ms on desktop and 350ms on mobile. Reduced motion disables the transitions. Authored images come from Studio.

Lint, typecheck/GraphQL, 68 tests and git diff --check passed. The slideshow regression test exercises the actual Weaverse renderer. Live Studio editing, appearance, and transitions remain to be checked in a browser. No commit.

Populated the three slide presets with Figma copy. Added a 300ms ease-out color transition for both CTA variants and ring scale/fade on desktop hover for both layouts. Format, lint, typecheck, all 68 tests, production build, and diff checks passed before the scoped commit.

## 2026-11-25

Confirmed the `feat/homepage-sections` branch and reviewed both repository guidance files. Updated the responsive slideshow CSS for the approved side and centered layouts. Retained the existing frame sizes, shared preset, Studio CTA preview, and slide selection by ID. Added coverage for preset images, blank CTA URLs, and authored child order when the item array has a different order.

Repository format check, lint, typecheck with GraphQL validation, both Slideshow tests, and `git diff --check` passed. Chrome headless exited before rendering, loopback binding failed, and the computer-use browser host was unavailable. Browser measurements, mouse and touch interactions, keyboard selection, and preservation of selection during live layout changes remain pending. Studio selection, outline, editing, and the Figma prototype remain unverified.

Prepared an offline fixture at `/private/tmp/soundx-slideshow-review/index.html` with the real slideshow components and CSS, local assets, a sample CTA URL, an in-place layout control, and speaker → soundbar → headphones as the authored order. The fixture uses browser adapters for Next.js image, link, and navigation. Open the file in a browser and use `measureSlideshow()` in the console after each viewport or layout change. Add `?preset` to use the original preset order or `?studio&no-link` to inspect the blank CTA in local design mode.

Follow-up in Chrome used the offline fixture with the real components and CSS. At 1728px, 834px, and 430px, both layouts preserved their frame heights; the side layout measured the approved insets, 0%/10%/10% overlay, and 8/16/24px gaps. The centered layout measured a 24% overlay, 8/24/40px gaps, dot centers at 795.98px/375.13px/375px, and a mobile eyebrow at 38px. Heading sizes were 53px/44px/44px and description weight was 500.

Mouse hover and click at 1728px and 834px and touch-emulated taps at 834px and 430px verified both layouts. The 48px targets, 32px rings, 300ms ring/CTA transitions and 500ms/350ms crossfade were preserved. Keyboard Enter and Space selected slides; reduced motion removed transitions. Toggling either layout with speaker → soundbar → headphones as the authored order retained the active slide ID, order, image, copy and CTA URL. The design-mode fixture displayed the label as a disabled CTA when its URL was blank. Live Studio editing and Figma Prototype were not tested.

Independent Chrome verification used a temporary Next.js route with the Weaverse runtime. All six viewport and layout combinations matched the approved frame geometry, copy gaps, overlays and dot positions. The side layout's mobile heading wraps naturally to two lines with the shared opening slide. Mouse, emulated touch, keyboard selection, reduced motion and changing the layout of reordered slides passed. The isolated Slideshow snapshot passed format, lint, typecheck with GraphQL validation, all 76 tests, production build and diff checks. Live Studio editing and published rendering remain unverified.
