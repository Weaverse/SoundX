# Implementation and verification

1. Keep Scenario 2 as the missing-value and new-preset layout. Scope Scenario 1
   dimensions and responsive grid rules to the imageless layout without removing
   the saved image or changing current Scenario 2 behavior.
2. Register Heading, Paragraph, and Submit as direct children alongside the
   existing Form field. Use one flat preset, route introductory copy outside the
   native form, and keep Submit at the end. Use the shared Heading level resolver.
3. Preserve the two independent block-mode flags and existing serialized fields,
   identities, order, required/placeholder rules, and client-only form guard.
4. Verify SDK Section Preview and a saved payload roundtrip. Compare Scenario 2
   before and after with identical settings, measure Scenario 1 at 1728, 834,
   375, 767, and 768 px, and check keyboard order, native validation, and network
   behavior. Run format, lint, typecheck, tests, and whitespace checks.

## Files touched

- `src/sections/contact-form/` layout, fields, leaf renderers, and schemas
- `src/lib/weaverse/` client and server schema registrations
- `tests/` Contact Form and server registry regression coverage
- This spec

## Remaining Studio review

Check Add section versus Section Preview, select/outline each leaf, then edit,
reorder and delete fields, switch layouts, save, and reopen an existing page.
Do not publish as part of this change. No backend or email delivery is in scope.
