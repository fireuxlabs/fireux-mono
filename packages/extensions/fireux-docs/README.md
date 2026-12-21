<!-- packages/extensions/fireux-docs/README.md -->
# FireUX Docs

This Nuxt layer serves the public developer reference at `/docs` in FireUX App.
The guides follow the shape of a Nuxt App: configuration, pages, layouts,
components, composables, and server routes. FireUX Core owns its shared runtime.

If you work on FireUX itself, start with the repository's
[contributor instructions](../../../AGENTS.md).

The hand-maintained Core public component catalogue has been removed. Public
component documentation will be reconsidered separately; existing hand-authored
examples and guides remain.

## Native Library

The five [Workspace Apps](../../../docs/concepts/entities.md#workspace-entity-family)
extend [`fireux-docs/library`](library/nuxt.config.ts) for development only.
Each App owns its component pages and examples. Apps without a component
index link directly to the shared layout previews from `/docs`.
The existing developer guides retain their own layer.

The native [`docs` layout](app/layouts/docs.vue) composes the shared header,
reading navigation and page content. Docs includes component links only for
the study routes registered by the consuming App. The system layout study at
`/docs/components/layouts` previews the shared Default, Workspace and Docs layouts.
Previewing Workspace never creates an AppUser, Entity or reference.

The native layer provides [DocsSection](app/components/Docs/Section.vue) for
headings and content, [DocsExample](app/components/Docs/Example.vue) for live
examples with optional source, and [DocsCode](app/components/Docs/Code.vue) for
source snippets. The [FireUX Item study](../../../projects/fireux/fireux-app/app/pages/docs/components/item.vue)
uses them with native Nuxt UI page structure and API tables.

The package's historical `./layer` export uses a separate
[`docs` layout](src/runtime/layouts/docs.vue). Its guides describe the
builder-era setup. The native Apps extend the Library layer directly.
