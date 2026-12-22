<!-- packages/extensions/fireux-workspace/README.md -->
# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace`. Add it after the App's chosen
Entity layer. Workspace [extends Core](nuxt.config.ts), giving the Entity
priority over Workspace and Workspace priority over Core.

The [parent page](app/pages/workspace.vue) selects the Workspace layout and
renders `NuxtPage` inside `ClientOnly` for the App’s Workspace homepage and
nested destinations, including the shared [Overview](app/pages/workspace/overview.vue).
The [layout](app/layouts/workspace.vue) presents the dashboard. Each App’s Footer
shows its selected Entity Pill when available and the Core
[UserPill](../../core/fireux-core/app/components/User/Pill.client.vue) linking to Account.
Only FireUX and Misebox override [Navigation](app/components/Workspace/Navigation.vue).

[useWorkspace()](app/composables/useWorkspace.ts) takes no arguments.
It uses the Core identity to read
[participation and references](server/api/workspace/index.get.ts) by App and UID.
It selects the first reference matching the Entity type in `app.workspace`.
Each domain's `useXWorkspace()` passes the reactive `entityId` to `useX(id)`,
which exposes the named Entity with `status`, `error` and `refresh`. A missing ID
leaves Detail idle. Collections are acquired explicitly with `useXCollection()` where needed.
[Shared reads](server/read.ts) check admission and membership, batch referenced
documents and check the exact target again inside write transactions. Only the
owning server supplies the App, type and collection. Entities shape their responses.
Entry and presentation never create an AppUser, Entity or reference.
[Transactional creation](server/create.ts) remains separate. Initial creation
requires an empty reference list and writes the Entity, reference and any missing
participation atomically. See [Workspace](../../../docs/concepts/workspace.md).

Only historical consumers in Businesses, Suppliers, Marketplace and legacy
Properties use the [Team members](src/runtime/workspace/server/team/members.ts),
[roles](src/runtime/workspace/server/team/roles.ts),
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts)
and [creation policy](src/runtime/workspace/utils/policy.ts) exports.
These modules remain outside native discovery.
