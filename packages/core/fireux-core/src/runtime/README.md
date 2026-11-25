# Core runtime

This directory retains Core implementations outside the active discovery path
of the [native layer](../nuxt.config.ts). The separately exported
[Core module](../module.ts) still references some of this source.

- [App](app/README.md), [User](user/README.md), and [Ecosystem](ecosystem/README.md)
  own their records, reads, and trusted commands.
- [Components](components/README.md), [composables](composables/README.md),
  [layouts](layouts/README.md), [pages](pages/README.md), and the
  [server](server/README.md) describe the shared runtime where it extends Nuxt.
- [Configuration](../config/README.md) owns assembly-time integration.
  [Workspace](../../../../extensions/fireux-workspace/README.md) is optional and
  registers its own runtime. Core Dashboard remains part of Core.
