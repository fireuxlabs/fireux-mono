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
Bookings owns its reusable lifecycle, provider operations and optional Business-scoped availability/booking tools. The optional Bookings native layer adds `/workspace/business/bookings`; Business does not depend on Bookings. Core owns the
Workspace shell, selection, membership lifetime checks and shared Team controls.
Roster membership alone never grants account access. The existing Place-based directory contribution used by Jobs and Supplier selection creates a root-managed Business identity only, without Team or access grants. An employee recording an employer does not become its operator. Managed Workspace creation is the separate root/Team/access transaction. It honors the App's explicit Workspace creation policy and `business` capacity. The shared creation control counts retained membership grants, including missing roots. Team capacity is separately configured as `business.team`. Current protected commands
require current App membership and its exact Business access grant, and validate
management scope. Business profile fields do not confer a Business subscription.

## Current sources

- `nuxt.config.ts` registers Entity discovery at the package root. `src/module.ts`
  owns App settings. Nitro discovers native API entry points in `server/api/`.
- `entities/Business/server/business.model.ts` defines the persisted Business.
  `entities/Business/shared/` contains browser-safe validation and response contracts.
- `entities/Business/server/create.ts`, `update.ts` and `input.ts` own trusted
  creation, profile updates and shared input validation.
- `entities/Business/server/team/`: authority and roster commands.
- `entities/Business/server/mutation-targets.ts`: root, Team and access targets.
- `entities/Business/composables/useBusinessWorkspace.ts`: selected authorised
  collection and captured browser command intent.
- `entities/Business/components/`: Business presentation.
- `app/pages/workspace/business`: Core-framed Workspace entrance.
- `tools/workspace-migrations/business-identity.mjs`: offline source-to-destination
  plan retaining preimages. It does not connect to Firebase or apply writes.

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
revocation, cross-App targets, creation retries and profile field validation.
Rendered checks establish the UI only; fixtures do not prove deployed Rules,
real membership or live Calendar integration. No live migration or deployment is
implied by source changes.

## Living maintenance

Update this context with stable owner, source or verification changes in the same
patch. Keep transient task state and chat history out. Global context changes
only for repo-wide rules. The package README introduces local guidance.
