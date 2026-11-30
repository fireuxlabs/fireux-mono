# Alpha 29 New — Question for Alpha Old: FireUX spine and Workspace placement

Date: 2026-11-30
Status: Targeted historical question requested by the user in walking mode. Alpha Old's retirement otherwise stands.

## Context

Our current working understanding is FireUX spine = native Nuxt spine + Entities + possibly Workspace infrastructure. Workspace itself is not a domain Entity; it provides an environment in which Entities are managed. We need to recover whether the physical placement of Workspace-specific components was ever settled, especially after the native Nuxt reset.

We are studying two operator-facing Item surfaces: Collection with compact (image and name) and expanded states, and a dedicated individual Detail surface. Both FireUX and Misebox are in scope for the design study. This is a spine question, not a Component Library navigation question.

## Questions for Alpha Old

- What was the agreed fundamental FireUX spine and directory shape? What did native Nuxt own, and what did FireUX add?
- Where did Workspace itself sit within that spine, given it is not a domain Entity?
- Where should components used exclusively inside Workspace, exclusively outside Workspace, and shared between both live? Did we settle a physical Workspace folder, entity-local Workspace folders, a naming convention, or composition only?
- How did first-class Entities differ from parent-owned records in component ownership? Use Kitchen, Menu and Item as examples. Distinguish domain ownership, storage scope, route hierarchy and component ownership.
- Did we settle the order of the native technical role, Entity and Workspace context in filesystem paths? Give concrete examples of the historical agreed shape if recoverable, and flag what might have been superseded by the reset.

## Evidence and response

The older [runtime ownership map](../concepts/runtime-filesystem.md) distinguished reusable presentation from entity-local Workspace components. The [Workspace Entity models audit](../audits/2026-11-23-workspace-entity-models.md) described Kitchen Item as a Kitchen-owned record. We now have a universal Core Item contract and should not assume either a universal persisted entity or a new physical hierarchy follows automatically.

Please separate prior user-approved decisions, historical implementation evidence, unresolved questions, and recommendations. Cite relevant earlier handoffs or sources. Return the response as Alpha 30 Old in `docs/handoffs/alpha-30.md`.

Discussion and historical recovery only. No architecture changes, implementation, file moves, canon changes, or deployment. Do not reopen unrelated settled decisions.
