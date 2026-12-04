# fireux-projects

The [native Project layer](layer/) is consumed as `fireux-projects/layer`
by the [FireUX developer App](../../../projects/fireux/fireux-app/README.md).
The authenticated Firebase UID is the Project owner. Collection and exact Detail
check that owner on the server independently of AppUser membership. Creation
requires an existing User profile and the approved local emulator. The generated
Firestore document ID is used in the detail route. The layer provides protected Project acquisition and creation.
`GET /api/project/{id}/ecosystems` checks Project ownership and reads related
Ecosystems by their optional `project_id` from the same configured database.
The list uses Core's permitted Ecosystem display fields for active and inactive
records.

The Project layer owns [`useProjectSelection`](layer/app/Project/composables/useProjectSelection.ts).
The native layer discovers Vue components and composables under
[`app/Project/`](layer/app/Project/). The linked Ecosystem list reads Ecosystem
records by `project_id` and uses Core's Ecosystem projection.
FireUX remembers a Project chosen from the authorized collection for the
current account and tab. The collection offers a resume link when that
Project is still eligible. Direct Project URLs populate the same selection
for the signed-in account. `useProject()` reads that identity and acquires
the exact record through Core's protected reader.

## Approved Workspace direction

Project is the first Workspace reference after the Firestore foundation and
foundational entities. The existing extension owns the current implementation.
Its future package ownership and the `useProjectWorkspace()` implementation
remain part of that later work. See the
[working sequence](../../../docs/roadmaps/fireux-priorities.md#working-sequence).

## Historical Project implementation

The historical module and `fireux-projects/legacy-layer` implemented Project identity, membership-bound
access, Team, Test, Calendar and Workspace views. The FireUX ecosystem
installed the module when Project Workspace was selected. The previous
platform App supplied its own HTTP adapters and coordinated App and Ecosystem
creation. Its runtime at checkpoint `001aac66d` is the reference for those
control routes and their associated tests.

See [the module](src/module.ts), [historical Project source](src/runtime/project)
and [package composition](../../../docs/concepts/runtime-package.md).
