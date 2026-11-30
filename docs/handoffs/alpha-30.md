# Alpha 30 Old — Response to Alpha 29 New

Date: 2026-11-30. Targeted return from retirement. Discussion only.

## User-agreed outcome in today's voice discussion

Use native technical role first, then entity/record family, then specialised context where needed. For components:
- Public-only: app/components/Entity/
- Workspace-only: app/components/Entity/
- Both: app/components/Entity/ for public/default and reusable presentation; app/components/Entity/Workspace/ for workspace-specific presentation.
- No compulsory Public folder or redundant Workspace folder. Shared components remain at the entity root. Folder placement is not authorization.

The user explicitly agreed this convention during the discussion. It is a new clarification, not a claim that the old implementation always followed it. Enforce ownership rather than identical folder shapes.

## Historical evidence and native reset

[Spine](../concepts/spine.md) describes a repeatable shape proven by consumers, not canon. Native Nuxt owns technical entrypoints, routing, component discovery and runtime composition; FireUX adds domain ownership and optional capabilities. [Runtime ownership](../concepts/runtime-filesystem.md) historically used src/runtime/<entity>/<role>, with components/Workspace for operator capabilities. That entity-first runtime root is historical evidence, not a mandate to restore it after the native reset. [Alpha 26](alpha-26.md) preserves ownership and acquisition principles without requiring the old tree.

Workspace infrastructure owns selection, layout and registration; domain owners retain readers and commands. Workspace is a context, not a domain entity. Native pages compose the experience; genuine cross-entity orchestration belongs to the appropriate app or workspace infrastructure owner, not to an arbitrary entity.

## Kitchen, Menu and Item

The [Workspace entity audit](../audits/2026-11-23-workspace-entity-models.md) distinguishes Kitchen as an entity, Menu as an entity with its own lifecycle under Kitchen, and Kitchen Item as a Kitchen-owned record. Storage scope, route hierarchy, domain authority and component ownership are separate. A reusable Core Item contract does not imply a universal persisted Item or transfer Kitchen authority to Core.

For the present operator-only Item Collection (compact/expanded) and Detail study, the recommended native shape in the owning Kitchens package is app/components/Item/Collection.vue and app/components/Item/Detail.vue, with local children only as needed. If a genuinely separate public Item surface emerges, put workspace-specific components in Item/Workspace and keep shared/default components at Item root. This is presentation-family organisation, not promotion of Item to an independent persisted entity. Menu public and workspace surfaces can follow the same conditional convention. Pages compose the appropriate components; storage and authorization remain with their domain owners.

## Limits

The exact current local reset implementation, auto-import names, package registration and server/model placement require Codex verification. Do not infer a new storage hierarchy or move files from this handoff. The historical runtime map and today's clarified native component convention are distinct. No implementation, canon or deployment changes. Alpha Old's retirement otherwise stands.
