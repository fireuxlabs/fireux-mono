<!-- packages/README.md -->
# Packages

- [Core](core/fireux-core/README.md) owns the product-neutral FireUX framework
  and shared Nuxt and Firebase mechanics.
- [Extensions](extensions/) own reusable domains and capabilities, including
  optional Workspace.
- [Ecosystems](ecosystem/) own shared Firebase bindings and product-specific
  assets or capabilities where needed.

Dependencies point down. Core is independent of Extensions and Ecosystems.
Extensions may use Core and lower Extensions. Ecosystems may use both.
The five [Workspace Apps](../docs/concepts/entities.md#workspace-entity-family)
compose native Nuxt layers. The [App builder](extensions/fireux-app/README.md)
remains for historical consumers.
