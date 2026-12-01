# Work log

## 2026-11-30

- Audited the local branch. Ten remaining section directories have no commit
  history and sixteen tracked section directories have local changes.
- Removed both retired section families from the registries and deleted their
  standalone code and tests. Found no duplicate enabled section titles.
- Formatting, lint, TypeScript and GraphQL, 189 tests, and diff whitespace checks passed.
- The connected Weaverse credential could not read the target project.
- The running local Home response still showed one saved instance of each
  retired section and the footer email form. An SSR smoke check using the
  updated registry and saved references to both retired types confirmed they
  are skipped in storefront and design modes while FAQ still renders.
- Production build remained unverified on retry. Turbopack reported
  `Operation not permitted` when its CSS worker tried to bind to a port.
