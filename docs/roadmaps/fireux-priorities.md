<!-- docs/roadmaps/fireux-priorities.md -->
# FireUX priorities

## Current checkpoint

The current product focus is the [Misebox](../../projects/misebox/misebox-app/README.md)
Kitchen, Item and Menu workflow. Use La Tap Berne as the reference. Keep its
recovered Menu, ordering, pricing, appearance and original evidence intact.
[Menu publication](../concepts/family-menu.md#publication-and-customer-access)
writes `published`. Preserve the `public_menu_enabled` read fallback for
unmigrated documents until separately approved.
Commercial enforcement and hosted publication migration remain separate decisions.
Defer SEO until marketing begins.

## Workspace MVP progress

The [five native Apps](../concepts/entities.md#workspace-entity-family) share
[Workspace home](../concepts/workspace.md#workspace-creation) for restoration,
explicit initial creation and editing name and description. Entry reads existing membership only.
FireUX keeps its public homepage and opens Workspace at `/workspace`. Misebox,
BuenoHost, Granite and FairTrace also serve that entrance at `/`.
Supplier and Business remain outside this alignment pass.

**Before hosted adoption**, Daniel and G1 must decide how to recover a Kitchen
whose sole AppUser reference is lost. No historical ID migration is planned.

Native User profiles are retired. Retain stored records and consent history.
Live account switching remains unverified. Revisit the intermittent historical
AppUser HTTP 500 if new evidence emerges. The Ecosystems destination remains
empty. App admission still checks configured Ecosystem scope.

## Working sequence

Prove the operator journey through Kitchen, Items and [Menus](../concepts/family-menu.md).
Track selling options, pricing, availability, Drinks, customer presentation,
publication and QR access against current source. Revisit Services and
[ordering](../concepts/menu-ordering.md) separately. The former Service,
guest Collection and dependent Orders implementations are retired.

## Kitchen capability sequence

Keep [deferred destinations](../../projects/misebox/misebox-app/README.md#deferred-destinations)
navigable without mounting editors. Retain explicit [currency setup](../../packages/extensions/fireux-kitchens/README.md#kitchen-identity).
Define the audience and effect of Kitchen visibility before exposing its editor.
Decide whether Place or Kitchen owns logo and cover images before implementing uploads.

## Definition of done

Use [verification by scope](../../AGENTS.md#verify-and-report). Retired tooling
previously covered authorisation, account changes and transactions. Verify those
boundaries independently when affected. Keep wider package checks enabled and
track outstanding retired Core imports and declaration portability separately.

## Release and verification gates

- **Misebox editor lifecycle isolation (deferred).** Before release, verify that
  signing out, switching accounts or changing Kitchens clears prior Menu and
  Item drafts, selections and pending results. Check direct entry and failed
  acquisition. The Workspace Layout no longer remounts editors by UID and
  Kitchen ID. Server checks remain mandatory for every protected read and write.

- **Guest registration with Google (55B).** Emulator checks cover identity
  and Workspace continuity. Real provider acceptance remains open for Misebox
  and Platform. With approved disposable accounts, verify the Google chooser,
  cancellation, unused credentials, existing-account conflicts and explicit
  switching, mobile popups, and return on another browser or device. Confirm
  the original UID and work survive linking before approving release.
- **Hosted Firebase verification.** Confirm authorized writes on
  the configured target before hosted verification. Reverify browser
  access and named-database portal SSR. Review the Admin named-database SDK
  release status before using it in production.
- **Production Rules and IAM.** Verify the exact target, shared named-database
  compatibility, permissions and rollback source before release. See the
  [Rules release boundary](../ai/firestore-mutations-context.md#explicit-open-development-rules).
- **Release preflight.** The shared CLI and automated checks are retired.
  Keep release blocked until the exact App, project, origin, Hosting site,
  function target, artifact contents and deployed policy have been verified.
  Native builds do not perform these checks.
- **Legacy App installation.** Yellow Velo, Kjordi and Richies Reinigung
  skip preparation under CI. Replace their historical builder when aligning
  each App and verify ordinary installation outside CI.

## AppUser reference validation

[Core AppUser](../../packages/core/fireux-core/entities/AppUser/server/read.ts) validates
each reference's `type` and `id`. An absent field on an existing membership
resolves to an empty list and grants no Kitchen access.

Hosted reference integrity and deployed Firestore Rules remain unverified across all five Apps.
Before release, verify that only trusted operations can write `myWorkspaces`
and that existing references point to the intended documents for each App
and user. Review inconsistencies separately before any data changes.
FairTrace’s old Agency references await [separate reconciliation](../../packages/ecosystem/fireux-fairtrace/README.md).

## Deferred tenant consumers

Tenant access remains deferred. The [Bären register](../../projects/misebox/baeren-ringgenberg/native/README.md)
records the parked consumers, restoration checks and current CI scope.

## Outstanding Firebase configuration alignment

The five Workspace Apps follow the
[Core configuration convention](../../packages/core/fireux-core/README.md#native-app-configuration).
Blank, Holzworm, and the Michel catalogue use native Nuxt with inline
server-only Firebase placeholders supplied by environment overrides. Move
those settings into their owning Firebase config files when aligning those Apps.

Swiss Alpine Guides and Interlaken Bike Tours use native configuration for
preparation. Both still require runtime and Firebase alignment before release.
Remaining wrapper-based Apps and templates depend on the historical
[App builder](../../packages/extensions/fireux-app/src/config.ts), which requires
`NUXT_FIREBASE_APP_ID` and imports the retired Core Firebase module. Preserve
each App's Firebase target and capabilities when replacing its builder.

## Decisions to confirm before scheduling

- **Kitchen data retention.** Review the tracked live-data dump and derived
  material separately before changing access or retention.
- **Recipe ownership.** Resolve [ownership and authority](../concepts/entities.md#recipe-ownership-and-kitchen-use)
  before Recipe development or migration.
- **Platform and tools.** Standalone Ecosystem provisioning needs an operator
  entrance. [Ignition dependency ordering](../handoffs/2026-11-20-entity-core-dependency-ordered-ignite.md)
  and the [Walking Session live check](../handoffs/2026-11-21-walking-session-smoke-test.md)
  retain separate scopes.
- **Commercial work.** Keep Menu Hosting and assisted Menu Express distinct.
  Confirm Menu Express pricing, turnaround and support before a paid pilot.
  Billing and subscription lifecycle remain parked.
