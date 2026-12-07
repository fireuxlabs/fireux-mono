# Firestore mutation GPT context

Updated: 2026-12-06
Ref: f1f569535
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

- Firebase Auth verifies the caller. App membership, subscription, Workspace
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
[server Firebase utility](../../packages/core/fireux-core/server/utils/firebase-admin.ts)
owns native Admin initialization. The [target policy](../../packages/core/fireux-core/server/utils/firebase-access.ts)
requires explicit target configuration and rejects SDK host overrides.
Pilot reads match the configured named database and browser binding. Writes
and public projections require separate permissions. Use the native server trust boundary and its
[verified account resolver](../../packages/core/fireux-core/server/utils/require-firebase-user.ts)
when adding a native protected command.

## Targets and identity

Runtime configuration selects the correct Firebase project and database. The
platform's `(default)` database holds bounded bootstrap and directory
projections, including `project`, `ecosystem`, and `apps`. It is never
a client-write target. Canonical Project is in `fireux/projects`.
The owning App or ecosystem determines the named database for its domain.
Separate bindings retain their own lifecycle and Rules authority.

Core User is canonical personal identity. AppUser is authority for membership
in the configured App. The native
[User transaction](../../packages/core/fireux-core/entities/User/server/create.ts)
creates profile, handle reservation, and private consent atomically. The
[AppUser transaction](../../packages/core/fireux-core/entities/AppUser/server/create.ts)
requires a User profile and keeps membership role and subscription under
server control. A locator can support discovery but cannot grant membership
or resource access. Cross-database relationships require explicit
reconciliation because one Firestore transaction cannot span databases.

App's `ecosystem_id` owns its Ecosystem relationship. Reuse trusted App and
Project creation when relationships must be established together. A
relationship move is a separately authorized operation. Do not hide it
inside an ordinary record update.

For membership-bound domain access, validate the grant for the current App
and its link to the current membership. Revocation or a replacement membership
cannot revive old grants. Native Misebox writes use exact Kitchen ownership
inside the [Kitchen gate](../../packages/extensions/fireux-kitchens/server/kitchen/development-write.ts)
and [owner check](../../packages/extensions/fireux-kitchens/server/kitchen/require-owner.ts).
The retained [Misebox inspection reader](../../packages/extensions/fireux-kitchens/server/kitchen/misebox-inspection.ts)
has a separate, read-only account grant boundary.

## Ownership boundaries and verification

- Keep simple CRUD scoped to the record it owns. Model archive, cascading
  effects, grants, publication, and relationship updates as named operations
  where they have distinct authority or invariants. Parent-owned Record
  writes prove access to the exact parent.
- Commit related Firestore writes atomically where possible. Use explicit
  reconciliation for external effects or separate databases. Protect
  existing objects and records on failed or retried operations. For
  protected media commands, verify authorization and file content, preserve
  established revision ownership, and cover cleanup of an unattached upload.
- Verify scoped success and relevant denials, malformed input, and revocation
  when applicable. Protect account switching and stale completion. Inspect
  the target and real consumers before changing shared behavior.
- Verify writes with disposable data on the authorized development target. Source tests, authored
  Rules, deployed Rules, stored data, and production access are separate
  evidence. Report what was actually exercised.

The [Core foundation verification record](../reviews/2026-12-05-core-firestore-phase-2-source-review.md)
captures the native emulator and named-target checks. Use the owner's current
source and tests when verifying a specific writer.

## Explicit open development Rules

Opted-in ecosystem templates declare a named development target. The
[Misebox template](../../packages/ecosystem/fireux-misebox/src/config/firebase/firestore.template.rules)
declares `misebox-78f9c` / `misebox`. The reviewed development-open policy
permits unauthenticated direct reads and writes where applied. Domain server
checks cannot protect records accessible under those deployed Rules. Keep
this policy separate from local emulator behavior and future shipping policy.
Live readback establishes what is deployed.

The [Misebox reference](../../projects/misebox/misebox-app/README.md#local-read-only-misebox)
uses hosted Auth and authorized Nitro reads. Hosted mutations and guest
publication remain gated until the development target and access policy are approved.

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
for one does not authorize the others. The
[Firebase release tool](../../tools/firebase-release/README.md) is intended
to verify App upload targets. Its missing Rules composer is a
[release tooling blocker](../roadmaps/fireux-priorities.md#release-and-verification-gates).

- For an authorized Rules change, confirm the exact project, named database
  or Storage bucket and reviewed source. Preserve the current deployed
  source and rollback inputs. Test the exact policy, apply only to the
  authorized target, and read back and compare the deployed source.
- For a data migration, keep an exact-target read-only plan, a confirmation
  bound to the reviewed source and plan, relevant backup/export and protected
  preimages. Verify the expected values or versions before writing and
  read back the result. Copy and retirement require separate authority.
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
