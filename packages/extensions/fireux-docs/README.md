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
