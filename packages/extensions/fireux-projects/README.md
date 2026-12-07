# fireux-projects

The [native Project layer](layer/) is consumed as `fireux-projects/layer`
by the [FireUX developer App](../../../projects/fireux/fireux-app/README.md).
The authenticated Firebase UID is the Project owner. Collection and exact Detail
check that owner on the server independently of AppUser membership. Creation
requires an existing User profile and an authorized write target. The generated
Firestore document ID is used in the detail route. The layer provides protected Project acquisition and creation.
`GET /api/project/{id}/ecosystems` checks Project ownership and reads related
Ecosystems by their optional `project_id` from the same configured database.
The list uses Core's permitted Ecosystem display fields for active and inactive
records.

## Project Workspace reference

The Project extension owns the native Entity and its Workspace capabilities.
The layer discovers Vue components and composables under
[`app/Project/`](layer/app/Project/).

- [`useProject({ id })`](layer/app/Project/composables/useProject.ts) acquires
  one exact Project through native Nuxt acquisition and Core's authenticated
  transport. `useProject()` acquires
  the current account's collection and exposes the existing create command.
  It cancels creation on account or view changes and reconciles the confirmed
  result into the shared collection.
- [`useProjectWorkspace()`](layer/app/Project/composables/useProjectWorkspace.ts)
  composes the Project greeting. The Ecosystems page uses
  [`useProjectEcosystems(id)`](layer/app/Project/composables/useProjectEcosystems.ts)
  to read linked active and inactive Ecosystems through the protected route.
- [FireUX](../../../projects/fireux/fireux-app/README.md) supplies the route ID,
  navigation, links, and account/Project layout key. It uses the Project
  layer's [remembered selection](layer/app/Project/composables/useProjectSelection.ts)
  to offer Resume when the stored ID is in the authorized collection for that
  account. The shared Workspace layer supplies the frame.

## Historical Project implementation

The historical module and `fireux-projects/legacy-layer` implemented Project identity, membership-bound
access, Team, Test, Calendar and Workspace views. The FireUX ecosystem
installed the module when Project Workspace was selected. The previous
platform App supplied its own HTTP adapters and coordinated App and Ecosystem
creation. Its runtime at checkpoint `001aac66d` is the reference for those
control routes and their associated tests.

See [the module](src/module.ts), [historical Project source](src/runtime/project)
and [package composition](../../../docs/concepts/runtime-package.md).
