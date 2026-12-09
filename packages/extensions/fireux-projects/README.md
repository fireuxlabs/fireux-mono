# fireux-projects

The [native Project layer](nuxt.config.ts) is consumed as `fireux-projects/layer`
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

[`useProject(id)`](entities/Project/composables/useProject.ts) acquires one
authorized Project and exposes `detail: { data, status, error }`.
[`useProjectWorkspace(id)`](entities/Project/composables/useProjectWorkspace.ts)
composes that Entity with the shared Auth, User and AppUser context.
[FireUX](../../../projects/fireux/fireux-app/README.md) owns routing and
navigation. Its native Project consumers still require alignment. The
existing [Ecosystem reader](entities/Project/composables/useProjectEcosystems.ts)
owns the related-Ecosystem read under the Project's server authority.

## Runtime retirement

[`entities/Project/`](entities/Project/) contains the native
Project Entity and Workspace composables. The former runtime, module and
ecosystem layer are retired and available in Git history.
