# Workspace

Workspace is the optional environment for managing an [entity](fireux.md).
FireUX Project and Misebox Kitchen operator route parents compose
`LayoutsWorkspace` and render their children through `NuxtPage`. Misebox
uses the `workspace` layout at `/`. Its `/workspace` parent composes the
frame directly and passes the authorized selection to Overview, Menus, Items
and Services child routes. Holzworm and Blank use their existing
compositions.

## Dashboard pattern

The [Nuxt UI Dashboard template](https://dashboard-template.nuxt.dev/) is the
structural reference for Workspace. Its dashboard group frames the environment.
The sidebar holds entity navigation, the team-switcher pattern informs entity
switching, and the panel holds the operational page. The navbar shows context
and actions. A toolbar can hold page-specific controls. Dashboard search is
a reference for Workspace search when a product needs it.

Workspace connects that structure to entity identity, selection, authorized
reads, and operations. Account manages personal identity and Administration
manages an App or Ecosystem. Operations and Analytics can also use dashboard
structure. Each environment answers a different user need. Core + Entities
remains the FireUX spine.

Keep `LayoutsWorkspace` while it serves its existing consumers. Consider a shared
Dashboard composition when a second environment demonstrates a common
structural responsibility.

## Layout component placement

Native Nuxt layout entry points live in `app/layouts/`. The root composition
component for a layout lives at `app/components/Layouts/<Layout>/index.vue`.
Nuxt discovers it as `Layouts<Layout>`. Supporting components belong in that
same named layout directory when they have a distinct responsibility. Route
parents and native layout entry points can compose the same component. Domain
components stay in their own families. Prefer named selection through
`definePageMeta` when the layout can obtain its inputs. Adopt a package layout
directly when its behavior suffices. An App-owned adapter supplies distinct
App context or behavior and reuses the shared frame.

Core owns `LayoutsDefault`, Workspace owns `LayoutsWorkspace`, and Docs
owns `LayoutsDocs`. Each accepts page content through its default slot.
Default leaves content width to the page. Workspace provides a dashboard
panel and container. Docs provides a reading area and responsive navigation.
Each composition supplies a single main landmark for its content.

Core's Default remains opt-in. The root supplies `NuxtPage` to the selected
layout's default slot. Genuine route parents use another `NuxtPage` for their
children. The component rendering a frame can supply supported named slots,
such as Workspace's `actions`. Route metadata selects the layout and can pass
props. Layouts own shell chrome, while pages own their controls by default.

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
a contained main region. Apps supply section navigation and can provide account
access and header actions. Apps can supply the home link's contents through
the `brand` slot. Core's `AppWordmark` uses the running App projection and
active colour mode. The `entity` slot places the selected entity above Account
in the sidebar footer. Consumers own the entity identity and switch behavior.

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
