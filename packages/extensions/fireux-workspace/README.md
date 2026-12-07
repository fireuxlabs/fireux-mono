# fireux-workspace

Workspace applies the [Nuxt UI Dashboard pattern](https://dashboard-template.nuxt.dev/)
to the environment for managing an entity. The
optional native layer is `fireux-workspace/layer`. Add it beside Core and the
entity layer in the consuming App's Nuxt configuration.

The native [`workspace` layout](app/layouts/workspace.vue) composes the
Dashboard group, brand sidebar and [content panel](app/components/Layouts/Workspace/index.vue).
FireUX Platform and Misebox select it through page metadata and pass the entity,
sidebar navigation, actions and page content from their App composition.
Pages own their content width. Apps such as Bären Native can compose their own
layout with the shared panel.

## Approved Workspace direction

[Workspace instructions](AGENTS.md) describe the `useEntityWorkspace()`
boundary. [Project](../fireux-projects/README.md#project-workspace-reference)
is the linked-Entity reference. Its Workspace composable uses the Project read
and exposes linked Ecosystems. [Kitchen](../fireux-kitchens/README.md#native-kitchen-layer)
is the owned-Record reference. Its Workspace reuses the Items capability
provided by the Kitchen Entity. This package owns the shared frame.

## Historical runtime

The existing `./runtime/*` exports still point at the historical source.
This includes the old [shell](src/runtime/workspace/components/Layout.vue),
[team operations](src/runtime/workspace/server/team) and
[onboarding authority](src/runtime/workspace/server/entity/onboarding-authority.ts).
The native layer uses Nuxt discovery at the package root.
