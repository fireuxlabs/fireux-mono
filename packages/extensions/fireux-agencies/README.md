# FireUX Agencies

[Agency](entities/Agency/server/agency.model.ts) is the proposed Workspace Entity
for [FairTrace](../../../projects/fairtrace/fairtrace-app/README.md).
The [layer](nuxt.config.ts) registers its components and composables.
[useAgency](entities/Agency/composables/useAgency.ts) acquires Detail through
[GET /api/agency/:id](server/api/agency/[id].get.ts).
[useAgencyWorkspace](entities/Agency/composables/useAgencyWorkspace.ts) binds the
first matching reference to Detail and the sidebar footer.

[Handlers](server/api/agency/) bind the verified `fairtrace-app` user to
`agency` references and the `agencies` collection. [Reads](entities/Agency/server/read.ts)
return only the document ID and supported model fields. A bodyless
[POST /api/agency](entities/Agency/server/create.ts) delegates first creation
to [Workspace](../fireux-workspace/README.md), which commits the Agency,
reference and missing Core participation together. GET never provisions.

Run the [Agency test](../../../tests/agency.test.js) against the local fixture
as described in the App README.
