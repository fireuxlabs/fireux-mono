<!-- packages/extensions/fireux-jobs/README.md -->
# FireUX Jobs

The [native Job](entities/Job/) belongs to the [Nuxt layer](nuxt.config.ts).
The [GETs](server/api/job/) use Core’s configured read boundary. The
[scope](entities/Job/server/scope.ts) requires an Ecosystem and a recognised
App role. Set `public.fireux.jobs.categories` or explicitly select
`categoryScope: 'all'`. Tenants see only their own postings.

The [reader](entities/Job/server/read.ts) selects open, public Jobs and
checks the linked Business, Place and source App’s Ecosystem. Collection
returns up to 24 eligible Jobs from at most 240 candidates. Detail uses
the same projection and eligibility checks.

The historical [JobApplication](src/runtime/job/models/job-application.model.ts)
still supports employer offers and rejections and candidate withdrawal.
Acceptance and hiring capacity belonged to the retired JobEngagement flow.
Previously engaged applications remain terminal.

[Create](entities/Job/server/create.ts) writes an open Job with App visibility.
[Update](entities/Job/server/update.ts) checks the author and App, validates
the merged schedule and rechecks both linked documents in the transaction.
Neither operation publishes a Job. HTTP authoring stays closed pending
verified Agent and App participation.

Jobs owns shared job configuration and publishing surfaces.

Start at the [job configuration](src/config/jobs.config.ts) and check the consuming App for enabled behavior.
