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
The [layout](app/layouts/workspace.vue) supplies the current identity and account
control to the [shell](app/components/Workspace/Shell.vue). The shell links the wordmark and sidebar footer
to the active Workspace home. The navbar links to that home’s Overview.
The navbar, footer and Overview share the layout’s reactive identity from
`useWorkspaceIdentity()` in the domain adapter or in the App when it owns multiple families.
The layout sets `workspace-layout` on the document body for App-owned styling.

All seven Apps use [Navigation](app/components/Workspace/Navigation.vue) without
overrides. Static pages under `/workspace/` opt in with
`definePageMeta({ navigation: { label, icon, order } })`. The shared component
orders canonical routes by `order` then path. Pages with the same optional
`navigation.group` label appear under one heading. Other links stay at the
top level. Grouping changes neither the route nor its authority.
The inherited Overview has order 0. Aliases and dynamic routes add no entries.
A destination stays active on its descendants.

The [Working Index](app/components/Workspace/WorkingIndex.vue) receives records
and renders the selected record beside the list or in a drawer. Item, Menu,
Customer, Enquiry, Task and TeamMember supply their cells, focused content and optional
`searchText(record)`. Search filters only the supplied records, in order,
after any domain filters. It makes no requests. Contained examples omit
search. Enquiry locks selection during a quick edit until Save or Cancel.

[useWorkspace()](app/composables/useWorkspace.ts) takes no arguments.
It uses the Core identity to read
[participation and references](server/api/workspace/index.get.ts) by App and UID.
[Overview](app/components/Workspace/Overview.vue) lists linked Workspaces and selects a matching reference.
Nuxt discovers `Workspace/Index.vue` as `Workspace` with the Entity prefix when present.
The three sections render in User, Entity, Landing order.
Each App owns its copy, artwork and destinations in `app/components/Workspace/IndexLanding.vue`.
The industry Apps share [landing styles](app/assets/styles/landing.scss) for the Nuxt UI hero and three steps.
Page metadata `workspace` selects an additional family under `/workspace/{type}`.
Unmarked pages retain `app.workspace` and `/workspace`. Navigation entries marked
`entry` switch families. Other destinations belong to their own family.
Nuxt keeps selection in memory per App, UID and Entity type. A full reload
or an unavailable selection opens the first currently authorised match.
An AppUser can have references to multiple types in the same App.
[Core](../../core/fireux-core/entities/AppUser/server/read.ts) validates
participation and typed references. Selection grants no access.
Selection and reads never create records. Explicit [Identity](app/pages/workspace/identity.vue)
entry uses the existing first-creation operation with “My” and the Entity label
when permitted and no matching reference exists. It stays on Identity.
FireUX also requests its first Project on explicit Project Workspace entry.
[Entry](app/components/Workspace/Entry.vue) handles sign-in, acquisition, first
creation and recovery. With no starter name, it offers the
[Create form](app/components/Workspace/Create.vue) when creation is enabled.
[Identity Detail](app/components/Workspace/Identity/Detail.vue) shows the Entity
adapter’s unlinked Cell with the managed logo and populated fields, or the
[Edit form](app/components/Workspace/Identity/Edit.vue). The layout supplies
the same selected record to both views.
Each model names its optional domain fields. The [private projection](shared/identity.ts)
and [update](server/identity.ts) allow those fields, common contact fields and
[regional preferences](shared/settings.ts) under `identity`.
Name and description remain on the root. Only changed leaves are patched.
Clearing an optional value removes that field. Public reads omit private details.
The seven default families use authenticated Firebase. Each [Entity handler](../../../docs/concepts/entities.md#private-entity-routes)
checks App authority and typed references in its transaction. Additional Project
creation, parent deletion and the separate Business editor remain isolated.
See [Workspace home and creation](../../../docs/concepts/workspace.md#workspace-creation).

## Live records and Tasks

Each [Workspace adapter](../fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts)
passes its selected ID to the [Entity](../fireux-kitchens/entities/Kitchen/composables/useKitchen.ts)
with `read(id, 'live')`. The Entity supplies the collection and Identity projection
to the [Core listener](../../core/fireux-core/app/composables/useFirestoreDocument.ts).
Ordinary `read()` and `read(id)` use the public HTTP projections.
[Task collection and detail](../fireux-tasks/entities/Task/composables/useTask.ts)
subscribe to the same named database after typed selection. Snapshot
listeners discard cached emissions and close when the scope changes. Rules
must permit reading entire documents. A field projection limits display only.
All seven families use the same listeners. Errors clear the displayed data.
Mutations still use Nitro. [Workspace settings](app/composables/useWorkspaceSettings.ts)
supply the selected record’s locale and time zone to Calendar and deadlines.

[Tasks](app/pages/workspace/tasks/index.vue) and [Calendar](app/pages/workspace/calendar.vue)
use the [Task layer](../fireux-tasks/README.md) installed by each App.
The App pairs `app.workspace` with its fixed `app.workspaceCollection` for both
the selected document and the child Tasks. Project can include Enquiry
follow-ups. Other default families read only their own tasks.

The seven Apps install [Team](../fireux-team/README.md) alongside Tasks.
Its roster uses the same selected parent and a separate `team-members`
collection. Changing a work role or status never changes account access.

## Settings

[Settings](app/pages/workspace/settings.vue) shows the shared
[Currency control](app/components/Workspace/Currency.vue). The
[transaction](server/currency.ts) checks typed participation and records the first
confirmed `identity.currency`. Existing root currencies remain authoritative when
the nested value is absent. Conflicting denominations block changes. Kitchen
also [checks existing prices and commercial records](../fireux-kitchens/entities/Kitchen/server/currency.ts).
The same control is used in Menu Import.

[Region & language](app/components/Workspace/Regional.vue) saves explicit
`identity.time_zone` and `identity.locale` choices through the private Workspace
read and PATCH. Without a choice, display uses the device time zone and UK
regional formatting. Language is fixed to English. Units are examples only.
Calendar, Task deadlines and Enquiry follow-ups keep their calendar
dates. The selected time zone determines the current day.

## Private logos

The seven default families and the isolated Business editor pass a fixed logo endpoint
to the [editor](app/components/Workspace/Identity/Edit.vue) for an existing record.
Each route binds its Entity type and Firestore collection. The
[handler](server/logo.ts) uses the [Core bucket](../../core/fireux-core/server/utils/firebase-storage.ts)
and checks the signed-in AppUser’s exact reference.
It decodes PNGs up to 1 MiB and 1024 × 1024 pixels, then stores
the pixels under a new object path. Attachment rechecks participation and the
expected revision in Firestore. Only the private response carries the image.
Where record deletion is supported, remove the logo first.

The [isolated test](../../../tests/workspace-logo.test.js) uses the Auth, Firestore
and Storage emulators in [firebase.test.json](../../../firebase.test.json) with
`demo-fireux-entities`. Without Storage, name and description still work.
The emulator does not prove cloud generation preconditions or failure recovery.
