# FireUX priorities

Updated: 2026-12-04
Role: current work and decisions

## Working sequence

1. **Context.** Align developer and agent instructions, repository guidance
   and canon. The developer reports the human-side context updates complete.
   The repository documentation is ready for approval.
2. **Foundation.** Establish the independent Core Firestore client and server
   database contracts, CRUD and native reactivity on disposable emulator data.
   The proposed interface names and the existing KitchenItem proof are recorded
   in the [Firestore handoff](../handoffs/2026-12-04-development-context-and-firestore-architecture.md).
3. **Entity spine.** Audit active consumers, cull obsolete implementations in
   scope, and develop App, Ecosystem, User and AppUser.
4. **Workspace.** Develop Project and ProjectWorkspace as the simple reference,
   then Kitchen, KitchenWorkspace and KitchenItem as the richer reference.
5. **Misebox.** Resume capability-by-capability walking-mode development.
   SEO stays deferred until marketing.

Phase 2 is paused until the developer explicitly authorizes implementation.
The [Workspace handoff](../handoffs/2026-12-04-walking-to-working-entity-workspace.md)
preserves the discussion and audit evidence that led to this sequence.

## Earlier Kitchen checkpoints

The [Kitchen Core checkpoint](../reviews/2026-11-20-kitchen-core-independence.md),
independent Items and the [private draft Menu](../handoffs/2026-11-20-kitchen-real-world-build-order.md#phase-b--decide-what-is-sold)
passed locally in Misebox. An operator can assemble and review an unpublished
Menu from existing Items, including Items with no prices yet.
The [Kitchen build order](../handoffs/2026-11-20-kitchen-real-world-build-order.md)
holds the later gates for publication, Services and Orders. The
[Menu and Orders boundary](../concepts/menu-ordering.md) describes today's
public browsing and staff Orders.

## Release and verification gates

- **Misebox production Rules.** Local Core and Workspace validation is
  recorded in the [Stage 6 review](../reviews/2026-11-20-fireux-core-reset-stage-0.md#stage-6-clean-cutover-evidence).
  Review compatibility for the Apps sharing the named database, confirm the
  target and rollback preimage, and obtain separate release approval. Use the
  [Rules release boundary](../ai/firestore-mutations-context.md#explicit-open-development-rules).
- **Deployed Core User privacy.** The [identity checkpoint](../reviews/2026-11-20-fireux-core-reset-stage-0.md#stages-23-identity-and-provisioning-checkpoints)
  records the last policy evidence for the named FireUX database. The current
  deployed boundary and named-database portal SSR still need verification.
- **Known diagnostics.** The Core reset review and earlier Items handoff
  record diagnostics from their checkpoints. Reproduce a failure against the
  current source before scheduling it.
- **Walking Session.** The single-handoff smoke test has
  [completion evidence](../reviews/walking-bridge-smoke-test.md). The bounded
  session still needs its [separately approved live test](../handoffs/2026-11-21-walking-session-smoke-test.md).

## Decisions to confirm before scheduling

- **Recipe ownership.** The [User ownership and Kitchen adoption contract](../concepts/entities.md#recipe-ownership-and-kitchen-use)
  is agreed. Current readers and commands remain Kitchen-scoped. Confirm
  scheduling before starting owner mapping, version/adoption contracts or
  stored-data work.
- **Ignition.** The [assisted App path](../../projects/fireux/fireux-app/ignition/README.md)
  exists. Independent business infrastructure and a dependency-ordered build
  planner remain separate scope. The
  [dependency-order proposal](../handoffs/2026-11-20-entity-core-dependency-ordered-ignite.md)
  is the starting point if promoted.
- **Standalone Ecosystem provisioning.** The trusted command has local
  evidence. Choose and prove an authorized operator entrance if independent
  provisioning is promoted.
- **Item availability and Workspace-first guidance.** Item-wide emergency
  suppression and optional guided import still need explicit product decisions.
  Keep those proposals separate from the draft Menu slice.
- **Commercial work.** Menu Express has [bounded rehearsal evidence](../reviews/menu-express-manual-delivery-2026-10-29.md).
  Confirm its pricing, turnaround and support terms before a paid pilot.
  Stripe and billing are parked. Tier identity, subscription expiry and
  cancellation still need agreement and proof before paid SaaS activation.
  Any retirement of the legacy Firebase Stripe extension and webhook needs
  fresh read-only inventory, a rollback plan and separate authorization.
