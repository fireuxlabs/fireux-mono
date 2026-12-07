# Server APIs

Updated: 2026-11-22
Ref: 0d8d59ce8
Role: map, not canon

Use native Nitro/H3 entrypoints for bounded projections, trusted commands,
uploads and server-held provider credentials. Native HTTP mechanics belong to
Nuxt. FireUX's domain owner chooses the exact input, scope, authority and result.

## Endpoint contract

- Keep HTTP adapters thin. Parse inputs and derive App, database, actor and
  target from trusted runtime scope. Caller-provided IDs express intent and
  must be checked against that scope.
- Enforce current authority at the actual read or write. Admin SDK bypasses
  Firestore Rules, so browser visibility or an authenticated session alone
  cannot authorize a server operation.
- Project an explicit allowlist with truthful outcomes and HTTP status.
  Preserve upstream failure as failure. Raw Admin errors, secrets and
  private records stay off public surfaces.
- Named domain commands own validation and atomic writes or explicit
  recovery. Keep locale, role, defaults and associations with their domain.
  Use the [mutation context](../ai/firestore-mutations-context.md) for exact
  targets, operation classes and release or migration authority.

## API reads and refresh

Use the owning reader for mutable projections. Use native Nuxt acquisition
with the [Core authenticated transport](../../packages/core/fireux-core/README.md#auth-user-and-appuser)
for protected data.
The domain owns joins, publication, and response fields. Keep loading,
absence, errors and scope changes distinguishable.
