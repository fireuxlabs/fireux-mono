# Product language

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## FireUX glossary

| Term | Meaning |
| --- | --- |
| FireUX | Shared platform for composing Apps and their domain capabilities. |
| Ecosystem | Organization of related Apps, identities, and shared composition. |
| App | An experience and authority boundary with its own routes and product responsibilities. |
| Workspace | An optional operator environment usable before and after Entity selection. |
| Capability | A coherent domain responsibility the Workspace can expose. |
| Tool | A bounded operation or experience with a useful outcome. |
| Product | An offer a customer can adopt or buy. It can expose existing capabilities or Tools. |

The [Entity map](entities.md#working-vocabulary) owns technical
classification. The [Workspace capability map](family-workspace-capability-tool.md)
owns management vocabulary. The owning App determines its public language.

## Product descriptions

These descriptions can overlap. They do not determine App roles, permissions
or package structure. Core is common to all Apps. Adopt Workspace where useful.

- **Workspace-driven SaaS** centres on managing an [Entity](entities.md#workspace-entity-family).
- **Standalone tools and capability providers** offer a focused operation directly or to another App, as Go QR and Sproochli do.
- **Discovery and sharing products** help people find or share content, as in Sharer.
- **Branded digital experiences** present a distinct customer experience, as in Apps That Slap.
- **Tenant applications** adapt an existing product to a particular operator or brand, as Book with Nats does for BuenoHost.

## Misebox example

Misebox applies shared FireUX concepts to hospitality. The
[Menu map](family-menu.md) owns the relationship between KitchenItem,
MenuItem, Menu, Service, and Order. The
[Kitchens glossary](../../packages/extensions/fireux-kitchens/docs/menu-service-glossary.md)
defines channel, fulfilment, interaction, and serving terms. Menu Hosting
and assisted Menu Express remain distinct [commercial offers](../roadmaps/fireux-priorities.md#decisions-to-confirm-before-scheduling).

## Tense and release state

Use present tense for available behavior with evidence of its scope.
Describe a proposed offer as proposed. A demo or private preview does
not establish customer adoption, entitlement, deployment, or a paid tier.
Keep commercial promises with the owning App and route readers to the
implemented source or release evidence.
