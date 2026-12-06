# App composition

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Structural shells

Compose App routes with native named layouts and shared Core or domain
components. A layout owns the surrounding experience. A page supplies the
main content and acquires the correctly scoped data through its owner.
See [Workspace page and layout structure](workspace.md#app-experiences-and-page-structure)
and the [native runtime map](runtime-filesystem.md).

## Controllers and context

Keep selection and routing in the App. The owner composable acquires the
record and provides its supported operations. Presentational components
consume that data. Introduce a provider only for a working responsibility
with actual consumers.
