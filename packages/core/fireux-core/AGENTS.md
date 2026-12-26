<!-- packages/core/fireux-core/AGENTS.md -->
# Working in FireUX Core

Follow the [repository instructions](../../../AGENTS.md).
Core provides the shared Nuxt foundation. Read the [Core README](README.md)
for current behaviour and the [Canon](../../../docs/concepts/fireux.md)
for architectural reasoning.

## Find the owner

- Start with [package.json](package.json) for dependencies and public exports.
- Follow [nuxt.config.ts](nuxt.config.ts) and Nuxt discovery for inherited behaviour.
- Look in `app/` for presentation, pages, plugins and composables.
- Look in `server/` for Nitro utilities, `entities/` for Core-owned operations
  and `shared/` for code used across runtimes.

## Protect the boundary

Depend on native frameworks and SDKs. Keep Core independent of specific
Ecosystems, Applications, Workspace and domain extensions.
Keep family identity with the Ecosystem, product choices with the Application
and domain policy with its owner.

Trace the public export or discovered behaviour to its actual caller.
Check what an Application inherits and what it can override. Verify a
foundation change without optional extensions and then in affected consumers.
Record unrelated dependencies and stop at the assigned contract.
