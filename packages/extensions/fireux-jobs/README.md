<!-- packages/extensions/fireux-jobs/README.md -->
# FireUX Jobs

The [native Job](entities/Job/) belongs to the [Nuxt layer](nuxt.config.ts).
Both ordinary GETs remain closed pending linked Business, Place and source App checks. The reader retains category and tenant scope. The historical [JobApplication](src/runtime/job/models/job-application.model.ts)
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
