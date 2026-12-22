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

Each Workspace App declares private `runtimeConfig.fireux.workspace` with
`{ appId, type, canCreate }`. [Workspace](server/read.ts) matches that App ID
against the running server’s `runtimeConfig.public.fireux.appId` and the type
against the domain’s declaration. The domain supplies only its reference type
and collection. Client selection grants no access.

Private Entity reads require Core admission and the verified caller’s matching
AppUser references. Writes recheck authority in the transaction.
Entry and presentation never create an AppUser, Entity or reference.
[Initial and explicit Entity creation](server/create.ts) both require
`canCreate === true`. Initial creation requires an empty reference list
and writes the Entity, reference and any missing
participation atomically. Set `canCreate` to `false` to disable creation.
A null environment override does not clear a compiled Nuxt setting.
See [Workspace](../../../docs/concepts/workspace.md).
