<!-- packages/extensions/fireux-workspace/README.md -->
# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace`. Add it after the App's chosen
Entity layer and before the Ecosystem. The [Workspace layer](nuxt.config.ts)
has no parent. The Ecosystem inherits Core. Workspace still imports Core
operations directly in [read](server/read.ts) and [create](server/create.ts).

The [parent page](app/pages/workspace.vue) selects the Workspace layout and
renders `NuxtPage` inside `ClientOnly` for the App’s Workspace homepage and
nested destinations, including the shared [Overview](app/pages/workspace/overview.vue).
The [layout](app/layouts/workspace.vue) links the wordmark to `/workspace`
and displays the selected Entity with `UUser`. Each domain exposes
`useWorkspaceIdentity()` from its `useXWorkspace.ts`.
The layout sets `workspace-layout` on the document body for App-owned styling.

All five Apps use [Navigation](app/components/Workspace/Navigation.vue) without
overrides. Static pages under `/workspace/` opt in with
`definePageMeta({ navigation: { label, icon, order } })`. The shared component
orders canonical routes by `order` then path. Pages with the same optional
`navigation.group` label appear under one heading. Other links stay at the
top level. Grouping changes neither the route nor its authority.
The inherited Overview has order 0. Aliases and dynamic routes add no entries.
A destination stays active on its descendants.

[useWorkspace()](app/composables/useWorkspace.ts) takes no arguments.
It uses the Core identity to read
[participation and references](server/api/workspace/index.get.ts) by App and UID.
It restores the first reference matching the Entity type in `app.workspace`.
Each domain's `useXWorkspace()` passes the reactive `entityId` to `useX(id)`,
which exposes the named Entity with `status`, `error`, `refresh`, `create` and `update`. A missing ID
leaves Detail idle. Of the five Workspace Entities, only Project also has
a Collection and standalone Detail.

The shared [Workspace Detail](app/components/Workspace/Detail.vue) presents creation,
editing and recovery on the home page. The domain’s `create(signal)` sends
the initial POST to its own endpoint. [`fireux-workspace/entity`](shared/entity.ts)
exports `WorkspaceEntity` and `readWorkspaceChanges` for name and description.
Kitchen retains its capability fields and domain validation.

Each Workspace App declares private `runtimeConfig.fireux.workspace` with
`{ appId, type, canCreate }`. [Workspace](server/read.ts) matches that App ID
against the running server’s `runtimeConfig.public.fireux.appId` and the type
against the domain’s declaration. The domain supplies only its reference type
and collection. Client selection grants no access.

Core verifies the caller and admits the App. Workspace checks the domain
binding. An exact `{ type, id }` in that AppUser’s `myWorkspaces` then
authorises basic Entity reads and edits equally for anonymous and registered
Firebase users. PATCH rechecks authority in the transaction.
Entry and reads never create an AppUser, Entity or reference.
[Initial and explicit Entity creation](server/create.ts) both require
`canCreate === true`. Initial creation requires an empty reference list
and writes the Entity, reference and any missing
participation atomically. Set `canCreate` to `false` to disable creation.
A null environment override does not clear a compiled Nuxt setting.
See [Workspace home and creation](../../../docs/concepts/workspace.md#workspace-creation).
