<!-- packages/extensions/fireux-businesses/docs/ai/businesses-context.md -->
# Business context

Updated: 2026-12-08
Role: living context
Scope: Business identity, Workspace and migration from Company

## Purpose and inheritance

Inherit root `AGENTS.md` and `docs/ai/gpt-context.md`. Business is the reusable
organisation managed by a User through a Workspace. Business identity is
independent of subscription tier. A Business can use Free.

## Ownership and authority

`fireux-businesses` owns the independent `businesses` root, profile commands,
optional Place links, membership-bound Business access and the organisational
Team roster. Place owns locations. App owns branding, deployment and membership.
Bookings owns its reusable lifecycle, provider operations and Business-scoped availability and booking handlers. Business does not depend on Bookings.
The [Business reader](../../entities/Business/server/workspace.ts) checks membership and Business access.
Roster membership alone never grants account access. Jobs and Supplier selection
can [materialise a directory identity](../../entities/Business/server/business/materialize.ts)
from a Place without granting Team membership or operator access. Protected commands
require current App membership and its exact Business access grant, and validate
management scope. Business profile fields do not confer a Business subscription.

## Current sources

- `nuxt.config.ts` registers Entity discovery at the package root. `src/module.ts`
  owns App settings. Nitro discovers native API entry points in `server/api/`.
- `entities/Business/shared/business.model.ts` defines Business and its narrow read projection.
  `entities/Business/shared/` contains browser-safe validation and response contracts.
- `entities/Business/server/update.ts` and `input.ts` own name and description edits.
  The historical Workspace profile PATCH is closed. Contact and Place links
  are outside ordinary edits.
- [useBusiness](../../entities/Business/composables/useBusiness.ts) acquires
  the ordinary directory and Detail via `/api/business`. The [plural GETs](../../src/runtime/server/api/businesses/),
  paged manager and diagnostic page remain outside native discovery.
  Historical relationship readers are separate from the ordinary directory.

## Migration boundary

Company's former same-id Place role is retired from active package APIs.
Legacy `companies` records and `company_id` fields require an explicit data
cutover. Keep ids when converting records so existing references remain stable,
copy public business identity from the former Place, and retain that Place as an
explicit location. Never infer Business access from a public Company marker,
Place attribution or Team roster. Operators must supply reviewed membership-bound
ownership. Refuse destination collisions. Copy, verify and retirement are separate
operations. No runtime fallback reads old Company records.

## Refresh and verification

Before changing scope, inspect the model, authority, native registration, real
Suppliers/Jobs consumers and the first App. Verify source-owned Business tests,
affected consumer tests, package build and App typecheck. Test membership
revocation, cross-App targets, directory contributions and profile field validation.
Rendered checks establish the UI only; fixtures do not prove deployed Rules,
real membership or live Calendar integration. No live migration or deployment is
implied by source changes.

## Living maintenance
Update this context when ownership, verification or source entrypoints change.
