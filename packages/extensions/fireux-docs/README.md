# FireUX Docs

This Nuxt layer serves the public developer reference at `/docs` in FireUX App.
The guides follow the shape of a Nuxt App: configuration, pages, layouts,
components, composables, and server routes. FireUX Core owns its shared runtime.

If you work on FireUX itself, start with the repository's
[contributor instructions](../../../AGENTS.md).

The hand-maintained Core public component catalogue has been removed. Public
component documentation will be reconsidered separately; existing hand-authored
examples and guides remain.

The full source inventory is `/dev/core-components` during local development.
It and its component detail routes are excluded from production.

## Native Library

FireUX and Misebox opt into [the Library layer](library/nuxt.config.ts). It
shares the layout and development-only route policy. Each App owns its pages
and examples. The existing developer guides retain their own layer.

The Library layer extends the package’s native layer, which owns
[`LayoutsDocs`](app/components/Layouts/Docs/index.vue). The native
[`docs` layout](library/app/layouts/docs.vue) supplies navigation and delegates
rendering to that component. Library names the component studies. The system
layout study at `/docs/components/layouts` renders actual Core, Workspace and
Docs components in separate previews. Each can also open at full width. The
study uses the existing Library route policy and is available in FireUX and
Misebox, which both include Core and Workspace.

The native layer provides [DocsSection](app/components/Docs/Section.vue) for
headings and content, [DocsExample](app/components/Docs/Example.vue) for live
examples with optional source, and [DocsCode](app/components/Docs/Code.vue) for
source snippets. The [FireUX Item study](../../../projects/fireux/fireux-app/app/pages/docs/components/item.vue)
uses them with native Nuxt UI page structure and API tables.

The package's historical `./layer` export uses a separate
[`docs` layout](src/runtime/layouts/docs.vue). Its guides describe the
builder-era setup. The native Apps extend the Library layer directly.
