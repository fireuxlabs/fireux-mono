# FireUX priorities

Updated: 2026-12-06

Role: current work and decisions

## Current checkpoint

**Phase 2, Technology integration, is the only active phase.** Core's domain
spine and Nuxt registration are in place. The Firebase connectivity designs
reviewed so far are proposals awaiting the cutover. Hosted connectivity and
authorization remain unverified.

Misebox already has KitchenItem management, private Menu editing, live Menu
publication and guest Collection ordering with a receipt and owner-only
incoming Orders in the development emulator. Product implementation stays
paused through the composition review. Preserve these workflows during the
cutover. See the [Core implementation](../../packages/core/fireux-core/README.md)
and [Misebox implementation](../../projects/misebox/misebox-app/README.md).

## Working sequence

1. **Architecture and organisation — complete in Core.** FireUX identity, the
   [domain and native Nuxt spines](../concepts/runtime-filesystem.md), simplified
   Entity registration and [documentation maintenance](../concepts/documentation.md).
2. **Technology integration — active.** Finish the review, then implement and
   verify the agreed design with Misebox as the reference App.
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
| Core Nuxt configuration, shared browser Firebase initializer, VueFire installation and `useAuth.ts` | Design agreed |
| Browser and Admin Firestore bindings | Design accepted. Use `useFirestoreClient()` and `useFirestoreServer()` at cutover. SDK checks were offline. |
| `require-firebase-user.ts` | Verification design accepted. Return verified identity and acquire Firestore separately at cutover. |
| Protected HTTP and data-source diagnostics | Native authenticated `$fetch` design accepted. Retain `useAuthRead()` until native acquisition proves account isolation. `useAuthPatch()` and `useDataSource()` are retirement candidates. |
| `firebase-target.ts` | Target validation under review |
| Misebox deployment settings and emulator removal | Pending cutover design |
| Implement and verify Core integration in Misebox | Pending |

Core owns connectivity. The App supplies deployment settings. Preserve
current access restrictions and keep deployment policy separate from domain
authorization. Hosted writes require an authorized exact target. Replace
superseded guidance in the canon, Core README and AGENTS.md as verified
implementation supersedes it.

## Definition of done

A phase is complete when the agreed design is implemented, the source is
inspected, relevant behavior is verified, superseded implementations and
guidance are retired, and the changes are saved. Start the next phase after
completion and acceptance.

## Release and verification gates

- **Hosted Firebase verification.** Establish an authorized development
  target before hosted write verification. Reverify User privacy, browser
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
