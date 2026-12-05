# Development context reset and Firestore architecture

Date: 2026-12-04
Status: PARKED — discussion handover; not authorization to implement or deploy.

## 1. Development context and authority

FireUX is web-first, based on Nuxt, Nuxt UI, Vue and Firebase. Misebox is an ecosystem built with FireUX. The project is pre-release; existing deployments are development previews for testing and demonstrations, not supported releases. Backward compatibility for historical internal interfaces is not a default requirement.

The developer and ChatGPT collaborate on architecture; the developer approves decisions; Codex implements and verifies them and may challenge them with concrete technical evidence. Develop Core outward: Core establishes contracts, extensions consume and extend them, ecosystems organize capabilities, applications compose them. Historical code is evidence, not authority. Incompatible consumers are migration work, not grounds to compromise approved architecture. Preserve Git history, not obsolete active implementations. Complete the agreed scope, including retirement of superseded code during migration; report genuine blockers and failed checks accurately. Protect persisted data, credentials, authorization and concurrent edits. No live-data changes or deployment without separate authorization.

## 2. Context audit and AGENTS.md

First audit Codex's accessible user-authored global instructions, configuration, repository and nested AGENTS files, local project guidance, handovers and retained context. Identify obsolete assumptions, contradictions, duplication and unapproved permanent policies, with source paths and proposed corrections. Do not expose secrets or alter platform safety controls. Report inaccessible sources. Review ChatGPT personalization separately: its profile still describes a SwiftUI-first, beginner-stage, Jobs-first plan, which no longer reflects FireUX development.

The root AGENTS.md currently contains approximately 950 words. Git history shows additional historical-retention language in the December 3 checkpoint (8417bd5b), and entity-level retention guidance on December 4 (2f256cc5). This does not establish when the underlying behavior began. The runtime filesystem document also permits old structures where consumers rely on them.

Proposed replacement principles (review before editing):
- AGENTS.md is the shared development team's entry point and concise operating agreement, not another technical manual.
- State pre-release status, developer authority, Core-out development and native-first simplicity.
- Prefer direct composition and the smallest current implementation. No speculative wrappers, adapters, fallback systems or compatibility machinery.
- Approved internal replacements include updating affected consumers and retiring superseded implementations within scope. Respect agreed phases; do not block foundation work on downstream migration.
- Keep technical conventions in their owning canon; align contradictory supporting documents. No agent-authored permanent policy changes without developer approval.
- Preserve native Nuxt entry points, current Git workflow (primary worktree/main, authorized pnpm gitsave checkpoints, verify local/remote), explicit Tailwind adjustment approval, data/security boundaries and evidence-based verification.
- Inspect affected source, run relevant tests/type/build checks and report actual results. Do not silently narrow an approved task or label partial migration complete.

## 3. Firestore Architecture — next independent implementation job

FireUX should remove layers rather than recreate native framework capabilities. Establish Firebase initialization independently of authentication. Review fireux-core/nuxt.config.ts, server/utils/firebase-admin.ts and app/composables/useAuth.ts. Use native Nuxt runtime configuration and explicitly configured environment/database targets.

Proposed thin Core persistence interfaces: useDatabaseClient() and useDatabaseServer(), backed by separate Firestore SDK implementations. Shared basic CRUD semantics: create, read, update, delete. Keep native reactivity through Firebase/VueFire; do not recreate synchronization, subscriptions or caching. No generic privileged API, automatic fallback to Admin or speculative alternative database adapters.

Each persisted entity follows an entity-specific useEntity pattern (e.g. useKitchen), owning its model, path, validation and domain behavior. Select client/server per operation and use case, not per entity. Browser-initiated trusted operations go through authorized Nitro endpoints; server-only Admin code never enters client bundles. SSR and access authority are separate decisions. Exact signatures and filenames remain to be finalized.

First establish configuration, initialization, Firestore implementation and database contract. Independently prove CRUD and reactive synchronization on disposable emulator records, with authorization/account isolation checks. Do not depend on KitchenItem or reshape Core around old consumers. Then document the contract, migrate consumers and retire replaced code in a subsequent phase. Existing data and production permissions remain untouched.

KitchenItem trial already demonstrated reactive detail/collection reads with VueFire and trusted Nitro writes, including cross-tab updates and account switching, in a local owner-only emulator. Production authorization parity, raw-document visibility and data migration remain unresolved; the experiment is not shipping proof.

The developer subsequently authorized Phase 2. The [Core foundation](../../packages/core/fireux-core/README.md#firestore-foundation) now exposes native SDK instances, with an emulator-scoped Admin entry point. The independent [browser and Nitro fixture](../../tools/ide/fixtures/core-firestore/README.md) exercised CRUD, VueFire updates, and account isolation on the named `foundation` emulator database. Entity migration and deployment require separate authorization.

## 4. Entity Spine Audit — subsequent job

One native Nuxt spine per package/layer, not a miniature Nuxt application inside every entity. Entity-specific components/composables/utilities belong under app/Entity; trusted server functionality under package-level server/; shared models under shared/. Keep native Nuxt/Nitro entry points in their conventional locations. Owned records belong to their entity family.

The GitHub tree at 2f256cc5 showed historical src/runtime structures in 33 of 34 packages and coexistence with native layouts, including historical entity server directories. This was a directory audit, not proof of active consumption. Inventory all entity families, locate active and historical implementations, trace actual imports/registrations, then migrate or retire within the approved scope. No need to preserve internal interfaces just because consumers reference them.

## 5. Working agreement and outstanding checklist

Walking mode: collaborative architecture and product discussion, concise spoken answers.
Working mode: actionable instructions and handovers, ending with a checklist of outstanding manual actions for the developer; carry incomplete items forward. Distinguish delegated work from personal actions.

### Developer actions
- [ ] Update ChatGPT personalization to current FireUX context, including the two working modes and manual-action checklist preference.
- [ ] Review ChatGPT Memory summary for stale context.
- [ ] Ask Codex to audit its own accessible instructions/settings/context; review findings and authorize necessary user-controlled changes.
- [ ] Review and approve the concise replacement AGENTS.md and corresponding documentation alignment.
- [ ] Authorize the independent Firestore Architecture job.
- [ ] Authorize the subsequent Entity Spine Audit and migration scope.

### Delegated jobs, in order
- [ ] Context audit and proposed corrections.
- [ ] Approved AGENTS.md and conflicting documentation cleanup.
- [ ] Core database foundation and independent emulator verification.
- [ ] Entity spine inventory, alignment and retirement of superseded implementations within approved scope.

This handover parks the discussion. No code, live data, deployment, or permanent agent policies are authorized by this file alone.
