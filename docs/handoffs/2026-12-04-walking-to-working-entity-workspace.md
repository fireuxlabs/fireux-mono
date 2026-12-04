# Walking to working — Entity and Workspace rebuild

Date: 2026-12-04
Status: PARKED — agreed architectural direction and proposed work sequence; implementation requires developer authorization.

## Start here

This closes the walking-mode discussion and hands it to the developer and Codex for working mode. Read the earlier [development context and Firestore handover](2026-12-04-development-context-and-firestore-architecture.md) and the updated [root AGENTS.md](../../AGENTS.md), [Workspace AGENTS.md](../../packages/extensions/fireux-workspace/AGENTS.md) and [Kitchens AGENTS.md](../../packages/extensions/fireux-kitchens/AGENTS.md). The latter three were committed together at 1af9d0d6b485e40cb3e4b20b604abebc685f9736. They capture the latest approved composable direction. The wider root operating-agreement review and canon alignment are still outstanding; this handover supplements, not cancels, the previous handover.

The developer and ChatGPT collaborate on architecture; the developer approves decisions; Codex implements and verifies them. Codex can challenge decisions with concrete evidence, not silently substitute historical conventions or add permanent policies.

## Agreed architecture

- FireUX is a native Nuxt, Nuxt UI, Vue and Firebase rebuild. Core outward: shared foundation, extension entities, ecosystem capabilities and app composition. No feature-parity obligation for inactive historical implementations.
- Each entity has components, a defined model and one primary `useEntity()` composable owning its CRUD contract. Include collection reads as appropriate; expose only authorized operations. Models and trusted operations follow the native app/shared/server boundaries.
- A Workspace entity can additionally have `useEntityWorkspace()`. It consumes CRUD, not the other way around. Selection supplies identity; no mandatory separate selection composable or entity cache. Use native reactivity.
- Composable ownership is entity-first but may span packages. Neither co-location nor separation is mandatory. Package responsibility decides. Project's intended Core role is a reference decision, not proof that its current native implementation is already in Core.
- Scope Workspace functions by capability, e.g. `useKitchenWorkspace().capabilities.items`. Capabilities may manage collections or expose tools, configuration and workflows; not every capability is a collection. A Kitchen-first Items capability delegates record operations to the Item-first `useKitchenItem()`, which remains usable independently of Workspace with an explicit appropriate Kitchen/access scope.
- Avoid speculative helper composables and catch-all utilities. No additional entity composable exception was established. Discuss an actual exception when a current requirement demonstrates it.
- Root-level testing is the intended destination for new testing infrastructure. Defer SEO until the marketing phase; do not bring back the historical SEO layer by default.

## Workspace first; public later

Build the operator experience first. A Workspace often configures results that may become public (menus, prices, hours, descriptions), but private staff and operational data are not public by default. Decide public exposure explicitly when a real consumer needs it, enforcing data-level access and trusted server boundaries. Do not prescribe a universal publishing mechanism yet.

Nutrition is an example only: an Item nutrition tool can start in the Kitchen Items capability. Later decide how reviewed nutritional information is made public without exposing private calculations and internal context. Neither nutrition nor a public architecture implementation is in the current scope.

## Read-only entity sweep findings

The walking-mode sweep used GitHub main at 314cd811f987259daa9a0a2cf1b52a17af619159. These are audit observations and proposed targets, not completed migrations.

| Entity | Observation | Proposed direction |
| --- | --- | --- |
| App | Native Core `useAppDetail` reads the running App; pricing and research-scope composables have separate extension feature responsibilities. | Establish `useApp`; feature-specific pricing and research remain outside Core CRUD. |
| Ecosystem | No native composable identified; Detail reads directly. | Establish `useEcosystem`. |
| User / AppUser | Native create/read logic reported in components. | Establish `useUser` and `useAppUser`; keep Auth independent. Confirm AppUser placement and access boundaries. |
| Project | Two native and eleven historical composables reported; selection stores identity. | Simple reference: `useProject` and `useProjectWorkspace`; verify Core versus extension ownership before moving code. |
| Kitchen | 44 files in Kitchen's two direct composables trees (2 native, 42 historical); child Item record directories excluded. Native `useKitchen.ts` includes detail, Menu and Service reads; native selection is separate. No `useKitchenWorkspace.ts` file in that tree despite historical references. | Rich stress test: `useKitchen`, `useKitchenWorkspace`, and the active KitchenItem record contract. Only bring forward what current work needs. |

Kitchen historical files include separate create/read/update/collection, interface projections, access, membership, SEO, test records, child collections and multiple feature subfolders. Not all implementations or active consumers have been verified. Do not spend the rebuild mechanically relocating all 42 files. Historical code is evidence; use Git history to recover useful knowledge. Verify current dependencies and authorized scope before retirement. Security and persisted data remain protected; no destructive live-data changes.

Project should establish the minimum pattern before Kitchen expands it. KitchenItem is the active child record to use for the present Kitchen study. Do not treat the other historical capabilities as a backlog of mandatory features.

## Proposed working sequence (review before implementation)

1. Synchronize the local primary worktree with GitHub main, preserving concurrent changes. Read both handovers and the three AGENTS files.
2. Perform Codex's context self-audit: accessible global/local instructions, settings, retained project context and conflicting policies. Report stale assumptions and proposed changes, without exposing secrets. Developer separately reviews ChatGPT personalization and Memory.
3. Review the root operating agreement and align conflicting canon/README guidance after approval. Keep permanent instructions concise and owner-scoped.
4. Authorize the independent Core Firestore foundation job from the earlier handover. Establish and verify the database contract and native reactivity on disposable emulator records before making consumers fit it.
5. Authorize the entity spine audit and migration scope. Start with the foundational entities, then Project as the simple Workspace reference, then Kitchen and KitchenItem as the richer case. Inspect actual source and consumers, consolidate or retire obsolete internal code as authorized, and verify the active workflows. No speculative capabilities, SEO or nutrition work.
6. Report real checks, gaps and blockers. Use the approved Git workflow and obtain separate authorization for live data changes or deployment.

This is a proposed order, not permission to start all jobs. The developer can select the first working-mode job after review.

## Outstanding developer checklist

- [ ] Synchronize both handovers and the updated AGENTS files into the local worktree.
- [ ] Update ChatGPT personalization to the current web-first FireUX context and two working modes.
- [ ] Review ChatGPT Memory summary for stale context.
- [ ] Instruct Codex to self-audit its context; review findings and approve any user-controlled changes.
- [ ] Review the updated AGENTS files, approve the broader operating-agreement rewrite and authorize conflicting documentation alignment.
- [ ] Authorize the Core Firestore architecture job.
- [ ] Authorize the Entity Spine Audit and migration scope.

Walking mode is discussion, without repetitive sign-offs or manual checklists. Working mode provides actionable output and carries the outstanding manual checklist forward. Distinguish developer-only actions from delegated Codex jobs. Do not mark items complete without evidence.

No code, data migration, deployment or additional permanent agent policy is authorized by this handover alone.
