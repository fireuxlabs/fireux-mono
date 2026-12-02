# Workspace

Workspace is an optional management capability composed alongside an
[entity](fireux.md). FireUX Project and Misebox Kitchen operator route parents compose
`LayoutsWorkspace` and render their children through `NuxtPage`. Misebox
uses the `workspace` layout at `/`. Its `/workspace` parent composes the
frame directly and passes the authorized selection to Overview, Menus, Items
and Services child routes. Holzworm and Blank use their existing
compositions.

## Layout component placement

Native Nuxt layout entry points live in `app/layouts/`. The root composition
component for a layout lives at `app/components/Layouts/<Layout>/index.vue`.
Nuxt discovers it as `Layouts<Layout>`. Supporting components belong in that
same named layout directory when they have a distinct responsibility. Route
parents and native layout entry points can compose the same component. Domain
components stay in their own families.

Core owns `LayoutsDefault`, Workspace owns `LayoutsWorkspace`, and Docs
owns `LayoutsDocs`. Each accepts page content through its default slot.
Default leaves content width to the page. Workspace provides a dashboard
panel and container. Docs provides a reading area and responsive navigation.
Each composition supplies a single main landmark for its content.

System layouts and Tenant layouts are conceptual families for future design
review. System layouts can provide common application structure. Tenant
layouts may serve a particular branded experience. Their ownership and
directory placement remain open.

## Native entity pattern

[Project](../../packages/extensions/fireux-projects/README.md) is the reference
for a native entity with creation and authorized reads. Its server directory
starts with four files:

- `<entity>.model.ts` describes the stored document. Its Firestore path
  establishes identity.
- `create.ts` validates input and creates the entity.
- `read.ts` acquires records and selects response fields.
- `require-read.ts` enforces the server read boundary.

Add files for demonstrated entity or relationship requirements. These four
responsibilities belong to the entity. Workspace composes entity capabilities
through its shared frame and the App's routes.

## Routing and access

The App owns routes and selected-entity context. FireUX uses the Project route
ID and a nested `NuxtPage`. Misebox selects a Kitchen from the account's
authorized collection and stores the selection for the signed-in browser tab.
The shared frame supports selected and unselected pages.
The frame provides a header, an App identity link, a responsive sidebar and
a contained main region. Apps supply the section links and can provide account
access and header actions.

The entity Detail owns acquisition through its existing server endpoint.
Exact Workspace reads use the entity's `require-read.ts` guard, named
`require<Entity>Read`. The guard sets `Cache-Control: private, no-store`,
requires a signed-in account, and validates the route ID through Core's
`requireDocumentId`. Server read boundaries enforce any designation supplied
by trusted App runtime configuration. Designation limits the target. Management
authority requires its own verification.
The native Kitchen and Project readers acquire documents owned by the verified
User. On the original Misebox target, the Kitchen read boundaries use the
temporary [historical account association path](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer).
Items, Menus and Services reuse the same Kitchen read boundary.
The shared Workspace layout holds no selected record, performs no reads, and grants no access.
FireUX provides an Overview at `/projects/{id}` and an Ecosystems section at
`/projects/{id}/ecosystems`. The section reads Ecosystems whose existing
`project_id` matches the owned Project in the configured runtime database.
Ecosystem is an independent Core entity and its Project relationship is optional.

## Historical composition

[Workspace](../../packages/extensions/fireux-workspace/README.md) historically provided
an optional management shell and shared team and onboarding utilities.

The historical Misebox App composed the shell in a parent route with a nested
route outlet. Domain packages owned models, readers, capabilities, access
policy and trusted commands.

Route grouping does not define data ownership or grant authority. Domain readers
and commands verify the current App, actor and exact target under their own
policies. See [Firestore ownership](firestore-entity.md).
