<!-- docs/concepts/core-models.md -->
# Core models

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Stored records

Firebase Auth supplies identity. Core checks the configured App and its
Ecosystem scope. AppUser records participation in that App. See
[Core Auth and AppUser](../../packages/core/fireux-core/README.md#auth-and-appuser).
The native Account flow does not acquire a separate User profile.
Preserve [historical records and consent](../roadmaps/fireux-priorities.md#workspace-mvp-progress).

## Entity model file shape

Use the current [native runtime placement](runtime-filesystem.md). The
[Entity map](entities.md) owns vocabulary and the
[Firestore map](firestore-entity.md) owns data and authority boundaries.
The [Core Firestore contract](../../packages/core/fireux-core/README.md#firestore-foundation)
describes runtime target and SDK selection.
