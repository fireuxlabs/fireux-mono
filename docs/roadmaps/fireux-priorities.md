# FireUX priorities

Updated: 2026-12-08

Role: current work and decisions

## Current checkpoint

**Workspace Foundation is the active workstream.** Core's Auth, User Detail
and AppUser Detail contracts are implemented. Their existing views and
downstream consumers still need alignment. The acquisition checkpoint is
ready for handover, with known type errors and integrated verification
outstanding. See the [Workspace Foundation handover](../handoffs/2026-12-08-workspace-foundation.md).

## Working sequence

1. Align consumers to the [Core identity contracts](../../packages/core/fireux-core/README.md#auth-user-and-appuser)
   and verify one signed-in Workspace journey end to end.
2. Build the entry experience one responsibility at a time in Misebox.
   Establish the path from Auth through User and AppUser to one authorized Entity.
3. Revisit domain workflows and product release work after the reference
   journey is verified. Use the [Menu](../concepts/family-menu.md) and
   [Order](../concepts/menu-ordering.md) contracts for their own slices.

## Definition of done

A phase is complete when the agreed design is implemented, the source is
inspected, relevant behavior is verified, superseded implementations and
guidance are retired, and the changes are saved. Start the next phase after
completion and acceptance.

## Release and verification gates

- **Hosted Firebase verification.** Confirm authorized writes on
  the configured target before hosted verification. Reverify User privacy, browser
  access and named-database portal SSR. Review the Admin named-database SDK
  release status before using it in production.
- **Production Rules and IAM.** Verify the exact target, shared named-database
  compatibility, permissions and rollback source before release. See the
  [Rules release boundary](../ai/firestore-mutations-context.md#explicit-open-development-rules).
- **Release CLI.** Repair the missing Core Rules composer import in the
  [release CLI](../../tools/firebase-release/cli.mjs) and verify startup.
- **Legacy App installation.** Repair the missing `fireux-core/config/app/firebase`
  export when aligning Swiss Alpine Guides, Yellow Velo, Kjordi and
  Richies Reinigung. Verify normal `nuxt prepare` afterward.

## Decisions to confirm before scheduling

- **Kitchen data retention.** Review the tracked live-data dump and derived
  material separately before changing access or retention.
- **Item availability.** Defer the KitchenItem flag that affects all Menu
  placements while retaining them.
- **Recipe ownership.** Resolve [ownership and authority](../concepts/entities.md#recipe-ownership-and-kitchen-use)
  before Recipe development or migration.
- **Platform and tools.** Standalone Ecosystem provisioning needs an operator
  entrance. [Ignition dependency ordering](../handoffs/2026-11-20-entity-core-dependency-ordered-ignite.md)
  and the [Walking Session live check](../handoffs/2026-11-21-walking-session-smoke-test.md)
  retain separate scopes.
- **Commercial work.** Keep Menu Hosting and assisted Menu Express distinct.
  Confirm Menu Express pricing, turnaround and support before a paid pilot.
  Billing and subscription lifecycle remain parked. See the
  [Menu Express rehearsal](../reviews/menu-express-manual-delivery-2026-10-29.md).
  Defer SEO until marketing.
