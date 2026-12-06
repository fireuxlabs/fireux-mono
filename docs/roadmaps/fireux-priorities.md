# FireUX priorities

Updated: 2026-12-05
Role: current work and decisions

## Current checkpoint

Phase 1 was approved and saved at `f0c559865`. **Phase 2 is complete and
developer-approved.** G completed the source review and accepted the
follow-up verification and the browser/Nitro emulator boundary. See the
[Core Firestore contract](../../packages/core/fireux-core/README.md#firestore-foundation)
and [Phase 2 source review](../reviews/2026-12-05-core-firestore-phase-2-source-review.md)
for implementation and evidence.

Disposable emulator checks covered client and Admin CRUD, VueFire updates,
account isolation, explicit default and named database routing, invalid
targets, and FireUX's retained Google sign-in and sign-out. The fixture
passed a local production build with the documented emulator boundary.
The fixture and Blank, FireUX, Misebox, and Bären Native passed Nuxt
typechecks. Live browser access remains unverified.

**Phase 3A establishes App as the first native Entity reference.** Its
[read contract](../../packages/core/fireux-core/README.md#app-entity-reference)
covers the configured App, scoped selected Detail, and Collection. App
writes await an agreed operator experience and authority. Ecosystem, User,
and AppUser follow that reference. [AGENTS.md](../../AGENTS.md) defines
authority and the [FireUX Canon](../concepts/fireux.md) defines architecture.
The [December 5 walking-mode handoff](../handoffs/2026-12-05-alpha-4-walking-mode.md)
records decisions and proposals for later scopes.

Phase 3A verification covered SSR in Blank and Holzworm, the FireUX
Workspace wordmark, and hydrated selection and pagination in a disposable
consumer. Emulator route checks covered input validation, Ecosystem scope,
and public projections. All six native Core consumers passed typechecking.

**Phase 3B establishes the [Ecosystem read contract](../../packages/core/fireux-core/README.md#ecosystem-entity).**
Verification covered FireUX public SSR, shared hydration without a repeat
request, and the Project owner's collection of active and inactive linked
Ecosystems. Anonymous and non-owner requests to the Project collection
were denied.

**Phase 3C establishes [User self-read and profile provisioning](../../packages/core/fireux-core/README.md#auth-user-and-appuser).**
FireUX emulator checks covered creation, reload of an existing profile,
duplicate-handle feedback, sign-out, and switching accounts. Record checks
confirmed the handle reservation and private consent, and that the rejected
duplicate created neither a profile nor consent. A delayed-response check
confirmed that sign-out canceled the browser request after Nitro committed
and left the signed-out view clear.

**Phase 3D completes the foundational Entity spine with [AppUser self-read and join](../../packages/core/fireux-core/README.md#auth-user-and-appuser).**
FireUX emulator checks covered the User prerequisite, join, existing
membership acquisition, account switching, and cancellation of a delayed
join response on sign-out. Nitro ignored caller-supplied App, UID, role, and
subscription fields. The native reader rejected a legacy subscription value.

**Phase 4A establishes the [Project Workspace reference](../../packages/extensions/fireux-projects/README.md#project-workspace-reference).**
`useProject()` owns protected collection and detail reads and creation.
`useProjectWorkspace()` consumes the selected Project and provides its linked
Ecosystems capability. Project stays in `fireux-projects`. FireUX owns routing
and layout composition.

FireUX passed Nuxt typechecking. The narrow browser flow against disposable
emulators covered creation and collection reconciliation, Workspace
navigation, active and inactive linked Ecosystems, deep reload, remembered
selection, sign-out and account switching. Nitro checks covered verified
ownership, the User prerequisite, protected projections, and non-owner
denial even with an App admin role. At a measured 1440 × 900 app viewport,
the desktop sidebar opened Overview and Ecosystems. Project creation and
Resume passed, and the linked collection showed active and inactive records.

**Phase 4B establishes the [Kitchen Workspace reference](../concepts/workspace.md#native-kitchen-reference).**
`useKitchen()` owns Kitchen collection and creation. `useKitchen({ id })`
owns exact Detail, update and lazy Items operations. `useKitchenWorkspace(id)`
reuses the same Items capability. Misebox supplies the route IDs and preserves
account-scoped remembered selection. Item code remains under Kitchen's
Record spine.

Misebox and native Bären passed Nuxt typechecking. Disposable emulator
checks covered Kitchen and Item authority, the User prerequisite, Bären
designation, and retained Menu and Service reads. Misebox browser checks
covered create-and-open, Kitchen update, remembered selection, Item editing
and direct reload. A delayed save confirmed VueFire updates the open Item
collection and sign-out clears protected views while the response is pending.
A second account could not reopen the first account's Kitchen. With VueFire
off, the protected Nitro browser flow refreshed Item Detail and collection
after editing. Browser verification covered narrow Workspace navigation and
a measured 1440 × 900 app viewport. The desktop sidebar opened Overview,
Menus, Items and Services. Card keyboard navigation, Item editing, unpriced
Detail, and switching to another Kitchen passed with disposable data.

**Phase 5A establishes the [Misebox Item and Menu price study](../../projects/misebox/misebox-app/README.md#item-presentation).**
One unpriced KitchenItem supplies identity and culinary information. Each
MenuItem supplies its own selling price to the listing and opened Detail.
Browser checks at measured widths of 390 and 1440 px confirmed CHF 12 for
Lunch, CHF 16 for Evening, and CHF 12 on reopening Lunch. The separate
**Previously recorded price** study illustrates the label now used in
KitchenItem Detail.

The [Misebox Item component study](../../projects/misebox/misebox-app/README.md#item-presentation)
compares Kitchen-made and Supplier-packaged Margheritas before native Item
creation. Both use the same hospitality presentation. Production and
procurement context stay in their respective examples. Browser checks at
390 and 1440 px distinguished unknown allergen information from confirmed
absence and verified each example's nutrition basis. The presentation contract
and Detail now live in the native Misebox ecosystem package. Explicit imports
keep the App's fixtures independent of the historical ecosystem layer. The
name-only example renders missing culinary information as unavailable at both
verified widths. The permanent culinary storage contract remains open.

**Phase 5B establishes [native KitchenItem management](../../projects/misebox/misebox-app/README.md#item-presentation).**
Both Kitchen entry points support emulator-only creation with a name and
optional description and classification. The App composes Misebox Item Detail
with the Kitchen-owned identity form. Previously recorded prices remain
read-only in the Workspace. Existing images remain readable. Browser checks
at 390 and 1440 px covered creation, validation, editing and recorded amounts.
The Nitro reader and VueFire paths were exercised with disposable data. The
emulator confirmed owner-only reads and writes and preserved stored price and
choice fields during identity edits.


**Phase 5C adds [private Menu drafts](../../projects/misebox/misebox-app/README.md#menu-management-and-publication).**
Kitchen owners can assemble and reorder existing Items and enter or clear each
MenuItem's price in the Kitchen operating currency.

**Phase 5D adds [live Menu publication](../../projects/misebox/misebox-app/README.md#menu-management-and-publication).**
Publishing makes the same Menu readable at its guest link. Saved edits appear
live and unpublishing withdraws access. Services and Orders remain later work.
When implemented, a KitchenItem `available` flag will apply across its Menu
placements while retaining them. Order submission must check current
availability at that time.

### Historical context

- [Alpha 30](../handoffs/alpha-30.md) and the
  [Layout Architecture handoff](../handoffs/2026-12-02-layout-architecture-continuity.md)
  record an earlier technical-role-first source convention. The
  [current runtime map](../concepts/runtime-filesystem.md) places domain code
  by entity inside native runtime boundaries. Workspace is the management
  environment for an entity. Native named layouts own the surrounding frame.
- The December 4 [Firestore](../handoffs/2026-12-04-development-context-and-firestore-architecture.md)
  and [Entity and Workspace](../handoffs/2026-12-04-walking-to-working-entity-workspace.md)
  handoffs record the original pause and proposals. The developer subsequently
  authorized Phase 2. The Core README and source establish the implemented
  SDK contract. The previous KitchenItem experiment is evidence for that
  earlier implementation.

## Working sequence

1. **Context.** Align developer and agent instructions, repository guidance
   and canon. Complete at the checkpoint above.
2. **Foundation.** Native Firestore bindings established, verified, and
   approved at the checkpoint above.
3. **Entity spine.** Audit active consumers, cull obsolete implementations in
   scope, and develop App, Ecosystem, User and AppUser.
4. **Workspace.** Develop Project and ProjectWorkspace as the simple reference,
   then Kitchen, KitchenWorkspace and KitchenItem as the richer reference.
5. **Misebox.** Resume the approved bottom-up sequence of Items, Menus,
   Services and Orders. Keep Menu Hosting and assisted Menu Express distinct.
   The [Misebox Workspace decisions](../audits/2026-11-30-misebox-workspace-direction.md#product-decisions)
   and [Menu and Orders boundary](../concepts/menu-ordering.md) preserve
   product scope. SEO stays deferred until marketing.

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
  The [release CLI](../../tools/firebase-release/cli.mjs) currently fails to
  start because its Core Rules composer import is missing.
- **Deployed Core User privacy.** The [identity checkpoint](../reviews/2026-11-20-fireux-core-reset-stage-0.md#stages-23-identity-and-provisioning-checkpoints)
  records the last policy evidence for the named FireUX database. The current
  deployed boundary and named-database portal SSR still need verification.
- **Known diagnostics.** The Core reset review and earlier Items handoff
  record diagnostics from their checkpoints. Reproduce a failure against the
  current source before scheduling it.
- **Legacy installation lifecycle.** Standalone `nuxt prepare` exits 1 for
  Swiss Alpine Guides, Yellow Velo, Kjordi and Richies Reinigung. All four
  resolve the historical [FireUX App config](../../packages/extensions/fireux-app/src/config.ts),
  which imports `fireux-core/config/app/firebase`. The [Core package exports](../../packages/core/fireux-core/package.json)
  omit that subpath. Legacy preparation and the normal workspace install
  lifecycle still need verification after a separately scoped repair.

- **Walking Session.** The single-handoff smoke test has
  [completion evidence](../reviews/walking-bridge-smoke-test.md). The bounded
  session still needs its [separately approved live test](../handoffs/2026-11-21-walking-session-smoke-test.md).

## Decisions to confirm before scheduling

- **Recipe ownership.** The [December 5 review](../concepts/entities.md#recipe-ownership-and-kitchen-use)
  reopened the User-only decision. Readers and commands remain Kitchen-scoped.
  Confirm ownership and authority before scheduling migration work.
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
