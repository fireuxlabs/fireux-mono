# Workspace

Workspace is an optional management capability composed alongside an
[entity](fireux.md). FireUX adds the native Workspace layout around Project
at `/projects/{id}`. Misebox uses the same layout around Kitchen at
`/kitchens/{id}`. Holzworm and Blank use their existing compositions.

The App owns the route hierarchy. A selected entity's parent route selects
the native Workspace layout and renders a nested `NuxtPage`. The route ID supplies the context.
The layout provides a heading, a return link to the collection, and a main
region. An App supplies section links when its nested routes exist.

The entity Detail owns acquisition through its existing server endpoint.
Project and Kitchen check the verified User's ownership on every exact read.
Workspace holds no selected record, performs no reads, and grants no access.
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
