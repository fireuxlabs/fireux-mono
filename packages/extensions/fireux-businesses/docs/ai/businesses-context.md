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

`fireux-businesses` owns the independent `businesses` root and its optional
Place links. Place owns locations. The [FireUX App](../../../../../projects/fireux/fireux-app/README.md)
selects Business through route metadata. [Core AppUser](../../../../core/fireux-core/entities/AppUser/server/read.ts)
owns typed participation. First creation attaches the Business in the insert
transaction. Edits recheck the exact Business reference inside the transaction.
The native layer excludes historical materialisation and membership routes.
Roster entries, directory contributions and subscription tier grant no authority.

## Current sources

- [Native layer](../../nuxt.config.ts) registers Business components, composables
  and the [ordinary handlers](../../server/api/business/).
- [Customer](../../entities/Customer/) owns the private contacts of one Project or Business.
  [useCustomer](../../entities/Customer/composables/useCustomer.ts) scopes reads by account,
  parent type, parent ID and Customer. Verify identical IDs under different parents,
  revocation and refusal to delete shared or linked records. Keep the parent attached.
- [Enquiries](../../entities/Enquiry/) reference Customers in the same Workspace by
  `customer_id`. Check that the transaction rejects invalid links, dates and stage
  transitions. Verify the [Overview counts](../../entities/Enquiry/components/FollowUps.vue)
  and [filtered collection](../../entities/Enquiry/components/Collection.vue) agree
  for open and accepted work. A Customer rename must leave Enquiry records intact.
- [Tasks](../../entities/Task/) currently belong to a Project. Check same-parent
  links, linked deletion protection and independent task completion. Calendar
  reads dated tasks and enquiries directly from the selected Project.
- [Business model](../../entities/Business/shared/business.model.ts) defines the stored
  record and the narrow Create, Read and Update contracts. The
  [private Workspace logo](../../../fireux-workspace/README.md#private-logos)
  uses the Business reference and `businesses` collection. Keep the locator
  out of ordinary reads and verify isolation from a Project with the same ID.
- [Creation](../../entities/Business/server/create.ts) and [update](../../entities/Business/server/update.ts)
  validate name and description. Keep Place and contact fields outside these edits.
- [Deletion](../../entities/Business/server/delete.ts) requires sole participation.
  Reject child collections, Job and Supplier references, artwork and legacy fields.
  The [historical directory](../../entities/Business/shared/business-collection.model.ts)
  takes its richer shape from its own normalizer.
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
