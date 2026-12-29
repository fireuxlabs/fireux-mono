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
return only the document ID and supported model fields. The [creation operation](entities/Client/server/create.ts) writes only a Client.
[PATCH /api/client/:id](server/api/client/%5Bid%5D.patch.ts) delegates to
[updateClient](entities/Client/server/update.ts). The transaction rechecks
the exact Client reference and updates only the supplied name or description.
`useClient().update(id, changes)` returns the saved [Client](entities/Client/shared/client.model.ts) with its ID.

Run `node --test tests/client.test.js` from the repository root. The
[Client test](../../../tests/client.test.js) exercises the handlers with
fictional identities and in-memory documents. It requires no Firebase connection.


`useClient().read()` lists authorised records. `create(input)` takes a name
and optional description. [Server admission](../../../docs/concepts/entities.md)
allows a bodyless first creation through Workspace only when the reference
list is empty and creation is enabled. Deletion remains denied. The
[isolated test](../../../tests/entities.test.js) exercises both operations
without creating membership or references.
