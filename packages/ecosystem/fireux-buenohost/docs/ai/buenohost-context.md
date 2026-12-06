# BuenoHost GPT Context

Updated: 2026-11-12
Ref: 864d6c09b
Role: living context
Scope: BuenoHost ecosystem and its property-hosting apps

This context inherits the root `AGENTS.md` and `docs/ai/gpt-context.md`.

## Purpose and scope

BuenoHost is an ecosystem, not a standalone FireUX product exception.
`packages/ecosystem/fireux-buenohost` owns its ecosystem identity, Firebase
binding, and shared ecosystem media. `projects/buenohost/buenohost-app` is the
global ecosystem app. Tenant apps such as
`projects/buenohost/book-with-nats` and
`projects/buenohost/ausfinn-apartments` belong to the same ecosystem and
select their own bounded property targets.

Apps with Property Workspace select `fireux-buenohost/property-layer`, which
composes Properties, Reservations and BuenoHost in their existing precedence.
The ecosystem declares selected domain modules through native module dependencies;
App identity, policy and optional capabilities remain App-owned.

## Ownership boundaries

- BuenoHost owns ecosystem Firebase configuration and shared brand assets.
  The App owns identity, routes, deployment, and property-specific copy.
- Properties owns canonical Property identity, Workspace and venue links.
  Place supplies independently owned venue facts. Preserve protected
  management, Team, and valuation fields when exposing a public summary.
- Reservations owns Property-scoped reservation and calendar facts. Authored
  stay or contact copy does not create a reservation or grant access.
- Workspace uses the active App's scoped Property association. AppUser
  membership and Team roster do not substitute for the domain's authority.
  Protected reservation management requires its authenticated server runtime.
- Inspect the App config and package registration before changing either
  the native composition or a retained consumer. Live data changes and
  launch remain separately authorized.

## Authority and current sources

Use current source and available tests above this document:

- Ecosystem package: `packages/ecosystem/fireux-buenohost`
- Canonical brand family:
  `packages/ecosystem/fireux-buenohost/src/runtime/public/img/ecosystem/brand`
- Firebase project: `buenohost-ecosystem`; named identity/runtime database:
  `buenohost`
- Global app config: `projects/buenohost/buenohost-app/nuxt.config.ts`
- Tenant reference: `projects/buenohost/book-with-nats/nuxt.config.ts`
- Second tenant reference:
  `projects/buenohost/ausfinn-apartments/nuxt.config.ts`
- Property package: `packages/extensions/fireux-properties`
- Reservation package: `packages/extensions/fireux-reservations`
- Reservation command boundary:
  `packages/extensions/fireux-reservations/src/runtime/property/server/reservations`
- BuenoHost development Rules target:
  `packages/ecosystem/fireux-buenohost/src/config/firebase/firestore.template.rules`
  selects the shared Core open-development fragment. The adjacent
  `rules/reservation-authority.rules` is retained inactive policy, not deployed
  privacy protection.
- Relevant maps: `docs/concepts/app-config.md`,
  `docs/concepts/runtime-package.md`, and `packages/core/fireux-core/src/runtime/layouts/README.md`

## Industry research

The global App owns `projects/buenohost/buenohost-app/app/search-demand.ts`.
It consumes FireUX AI's research contract for sourced operator jobs, ranked proposals,
Tool hypotheses and independent need/readiness assessments. Research does not
change Property or Reservation authority, Workspace navigation or tenant-App
policy. Refresh source findings and bounded implementation assessments when their
inputs change. Verify shared rendering and evidence references with FireUX AI's
`src/test/research/review.test.mjs`; operator acceptance remains a separate proof.

## Refresh and verification

When the ecosystem binding, Firebase project/database, global/tenant roles,
shared media, brand projections, Property ownership, Reservation authority,
or availability locking changes, refresh this file against current source.
Verify direct App dependencies, module/layer registration, brand assets,
Reservation command authority and availability locking through source review
and relevant tests, plus affected App preparation/build and route checks.
The brand renderer, former guard suite and Rules deployment wrappers remain
removed. Nuxt/Firebase App artifacts use `tools/firebase-release`; App manifests
own targets and build origins, and each App requires a reviewed runtime environment.
This does not provision backend resources or deploy Rules. Before an authorized deployment, establish the exact Firebase target,
compile/test the intended Rules, retain the current release and source, and
read back the deployed source as required by the mutation context. The current
Rules deliberately allow public reads and writes for development; Reservation data is therefore not protected from direct clients.
Follow `docs/ai/firestore-mutations-context.md` for the shared development policy
and replace it with verified product permissions before shipping.

## Living-context maintenance

Keep stable BuenoHost ownership and working conventions here. Do not add
temporary task state, apartment listings, deployment history, chat notes, or
speculative booking plans. Update repo-wide context only when the change also
alters the repository-wide contract.
