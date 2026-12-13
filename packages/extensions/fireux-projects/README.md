# fireux-projects

The [native Project layer](nuxt.config.ts) is consumed as `fireux-projects/layer`
by the [FireUX developer App](../../../projects/fireux/fireux-app/README.md).
The authenticated Firebase UID is the Project owner. Collection and exact Detail
check that owner on the server independently of AppUser membership. Creation
requires an existing User profile and an authorized write target. The generated
Firestore document ID is used in the detail route. The layer provides protected Project acquisition and creation.

## Project Workspace reference

[`useProject(id)`](entities/Project/composables/useProject.ts) acquires one
authorized Project and exposes `detail: { data, status, error }`.
[`provideProjectWorkspace(workspace)`](entities/Project/composables/useProjectWorkspace.ts)
selects the first Project reference from AppUser, acquires it once for the
layout and supplies Project navigation. Detail uses `useProjectWorkspace()`.
[FireUX](../../../projects/fireux/fireux-app/README.md) owns routing and
sidebar composition. The standalone Project views still require alignment. The linked
Ecosystems view is disconnected following retirement of the Core Entity.

## Runtime retirement

[`entities/Project/`](entities/Project/) contains the native
Project Entity and Workspace composables. The former runtime, module and
ecosystem layer are retired and available in Git history.
