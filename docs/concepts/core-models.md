# Core models

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Stored records

Core owns App, Ecosystem, User and AppUser. Auth identifies the session.
User owns personal identity and AppUser owns membership for the configured
App. The [Core README](../../packages/core/fireux-core/README.md) documents
the supported read and write contracts. Keep domain records with their
owning extension.

## Entity model file shape

Use the current [native runtime placement](runtime-filesystem.md). The
[Entity map](entities.md) owns vocabulary and the
[Firestore map](firestore-entity.md) owns data and authority boundaries.
The [Core Firestore contract](../../packages/core/fireux-core/README.md#firestore-foundation)
describes runtime target and SDK selection.
