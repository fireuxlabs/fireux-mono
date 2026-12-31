<!-- packages/extensions/fireux-workspace/README.md -->
# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace`. Add it after the App's chosen
Entity layer and before the Ecosystem. The [Workspace layer](nuxt.config.ts)
has no parent. The Ecosystem inherits Core. [Workspace reads](server/read.ts) consume
Core’s App admission and AppUser participation.

The [parent page](app/pages/workspace.vue) selects the Workspace layout and
renders `NuxtPage` inside `ClientOnly` for the App’s Workspace homepage and
nested destinations, including the shared [Overview](app/pages/workspace/overview.vue).
The [layout](app/layouts/workspace.vue) links the wordmark and sidebar footer
to `/workspace`. The navbar links the selected Entity’s name to `/workspace/overview`.
The navbar, footer and Overview share the layout’s reactive identity from
`useWorkspaceIdentity()` in the domain’s `useXWorkspace.ts`.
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
Overview selects a reference matching `app.workspace` before navigating.
The tab remembers that choice in `sessionStorage` for the App, UID and Entity
type. On reload, Workspace checks it against current references before reading
the Entity. A revoked choice is cleared and the first remaining match opens.
If storage is unavailable, selection lasts in memory until reload.
An AppUser can have references to multiple types in the same App.
[Core](../../core/fireux-core/entities/AppUser/server/read.ts) validates
participation and typed references. Selection grants no access.
Entry and reads never create records.

The selected Entity supplies its ordinary name and description through the
configured Detail read. With the Auth and Firestore emulators connected,
all five Apps let users create their first Entity and edit its name and description.
[Workspace Detail](app/components/Workspace/Detail.vue) renders the shared
[Create form](app/components/Workspace/Create.vue). Each Entity supplies its
typed creation operation through its Workspace adapter.
`canCreate` indicates global App eligibility. The [Entity routes](../../../docs/concepts/entities.md#private-entity-routes)
verify write authority in the transaction and reject hosted mutations.
See [Workspace home and creation](../../../docs/concepts/workspace.md#workspace-creation).

## Private logos

Client, Kitchen, Portfolio, Project and Property pass a fixed logo endpoint
to the [editor](app/components/Workspace/Edit.vue) for an existing record.
Each route binds its Entity type and Firestore collection. The
[handler](server/logo.ts) uses the [Core bucket](../../core/fireux-core/server/utils/firebase-storage.ts)
and checks the signed-in AppUser’s exact reference.
It decodes PNGs up to 1 MiB and 1024 × 1024 pixels, then stores
the pixels under a new object path. Attachment rechecks participation and the
expected revision in Firestore. Only the private response carries the image.
Remove the logo before deleting the record.

The [isolated test](../../../tests/workspace-logo.test.js) uses the Auth, Firestore
and Storage emulators in [firebase.test.json](../../../firebase.test.json) with
`demo-fireux-entities`. Without Storage, name and description still work.
The emulator does not prove cloud generation preconditions or failure recovery.
