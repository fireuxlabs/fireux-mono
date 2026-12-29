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
It selects a matching reference for `app.workspace`. Overview can open another
authorised ID via `workspaceId`. Selection lasts for the current account and
falls back to the first matching reference after revocation.
Each domain’s `useXWorkspace()` binds `entityId` to `useX().read(entityId)`.
A missing ID leaves Detail idle. All five domains support scoped `read()`
collections. Project also has standalone Collection and Detail pages.
Selection stays with Workspace.

The shared [Workspace Detail](app/components/Workspace/Detail.vue) still
requests initial creation through the selected Entity's bodyless POST.
The Workspace host supplies defaults and links the new ID in that transaction.
[`fireux-workspace/entity`](shared/entity.ts)
exports `WorkspaceEntity` and `readWorkspaceChanges` for name and description.
Kitchen retains its capability fields and domain validation.

Each Workspace App declares private `runtimeConfig.fireux.workspace` with
`{ appId, type, canCreate }`. [Workspace](server/read.ts) matches that App ID
against the running server’s `runtimeConfig.public.fireux.appId` and the type
against the domain’s declaration. The domain supplies only its reference type
and collection. Client selection grants no access.

Core verifies the caller. [Workspace admission](server/middleware/entity-access.ts)
checks the domain binding and admits the App through [readWorkspace](server/read.ts). An exact `{ type, id }` in that AppUser’s `myWorkspaces` then
authorises basic Entity reads and edits equally for anonymous and registered
Firebase users. PATCH rechecks authority in the transaction.
Entry and reads never create an AppUser, Entity or reference.
The separate [provisioning helper](server/create.ts) requires
`canCreate === true`. Initial creation requires an empty reference list
and writes the Entity, reference and any missing
participation atomically. The domain operation writes only its own record.
Existing Project participants may also submit a named Project explicitly.
This host does not grant standalone Entity deletion.
A null environment override does not clear a compiled Nuxt setting.
See [Workspace home and creation](../../../docs/concepts/workspace.md#workspace-creation).
