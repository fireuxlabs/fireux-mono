<!-- packages/extensions/fireux-businesses/README.md -->
# FireUX Businesses

The [FireUX App](../../../projects/fireux/fireux-app/README.md) registers
`fireux-businesses/layer`. The [Business Workspace](entities/Business/components/Workspace/Detail.vue)
uses a typed Business reference on the current AppUser. Its directory entry,
a Place link and a Team roster grant no access.

The authenticated [Business routes](server/api/business/) support explicit
first creation and name and description edits with isolated Firebase Auth
and Firestore. Creation attaches the reference in the same transaction.
The same [private logo editor](../fireux-workspace/README.md#private-logos)
as Project stores only a managed locator under `identity.logo` when isolated
Storage is available. Contact and Place fields stay intact. The public read
omits the locator. Hosted mutations remain closed.
[Deletion](entities/Business/server/delete.ts) requires sole participation and
an empty Business. Any child collection, Job or Supplier link, logo or
additional stored field prevents removal. The transaction also removes the
caller's typed reference.
The [layer](nuxt.config.ts) excludes historical materialisation, profile,
administration and membership handlers that depended on retired Core imports.

[Customer](entities/Customer/) and [Enquiry](entities/Enquiry/) use the selected
`projects/{id}` or `businesses/{id}` parent. The [layer](nuxt.config.ts) registers
the existing [Customer](server/api/business/%5Bid%5D/customers/) and
[Enquiry](server/api/business/%5Bid%5D/enquiries/) handlers for Project too.
Private reads and writes use the configured server SDK, verify Firebase Auth
and check App participation and the exact parent type and ID in the transaction.
Child deletion requires sole participation and keeps the parent attached.
Contacts stay private and separate from both directories.

`enquiries/{enquiryId}` references `customers/{customerId}` under the same parent.
Each enquiry has its own stage and local calendar follow-up date.
Open enquiries may be accepted or declined. Accepted work may be completed.
Accepted and completed records are protected from deletion. Each
Overview derives due counts from the same private collection.

[Task](../fireux-tasks/entities/Task/) stores independent open or completed actions under
`projects/{id}/tasks`. A task can link to one Customer or Enquiry in that
Project. Remove the link before deleting the referenced record. The Calendar
combines task due dates and enquiry follow-ups without creating more records.

See [Business context](docs/ai/businesses-context.md) for source owners, migration
and verification. Source migration does not convert live Company records.
The [Business Entity](entities/Business/) owns components, composables, server
operations and shared contracts. Pages and API handlers live under `app/pages/` and `server/api/`.

The [Collection](app/pages/businesses/index.vue) and
[Detail](app/pages/businesses/%5Bid%5D/index.vue) use `useBusiness().read`
and `/api/business`. The configured projection contains only ID, name and
description. Historical paged directory and profile integrations depend on
retired contracts. A directory entry grants no operator rights.
