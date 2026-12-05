# Bären native Tenant preview

This local preview composes Core, Kitchen and Workspace using the same native
layers as [Misebox](../../misebox-app/README.md). The parent App still owns its
historical public site, menu and venue routes. This preview has its own Nuxt
root and does not participate in the parent site's release commands.

Run `pnpm --filter baeren-ringgenberg-native dev` at the repository root.
The preview listens on `127.0.0.1:3027`. Supply the Firebase Admin and browser
Auth emulator environment described in the
[Core README](../../../../packages/core/fireux-core/README.md).
The landing page shows the Bären App, Misebox Ecosystem and shared account
experience. The Kitchen collection opens the selected Kitchen in the shared
named `workspace` layout. The layout uses `useKitchenWorkspace(id)` for
the exact Kitchen heading under the existing designated read scope.

The trusted App ID is `baeren-ringgenberg`. The designated Kitchen is
`ChIJE-GP3-Kjj0cRzAv0WviwcsY`, recorded in the
[historical Kitchen audit](../../../../docs/audits/2026-11-23-kitchen-data-dump.md).
The native reader also requires that the verified User owns the Kitchen.
The designation grants no access by itself, and Kitchen creation is unavailable.
Verify with a disposable App record with the `tenant` role and
`ecosystem_id: 'misebox'`, the Misebox Ecosystem, and a test Kitchen with a
synthetic `owner_id` from Auth Emulator.

A live cutover requires independently verified Firebase bindings, an approved
way to represent existing staff access in the native experience, and a decision
on migration of the public routes. The historical record uses App-bound
management. Local owner-based verification cannot establish live compatibility.
