# Tenant and global App family

See the [Canon](fireux.md#organisation-and-identity) for App roles. A Tenant
can adapt branding, routes and target configuration while retaining the
domain owner's access checks. Check the consuming App's actual registration.
Workspace is optional.

## Shared spine

- Resolve a bounded target set before selecting or reading scoped data.
- Derive storage/authority scope from the selected target and fixed runtime,
  never from a caller-provided collection path or host guess.
- Keep directory route scope separate from data ownership scope.
- Pinning a target does not transfer ownership.
- Reject cross-App target conflicts instead of silently copying, reclaiming, or
  merging data.

Reject unknown roles. Role alone grants neither access nor creation rights.
A Team roster entry does not establish authority.

## Entity management vocabulary

App role remains `global`, `tenant`, or `standalone`. Where the owning root
model declares management, it uses a separate relationship:

- `{ mode: 'root' }` has no App host;
- `{ mode: 'workspace' }` uses the ecosystem Workspace App convention; and
- `{ mode: 'app', app_id }` names a dedicated App host.

Management affects host and App-admin override, never the Entity path. It is
not required on every Workspace root: Kitchen declares no management field.
Retain a domain's existing attachment checks until its product policy changes;
shared Workspace presentation does not establish a universal single-App rule.
Former
`parent_app`, `tenant_app`, `root_only`, and `dedicated_app` support-scope values
are migration input only and receive no new writes.

## Ownership and transfer

- Creating an App record does not transfer a root from another host.
- Where the domain declares management, a new tenant-managed Entity is created
  at its canonical root with `{ mode: 'app', app_id }` and its domain-owned
  Team/access records.
- Attaching an existing management-bound root from another App requires an explicit
  transfer workflow.
- A transfer updates that root's management relationship and verifies current
  App membership, domain access and command authority. The root, Team and
  operations do not move collections.
- The fixed safe phase order is inspect authority → retained preimage → update
  management → verify old and new access → retire obsolete membership support.

A dry run grants no permission to migrate. Follow the
[migration and retirement safeguards](../ai/firestore-mutations-context.md#release-and-migration).

## Tenant Menu access

For a single-Kitchen tenant, fail closed on missing, ambiguous or nonexistent
targets. Never fall back to global data. A slug or preview URL grants no
authority. Expose only published content within the authorised target.

## App directory source boundaries

Native [App acquisition](../../packages/core/fireux-core/README.md#app-admission)
uses the configured identity and authorized projection. The consuming App
chooses its public entries and Tenant scope. Locate retained directory
routes in the registered App or Ecosystem layer before assuming they run.
An App locator supports discovery. It grants no membership or resource access.
