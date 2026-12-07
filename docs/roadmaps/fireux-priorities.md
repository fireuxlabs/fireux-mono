# FireUX priorities

Updated: 2026-12-07

Role: current work and decisions

## Current checkpoint

**Phase 2, Technology integration, is the only active phase.** Core owns the
Firebase bindings and one VueFire Auth path. Misebox, FireUX Platform and
Bären supply their deployment settings. Hosted Misebox connectivity and
named-database reads are verified. An existing account signed in, loaded its
User profile and App membership, and cleared both on sign-out. Hosted switching
between two existing accounts remains unverified.

Misebox inherits the Workspace skeleton. Rebuild its operator experience one
responsibility at a time.
The Digital Menu path uses the existing `misebox-78f9c / misebox` binding.
Core acquires that database directly. Kitchen management uses ownership
and existing read-only grants still resolve historical Kitchens. The built
Misebox server returned `200` for hosted App and Ecosystem reads and `401` for
signed-out User and Kitchen requests. Hosted write verification remains
outstanding.
See the [Core implementation](../../packages/core/fireux-core/README.md) and
[Misebox implementation](../../projects/misebox/misebox-app/README.md).

**Implemented.** Misebox and Bären Native removed parent-brand attribution
from their Workspace layouts. Bären Native retains it in the landing page
footer. See [App branding](../concepts/brand-assets.md#artwork-authority).

## Working sequence

1. **Architecture and organisation — complete in Core.** FireUX identity, the
   [domain and native Nuxt spines](../concepts/runtime-filesystem.md), simplified
   Entity registration and [documentation maintenance](../concepts/documentation.md).
2. **Technology integration — active.** Verify the reference implementation
   in Misebox before advancing.
3. **Core Entity architecture.** Review App and Ecosystem acquisition, User
   and AppUser reads and mutations, and the distinction between single-record
   and Collection acquisition. Audit Pill, Cell, Detail and DetailCard
   naming and composition, and decide the proposed `cards/` convention.
   Review Core Item and shared price validation, Nuxt UI composition and
   styles, and server-only import protection for domain helpers.
4. **Workspace architecture.** Review shared Workspace composition, the
   Entity and Workspace composable relationship, capabilities and
   parent-owned Records. Use Project as the simple reference. Carry forward
   Project and Kitchen desktop interaction verification.
5. **Misebox composition.** Review MiseboxItem → Kitchen → KitchenItem →
   MenuItem → Menu and Browse → Service and Collection → Basket and checkout
   → Order and receipt. Align ownership, naming, acquisition and composition
   while preserving working functionality. See the [Order boundary](../concepts/menu-ordering.md).
6. **Product and release.** Verify the operator Order experience, implement
   Order processing and fulfilment, add Item image management, prepare the
   release and onboard first customers.

### Phase 2 review and cutover

| Work | Status |
| --- | --- |
| Native Nuxt configuration and browser Auth | Implemented. The App declares deployment settings. Core installs VueFire on one browser App. |
| Browser and Admin Firestore bindings | Implemented as `useFirestoreClient()` and `useFirestoreServer()`. |
| Server Auth | Implemented. Token verification resolves caller identity. Callers acquire Firestore separately. |
| Protected HTTP | Protected reads use native Nuxt acquisition with `$firebaseFetch`. Account-keyed App lifecycles dispose old reads. |
| Native consumer cutover | Misebox, FireUX Platform and Bären use the same Core Auth plugin and transport. Core emulator access retired. The SDK proof fixture is isolated. |
| Final offline system audit | Core runtime, package and presentation files reviewed outside `entities/`. Nuxt scans discovered Entity component directories with existing names. Firebase browser initialization lives in its single calling plugin. Package exports were checked against their consumers. |
| System presentation | Core, Workspace and Docs own their native layouts. Tenant landing names are aligned. Bären consolidation needs legacy customer-route parity and verified staff access. Item typography scoping is queued for the existing Item review. |
| Local verification | Misebox and FireUX Platform builds passed. Both Apps and Bären type-checked with identical Core component names and paths. All package exports resolved. Prior target-policy and loopback evidence remains recorded. |
| Hosted verification | On `misebox-78f9c / misebox`, Nitro and the Firebase JavaScript SDK read the configured App and Ecosystem. In Firefox Developer Edition, Google sign-in worked, both protected account reads returned `200`, and sign-out cleared both sections. One profile read initially returned `503` during server token verification and succeeded on repeat. Signed-out protected routes returned `401`. Switching accounts still requires a second existing account. |

Core owns connectivity. The App configures the target. Domain operations
check permissions independently. Live verification requires authority for
the exact target.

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
