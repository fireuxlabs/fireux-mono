# FireUX Team

Each of the seven default Workspace Apps installs this [layer](nuxt.config.ts).
The [Team page](app/pages/workspace/team/index.vue) uses the selected Workspace
and [Working Index](../fireux-workspace/app/components/Workspace/WorkingIndex.vue).
Search matches names and work roles within the chosen status filter.

[TeamMember](entities/TeamMember/shared/team-member.model.ts) lives under
`{app.workspaceCollection}/{parentId}/team-members/{memberId}`. A new member
starts active. The name and optional work role are editable. Deactivation
and reactivation preserve the ID. There is no permanent removal or account
invitation. Historical `team/{userId}` memberships and shifts stay separate.

[Collection and detail](entities/TeamMember/composables/useTeamMember.ts)
subscribe directly to the configured named database. Access requires Rules
for the roster itself. A denied read hides the form and shows an access error.
The current BuenoHost and FairTrace Rules cover Tasks only under their parents.
Development databases with open Rules are unsuitable for private staff data.

The [POST and PATCH handlers](server/api/workspace/%5Btype%5D/%5Bid%5D/team-members/)
use authenticated Nitro requests. Each transaction verifies the [configured
parent](server/parent.ts), exact typed AppUser reference and parent existence.
Work roles and status never confer authority.
