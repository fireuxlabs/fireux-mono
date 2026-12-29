<!-- packages/ecosystem/fireux-buenohost/docs/ai/buenohost-context.md -->
# BuenoHost GPT Context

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
present their own stays, contact details and enquiry forms. Both extend
`fireux-buenohost/nuxt` directly. Neither visitor App loads the deferred
Property layer, creates a Property, or confirms a reservation.

The global App uses native Nuxt UI and extends `fireux-properties` followed by
`fireux-workspace`. [The BuenoHost layer](../../nuxt.config.ts) supplies Core and
the [Firebase binding](../../src/config/firebase/ecosystem.config.ts).
The App identifies itself as `buenohost-app`, enables guest Auth and adds
its Web registration. The Workspace
entrance at `/` and `/workspace` supports initial Property creation and editing the selected Property.
For a read-only participation check use authenticated `GET /api/workspace`.
Check the active `apps/buenohost-app` admission and
the operator's `users/{uid}` membership in the named `buenohost` database.
The deferred [tenant layer](../../src/config/app/property-layer.ts) retains
Reservations and ecosystem presentation. Its historical Property integration
has retired. Review tenant scope and reservation authority before enabling
these operations. The global App's Property access does not extend to tenants.

## Ownership boundaries

- BuenoHost owns ecosystem Firebase configuration and shared brand assets.
  The App owns identity, routes, deployment, and property-specific copy.
- [Property](../../../../extensions/fireux-properties/README.md) owns its model,
  acquisition and presentation. [Workspace](../../../../../docs/concepts/workspace.md)
  selects the first `property` reference. Trusted reads require the exact type
  and document ID on the admitted AppUser. Historical relationships grant no
  native access.
- Reservations owns Property-scoped reservation and calendar facts. Authored
  stay or contact copy does not create a reservation or grant access.
- Respect the active App's authorised Property scope. AppUser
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
- The [Firebase CLI configuration](../../src/config/firebase/firebase.json)
  targets the named `buenohost` database. Its [Rules](../../src/config/firebase/firestore.rules)
  deny direct client reads and writes for all Apps, including tenants.
  Use trusted Nitro handlers and verify the deployed release against source.
  The adjacent `rules/reservation-authority.rules` remains inactive.
- Relevant maps: `docs/concepts/app-config.md`,
  `docs/concepts/runtime-filesystem.md` and `packages/core/fireux-core/README.md`

## Industry research

The global App retains commercial copy and industry research under
`projects/buenohost/buenohost-app/legacy/` outside Nuxt discovery.
The historical research entrypoint is `legacy/search-demand.ts`.
It consumes FireUX AI's research contract for sourced operator jobs, ranked proposals,
Tool hypotheses and independent need/readiness assessments. Research does not
change Property or Reservation authority, Workspace navigation or tenant-App
policy. Refresh source findings and bounded implementation assessments when their
inputs change. Verify shared rendering and evidence references separately from operator acceptance.

## Refresh and verification

When the ecosystem binding, Firebase project/database, global/tenant roles,
shared media, brand projections, Property ownership, Reservation authority,
or availability locking changes, refresh this file against current source.
For the global App verify prepare, typecheck, build and navigation between
`/`, `/account`, `/workspace` and `/workspace/overview` on port 3012. Use
[isolated records](../../../../../tests/property.test.js) for provisioning,
restoration, account switching and denied access. Check desktop and mobile.
Verify direct App dependencies, module/layer registration, brand assets,
Reservation command authority and availability locking through source review
and relevant tests, plus affected App preparation/build and route checks.
The brand renderer, former guard suite and Rules deployment wrappers remain
removed. Verify App targets, build origins and runtime environments separately.
This does not provision backend resources or deploy Rules. Before an authorized deployment, establish the exact Firebase target,
compile/test the intended Rules, retain the current release and source, and
read back the deployed source as required by the mutation context. The current
Rules deliberately allow public reads and writes for development; Reservation data is therefore not protected from direct clients.
Follow `docs/ai/firestore-mutations-context.md` for the shared development policy
and replace it with verified product permissions before shipping.

## Living-context maintenance
Refresh this context when BuenoHost ownership or working conventions change.
Keep apartment listings and booking plans outside it.
