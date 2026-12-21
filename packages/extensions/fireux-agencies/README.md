<!-- packages/extensions/fireux-agencies/README.md -->
# FireUX Agencies

[Agency](entities/Agency/server/agency.model.ts) is the Workspace Entity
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
reference and missing Core participation together. Workspace entry never invokes this command.

The [Agency test](../../../tests/agency.test.js) skips hosted work by default.
Run it only with explicit authorisation for `fairtrace-ecosystem` after building
the App. Setting `FAIRTRACE_LIVE_TEST=fairtrace-ecosystem` creates two anonymous
accounts and one fictional Agency through the native API. It checks concurrent
creation, private reads, account isolation and denial of direct client reads.
