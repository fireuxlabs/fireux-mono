<!-- packages/extensions/fireux-clients/README.md -->
# FireUX Clients

[Client](entities/Client/) is the Workspace Entity
for [FairTrace](../../../projects/fairtrace/fairtrace-app/README.md).
The [layer](nuxt.config.ts) registers its components and composables.
[useClient().read(id)](entities/Client/composables/useClient.ts) acquires Detail through
[GET /api/client/:id](server/api/client/%5Bid%5D.get.ts).
[useClientWorkspace](entities/Client/composables/useClientWorkspace.ts) binds the
first matching reference to Detail and supplies the shared layout’s identity.

[Handlers](server/api/client/) use the admitted AppUser’s `client` references
for private access to `clients`. [Reads](entities/Client/server/read.ts)
return only the document ID and supported model fields. A bodyless
[POST /api/client](entities/Client/server/create.ts) delegates first creation
to [Workspace](../fireux-workspace/README.md), which commits the Client,
reference and missing Core participation together. Opening the Workspace never
invokes this command.

[PATCH /api/client/:id](server/api/client/%5Bid%5D.patch.ts) delegates to
[updateClient](entities/Client/server/update.ts). The transaction rechecks
the exact Client reference and updates only the supplied name or description.
`useClient().update(id, changes)` returns the saved [Client](entities/Client/shared/client.model.ts) with its ID.

Run `node --test tests/client.test.js` from the repository root. The
[Client test](../../../tests/client.test.js) exercises the handlers with
fictional identities and in-memory documents. It requires no Firebase connection.

`useClient().read()` lists only referenced clients. `create()` accepts no fields
and can establish the first reference. The [isolated Entity test](../../../tests/entities.test.js)
uses named creation and clean deletion without provisioning a Workspace.
Deletion remains disabled outside that test.
