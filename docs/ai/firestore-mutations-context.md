<!-- docs/ai/firestore-mutations-context.md -->
# Firestore mutation GPT context

Updated: 2026-12-18
Role: living context
Scope: Firestore writes, Storage effects, data migrations, and Rules releases

## Inheritance and purpose

This context inherits [AGENTS.md](../../AGENTS.md) and
[FireUX task guidance](gpt-context.md). It owns durable mutation and release
boundaries. Owning packages define their records, validators, commands, and
queries. The [Firestore entity map](../concepts/firestore-entity.md) explains
data ownership. The [Rules source map](../concepts/firestore-rules.md)
explains policy composition.

## Authority

Keep actor, resource, operation, and runtime target explicit.

- Firebase Auth verifies the caller. App membership, Workspace
  access, Team roster, and ownership express separate facts. Check the exact
  App, account, and resource required by the operation. Resolve the current
  App from trusted runtime configuration. A selected route, an acquired UI
  record, or a request body cannot grant authority.
- Trusted Nitro commands own protected validations and invariants. Verify
  authority server-side and recheck mutable ownership or grants inside the
  write transaction. Admin operations bypass browser Security Rules.
  Client access is separately constrained by Rules. Public projections expose
  only the fields allowed for that surface.
- A database SDK binding supplies a connection. The domain owns the target,
  allowed operation, validation, and lifecycle. A target defines the database
  placement, exact named database when applicable, collection and lane. Keep
  read-only targets read-only. Caller-supplied paths, App IDs, database IDs,
  and lane labels supply no additional write authority.
- Use the active native SDK or the retained command framework the owner
  actually consumes. Reuse an existing guarded transaction where appropriate.
  Browser code acquires the exact scope, captures input and credentials, and
  cancels obsolete requests. Local stale-result checks cannot replace server
  authorization.
- Read tools remain read tools. Direct tooling and CLI operations need
  authorization for the exact environment, resource, and write. A missing
  adapter, test, or deploy command supplies no exception.

[Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
owns native client and Admin bindings. The
[server Firebase module](../../packages/core/fireux-core/server/utils/firebase.ts)
initializes Admin and acquires the configured Firestore database.
[Firebase Auth](../../packages/core/fireux-core/server/utils/firebase-auth.ts)
verifies the caller for protected requests. Domain operations enforce permissions
and publication independently of connectivity.

## Targets and identity

Runtime configuration selects the correct Firebase project and database. The
platform's `(default)` database holds bounded bootstrap and directory
projections, including `project`, `ecosystem`, and `apps`. It is never
a client-write target. Canonical Project is in `fireux/projects`.
The owning App or ecosystem determines the named database for its domain.
Separate bindings retain their own lifecycle and Rules authority.

Firebase Auth establishes identity. For an admitted App, a trusted document
at `apps/{appId}/users/{uid}` establishes participation.
[Core](../../packages/core/fireux-core/entities/AppUser/server/read.ts)
validates participation and typed references. Entry never provisions. Only a separate
authorised initial creation operation can establish missing
[Core participation](../../packages/core/fireux-core/entities/AppUser/server/create.ts)
with trusted initial fields in the same commit as the Entity and reference.
Preserve all existing fields, including profile, consent and extension data.
Core AppUser validates `myWorkspaces`. Workspace selects from these references.
See [Core Auth and AppUser](../../packages/core/fireux-core/README.md#auth-and-appuser).

App's `ecosystem_id` owns its Ecosystem relationship. Reuse trusted App and
Project creation when relationships must be established together. A
relationship move is a separately authorized operation. Do not hide it
inside an ordinary record update.

[Private Entity routes](../concepts/entities.md#private-entity-routes) return
HTTP 503. Before enabling them, verify the caller and active App and match
the route's type and ID to the caller's `myWorkspaces` references. Recheck App admission and the reference inside write
transactions. Each Entity validates its supplied fields and persists only
its own record. [AppUser](../../packages/core/fireux-core/entities/AppUser/server/create.ts)
checks eligibility and attaches the new ID in that transaction. Failure of
either write must leave both records unchanged.
The five initial creation operations require an active global App and
no existing reference of the requested type. Entity fields never determine
admission. Additional Project creation requires explicit intent
and verified App participation inside the transaction.
Preserve historical owner, identity and
relationship data as evidence. Reconcile it capability by capability before
reusing it. See [release considerations](../roadmaps/fireux-priorities.md#appuser-reference-validation).

The Misebox Rules candidate checks the `misebox-app`
relationship specifically for direct Kitchen reads and denies client AppUser
writes. Stored assignments, grant indexes and timestamps confer no Kitchen
Workspace access. See the [Kitchen acquisition source](../../packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts)
and its [Kitchen access contract](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-and-its-records).

The [native Menu contract](../concepts/family-menu.md#native-menu-contract)
uses root Menus with a trusted Kitchen relationship in isolation. The
candidate Rules for nested Menus do not grant root access. Keep writes
behind trusted commands. Verify Rules, IAM, indexes, ownership and existing
links before any separately approved data transition.

## Ownership boundaries and verification

- Keep simple CRUD scoped to the record it owns. Model archive, cascading
  effects, grants, publication, and relationship updates as named operations
  where they have distinct authority or invariants. Writes to parent-owned
  data prove access to the exact parent.
- Commit related Firestore writes atomically where possible. Use explicit
  reconciliation for external effects or separate databases. Protect
  existing objects and records on failed or retried operations. For
  protected media commands, verify authorization and file content, preserve
  established revision ownership, and cover cleanup of an unattached upload.
- Verify scoped success and relevant denials, malformed input, and revocation
  when applicable. Protect account switching and stale completion. Inspect
  the exact target and reference workflow before changing shared behavior.
- Verify ordinary use through the authorized application workflow on its
  configured target. Routine interactions within approved scope need no
  repeated approval. Choose isolated data when an operation would otherwise
  risk real records or access. Authority to edit source alone does not cover
  live repairs, migrations or deployments. Source tests, authored Rules,
  deployed Rules, stored data and production access are separate evidence.
  Report what was exercised.

## Explicit open development Rules

Opted-in ecosystem templates declare a named development target. The
[Misebox template](../../packages/ecosystem/fireux-misebox/src/config/firebase/firestore.template.rules)
declares `misebox-78f9c` / `misebox`. The reviewed development-open policy
permits unauthenticated direct reads and writes where applied. Domain server
checks cannot protect records accessible under those deployed Rules. Keep
this policy separate from local emulator behavior and future shipping policy.
Live readback establishes what is deployed.

The [Misebox reference](../../projects/misebox/misebox-app/README.md#local-firebase-connection)
uses the configured hosted target. Verify deployed Rules and IAM before release.

The Misebox [Firestore](../../packages/ecosystem/fireux-misebox/src/config/firebase/firestore.production.rules)
and [Storage](../../packages/ecosystem/fireux-misebox/src/config/firebase/storage.production.rules)
production candidates are source artifacts requiring release review and
explicit authorization. Review membership and domain access against active
consumers and current stored shapes. Exercise both allow and deny paths,
including direct client bypass attempts and stale grants. Keep trusted
Kitchen writes behind their commands. Retained Rules fragments with outdated
membership fields require reconciliation before reuse.

## Release and migration

Rules, Hosting, Auth, Storage, and data releases have distinct scope. Approval
for one does not authorize the others. The former release preflight is retired.
Verify the [release gates](../roadmaps/fireux-priorities.md#release-and-verification-gates)
independently before any authorised upload.

- For an authorized Rules change, confirm the exact project, named database
  or Storage bucket and reviewed source. Preserve the current deployed
  source and rollback inputs. Test the exact policy, apply only to the
  authorized target, and read back and compare the deployed source.
- For a migration, review a read-only plan with the exact source, target and
  changes. Link the owner’s authorization to that plan and retain the backup
  and protected preimages. For create-only copies, Daniel’s explicit request
  suffices, including a verified Fire Dot message with its original reference.
  Check versions and enforce destination absence for creates. Stop on a
  mismatch and read back the result. Copy and retirement require separate authority.
  Retire only after the canonical target and consuming runtime are verified.
- A development hostname, real records in a preview, a failure, or a
  priority label cannot authorize a release or a live repair.

## Refresh and living-context maintenance

Check the current target declarations, trusted commands, consumers, Rules,
and executable tests when a write boundary changes. Change this document
for durable cross-package policy. Keep command implementation and package
exceptions with their owner. Keep dated release evidence and migration
procedures tied to the approved target.

Schema names and document IDs occupy separate validation positions. Apply
retired-name and placement rules to schema names. Validate document IDs
with the existing predicate and keep authorization independent of the ID.
