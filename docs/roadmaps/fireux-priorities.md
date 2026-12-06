# FireUX priorities

Updated: 2026-12-06
Role: current work and decisions

## Current checkpoint

The FireUX foundation and the Project and Kitchen Workspace references are
established. Native Misebox has KitchenItem management, private Menu editing,
and live Menu publication on the development emulator. The
[Collection entrance](../../projects/misebox/misebox-app/README.md#collection-service)
accepts guest Orders for pickup, with a receipt reference and owner-only
incoming Orders. Core now uses the [Entity spine](../concepts/runtime-filesystem.md).
Product implementation is paused during the bottom-up composition review.

- [FireUX canon](../concepts/fireux.md), [Core Firestore contract](../../packages/core/fireux-core/README.md#firestore-foundation),
  and [foundation verification](../reviews/2026-12-05-core-firestore-phase-2-source-review.md)
- [Workspace references](../concepts/workspace.md#native-kitchen-reference)
  and [current Misebox behavior](../../projects/misebox/misebox-app/README.md)
- [Documentation maintenance](../concepts/documentation.md)

## Working sequence

**Composition review.** Start with Core Item, then inspect Misebox Item,
KitchenItem, MenuItem, Menu, Service and Order. Resume Order processing after
the review. See the [Order boundary](../concepts/menu-ordering.md).

Keep Menu Hosting and assisted Menu Express distinct. Scheduling beyond the
current slice remains explicit. SEO stays deferred until marketing.

## Release and verification gates

- **Release CLI.** The [CLI](../../tools/firebase-release/cli.mjs) fails on
  startup because its Core Rules composer import is missing. Repair and
  verify the release tooling before relying on it.
- **Misebox production Rules.** Confirm compatibility for Apps sharing the
  named database, the exact target and rollback source, and the required
  approvals. Use the [Rules release boundary](../ai/firestore-mutations-context.md#explicit-open-development-rules).
- **Live Core access.** Reverify deployed User privacy, browser access, and
  named-database portal SSR. The [identity checkpoint](../reviews/2026-11-20-fireux-core-reset-stage-0.md#stages-23-identity-and-provisioning-checkpoints)
  holds the prior evidence.
- **Legacy install lifecycle.** Swiss Alpine Guides, Yellow Velo, Kjordi and
  Richies Reinigung fail `nuxt prepare` on the missing
  `fireux-core/config/app/firebase` export. Verify normal installation after
  a separately scoped repair.

The release CLI and legacy install faults are outside local product work.

## Decisions to confirm before scheduling

- **Server-only imports.** The layout trial showed that Nuxt rejects a Vue
  import of a Nitro route but accepts a direct import of a domain helper in
  either layout. Review enforcement separately.

- **Kitchen data retention.** Review access, minimum evidence, and retention
  for the tracked live-data dump and its derived material before changing it.
  This requires a separate privacy decision.

- **Item image management.** Preserve the existing read path. Review native
  image editing when scheduled.
- **Item availability.** A KitchenItem `available` flag applies across its
  Menu placements while retaining them. Implementation remains deferred.
- **Recipe ownership.** The [December 5 review](../concepts/entities.md#recipe-ownership-and-kitchen-use)
  reopened User-only ownership. Current readers and commands remain
  Kitchen-scoped. Resolve ownership and authority before migration work.
- **Platform and tools.** Standalone Ecosystem provisioning needs an operator
  entrance. [Ignition dependency ordering](../handoffs/2026-11-20-entity-core-dependency-ordered-ignite.md)
  and the [Walking Session live check](../handoffs/2026-11-21-walking-session-smoke-test.md)
  remain separately scoped.
- **Commercial work.** Confirm Menu Express pricing, turnaround, and support
  before a paid pilot. Billing and subscription lifecycle remain parked.
  Legacy billing retirement requires separately authorized discovery,
  rollback, and verification. See the [Menu Express rehearsal](../reviews/menu-express-manual-delivery-2026-10-29.md).
