# Work log

## 2026-11-27

- Captured the original Scenario 2 SDK preview in Chromium at 1728, 834, 768,
  767, and 375 px, including customized and intentionally imageless sections.
- Implemented the two scenarios, the eight direct blocks, and independent
  legacy switches for copy and fields. The local SDK Section Preview and
  roundtrip tests kept the correct content, identities, and blank/deleted
  states. Legacy sections without a layout kept the Scenario 2 appearance.
- Compared Scenario 2 before and after at all five widths: measured card and
  field geometry, typography, and image placement matched with the same data.
  Scenario 1 was one column at 767 px and below and two columns at 768 px and
  above. At 1728 and 834 px the card was 720 px and the form 640 px wide; at
  375 px the form was 327 px wide. Submit measured 87×49 px with the existing
  theme Button, compared with 88×49 px in Figma.
- In a Chromium fixture using the real SDK stores, edits, added/removed fields,
  reordered fields, and an explicit heading level survived switching layouts.
  Tab followed the edited order. Empty and invalid email were blocked by
  native validation. A valid submit was canceled with no POST or navigation.
- Format, lint, typecheck, GraphQL validation, 134 tests, and whitespace checks
  passed. Live Studio Add section, selection/outline, dragging, and save/reopen
  were not exercised. Nothing was published.
