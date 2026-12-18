<!-- docs/roadmaps/fireux-priorities.md -->
# FireUX priorities

Updated: 2026-12-18

Role: current work and decisions

## Current checkpoint

**Menu Studio is the Misebox Menu editor.** La Tap Berne's recovered Food Menu
was verified in the authenticated Workspace with eight sections, 35 Items
and 32 prices. [Menu Studio](../../projects/misebox/misebox-app/README.md#menu-management-and-publication)
shares its customer renderer with the public page. Local previews include
unsaved changes. Published links serve saved content only. Comida Casera
now owns its recovered charcoal and cream palette. Collection and Studio
share [publication](../concepts/family-menu.md#publication-and-customer-access).
Keep `public_menu_enabled` until a coordinated reader and writer switch is approved.
An isolated Misebox journey verified Kitchen provisioning, Item creation and
editing, default membership, custom placement changes, prices, reload,
publication and withdrawal.

Kitchen shares a Nitro Detail projection across the Workspace and provisions
its initial records atomically. Its explicit Nuxt source
directory produces identical client diagnostics in clean and development
checkouts. Project remains the simpler reference for independent acquisitions.
Isolated browser checks in Misebox and FireUX Platform
confirmed stable Sidebar and Overview hydration. Anonymous visitors appear
as Guest and retain their acquired Workspace references. Both Apps now use
[`GET /api/workspace`](../../packages/extensions/fireux-workspace/server/api/workspace/index.get.ts)
for references and explicit Core participation creation when needed.
The [working sequence](#working-sequence) separates approved
direction from runtime alignment. The earlier Workspace MVP remains the
verified reference for Misebox and FireUX Platform.
See the [13 December checkpoint](../handoffs/2026-12-13-workspace-architecture-checkpoint.md)
for verification and open issues, and the [Workspace convention](../concepts/workspace.md#context-and-capabilities)
for implementation guidance. The shared layout resolves each App's
WorkspaceLayout. Entrances establish missing membership and offer explicit
initial creation. **Before hosted adoption**, Daniel and G1 must decide
how to recover an independently identified Kitchen if its sole AppUser
reference is lost. No historical ID migration is planned. The Ecosystems link
remains an empty destination following retirement of the Core Ecosystem Entity.
App admission still checks the configured Ecosystem ID against the App record.

Earlier evidence includes the [Kitchen Item baseline](../handoffs/2026-12-09-workspace-kitchen-item-checkpoint.md),
[Menu checkpoint](../handoffs/2026-12-13-workspace-mvp-menu-checkpoint.md),
[identity verification](#task-23-identity-verification), [live Kitchen pilot](../task-4-live-kitchen-data-pilot.md)
and [Workspace entry](../task-5-workspace-manifestation.md). Native User profiles
are retired with stored records and consent history retained. The earlier
Service implementation, guest Collection and dependent Collection Orders are
retired. Production access and release remain separate gates.

## Workspace MVP progress

The reference pipeline runs through Core, Workspace entry and Kitchen
to Items and Menus. The [Misebox Workspace](../../projects/misebox/misebox-app/README.md)
now includes interactive Menu preview, publication, sharing and withdrawal, seven
operational books and Reports. Shared Overview lists AppUser references. Verification used isolated Firebase
emulators and browser viewports. Owner authority, production Rules and IAM,
hosted verification and release remain open.

On 13 December 2026, the Misebox guest Workspace verified the Item catalogue
end to end. Creating an Item opened its Detail page. Editing the name and
description updated Detail, returning to Collection showed the edited Item,
and reopening it and directly reloading preserved both values. Collection owns
acquisition and creation, Detail owns acquisition and updating, and
`useKitchenWorkspace()` supplies Kitchen scope directly. The catalogue now
reads the full collection. An isolated check returned 52 Items.

## Kitchen capability sequence

Follow the [capability conventions](../concepts/workspace.md#capability-conventions).
Focus on Kitchen selection, Items, Menus and customer preview. Menu Studio
retains one-time [currency setup](../../packages/extensions/fireux-kitchens/README.md#kitchen-identity).
Keep [deferred destinations](../../projects/misebox/misebox-app/README.md#deferred-destinations)
navigable without mounting their editors. Define the audience and effect of
Kitchen visibility before adding its editor.

Logo and cover image management are future enrichment. The historical
editor read these images from Place. Decide whether Place or Kitchen should
own each image before choosing persistence and upload behaviour.

## Task 2.3 identity verification

This records the earlier pipeline before the native User profile was retired.

Manual verification used the existing Misebox account in Chrome on localhost.
Initial load and signed-in reload restored Auth, User, and AppUser with
matching identities and the expected Kitchen reference. Sign-out cleared the
UID, profile, membership, and Workspace references. Both Detail states became
idle, with no new Detail requests after sign-out.

Google sign-in and reopening the account page after closing its tab both
restored the existing account. In each captured trace, User and AppUser
started in parallel, issued one Detail request each, and returned HTTP 200.
The traces showed no profile or membership creation calls.

Live account switching remains unverified. The intermittent AppUser HTTP 500 was
not reproduced and remains unresolved. Resume investigation when new evidence
is available.

## Working sequence

| Instruction | Scope | Status |
| --- | --- | --- |
| 53 | Independent architectural audits | Complete |
| 53A | Canonical architectural proposal | Complete |
| 53B | Independent challenge and reconciliation | Complete |
| 53C | Architectural canon consolidation | Complete |
| 53D | Core, Auth, App and AppUser | Complete |
| 53E | Workspace | Complete |
| 53E.4 | Repository MJS retirement and native development commands | Complete |
| 53F | Project | Complete |
| 53G | Kitchen and deterministic source discovery | Complete |
| 53G.2–3 | Shared Workspace provisioning and Entity error handling | Complete |
| 53H | Kitchen Item reference Record | Complete |
| 53I | Menu, including [placement terminology](../concepts/family-menu.md#native-menu-contract) | Complete |
| 53J | Final consistency and documentation verification | Complete |
| 53K | Architectural checkpoint and commercial preparation | Complete |
| 54 | Resume the Misebox commercial Menu journey | In progress |
| 54A | Menu sections and Workspace design | Complete |
| 54B–54B.7 | La Tap Berne recovery, Menu Collection and Menu Studio | Complete |
| 54B.8–54B.9 | Independent Menu appearance and Collection publication | Complete. Hosted publication rename and commercial enforcement deferred. |
| 56A | Cross-Workspace UX review and interactive Misebox studies | Next |

Prove each bounded pipeline through authorised reference use. Track consumer
alignment separately. Kitchen and Project share the [provisioning lifecycle](../concepts/workspace.md#workspace-creation).
Kitchen Item and Menu use independent acquisitions and resource routes.

The [native development workflow](../../tools/ide/README.md) replaces the
repository MJS tooling. Retirement removed 258 test files, including automated
coverage of authorisation, account changes and transaction behaviour. Verify
these boundaries independently in affected slices. The IDE, asset and release
checks are also retired. Keep the release gates below in force.

At integration, Misebox had 20 existing client diagnostics and none on the
server. At the architectural checkpoint Misebox passes native client and
server TypeScript checks after Nuxt preparation, scoped lint and the production build.
Standalone Workspace TypeScript passes. Wider package checks still expose
retired Core imports and declaration portability errors. Keep the checks enabled.

For 54 retain Menu sections and ordering, historical La Tap Berne Menu recovery,
selling options and pricing, Item availability, Drinks adoption, customer-facing
Menu presentation, publication and QR access.
See [Menu](../concepts/family-menu.md) and [Order](../concepts/menu-ordering.md).
Security and release work remains separately gated below.

## Definition of done

A pipeline checkpoint is ready for review when the agreed behavior is implemented,
the source is inspected, and the reference workflow and its immediate
correctness and access boundaries have been verified. Record unaligned
consumers and their actual status as outstanding work. Save the bounded change separately and obtain
acceptance before starting the next slice.

## Release and verification gates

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

[Workspace](../../packages/extensions/fireux-workspace/server/read.ts) validates
each reference's `type` and `id`. An absent field on an existing membership
resolves to an empty list and grants no Kitchen access.

## Deferred tenant consumers

Establish the Misebox Kitchen and FireUX Project Workspaces before revisiting
tenant access. The [Bären register](../../projects/misebox/baeren-ringgenberg/native/README.md)
records the parked consumers, restoration checks and current CI scope.

## Outstanding Firebase configuration alignment

Misebox and FireUX Platform follow the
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
  Billing and subscription lifecycle remain parked. See the
  [Menu Express rehearsal](../reviews/menu-express-manual-delivery-2026-10-29.md).
  Defer SEO until marketing.
