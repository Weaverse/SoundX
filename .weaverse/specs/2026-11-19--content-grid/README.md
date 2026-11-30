# Content Grid

- Status: Studio block update implemented for review
- Owner: SoundX maintainers
- Created: 2026-11-19
- Last Updated: 2026-11-27

## Original Prompt

Within [Issue #3](https://github.com/Weaverse/SoundX/issues/3), review the Content Grid designs and propose the section architecture before implementation. Desktop Figma node: 1728:3796; mobile: 1732:23163 in file oJ1u6eu6ZPxP9FY3BFcipu.

## Summary

The user approved a parent schema with heading/link, desktop hover zoom controls and promotion banner settings, plus a child image-tile schema. The desktop layout has five image tiles and a final promotional banner; mobile stacks the tiles and hides the promotional banner.

## Scope updates

The user requested the reviewed schema be written to the repository. This step does not register the section or implement its UI.

The Studio block update adds direct Heading and View all link children before
the original five tiles in the preset. Saved sections retain their editable
section-level heading and link, including explicitly blank values.
