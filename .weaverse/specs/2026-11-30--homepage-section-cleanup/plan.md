# Plan

Audit section paths against branch history and the working tree. Check enabled
top-level schema titles. Remove the two retired sections and their child schemas
from both registries, then remove their dedicated render modules and tests.
Validate registry parity and the remaining application.

## Verification

Run format, lint, typecheck, tests, build, and diff whitespace checks. Check
the active section titles and inspect the local Home response when available.

## Deferred work

The repository cleanup does not update pages authored in Weaverse. Studio
page data and publishing remain separate from this change.

## Files touched

- Client registry and shared server schema list
- Standalone Newsletter and Promotion Grid implementations and dedicated tests
- Server fixture and registry regression tests
