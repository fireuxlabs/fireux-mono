# FireUX Tasks

Each of the seven Apps installs [`fireux-tasks/native`](nuxt.config.ts) alongside
[Workspace](../fireux-workspace/nuxt.config.ts). They share [Task](entities/Task/)
under their selected document’s `tasks` collection. The
[API](server/api/workspace/%5Btype%5D/%5Bid%5D/tasks/) validates the App’s
configured type, typed AppUser reference and parent in each transaction.
Deletion also requires sole participation, no children and only known fields.
It never detaches the parent.

[Collection and detail](entities/Task/composables/useTask.ts) follow the active
account and parent. [Calendar](../fireux-workspace/app/components/Workspace/Calendar.vue)
shows date-only deadlines and hides completed work by default. Only FireUX
[adds Project links and follow-ups](../../../projects/fireux/fireux-app/app/plugins/project-tasks.ts).
Its [installed link fields and transaction checks](../../../projects/fireux/fireux-app/task-links/)
replace the default empty set. An Enquiry follow-up does not create a Task.

The [historical Granite module](src/module.ts) stays outside this layer.
[Portfolio reads](entities/Task/shared/read.ts) recognise its title, due date
and active in-progress status. Edits keep the original keys and leave links,
source and stamps alone. Historical task deletion is blocked.
