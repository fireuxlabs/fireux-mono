<!-- docs/concepts/create.md -->
# Creating Entities and owned data

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

Use the owning domain’s create operation. [Workspace home](workspace.md#workspace-creation)
offers initial creation. Other workflows compose forms where needed. Trusted
operations validate the actor, parent and target.

| Reference | Current contract |
| --- | --- |
| [Project](../../packages/extensions/fireux-projects/README.md) | The Entity owns protected creation and acquisition. |
| [Kitchen and Items](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer) | Kitchen owns the catalogue. Item creation uses the authorised Kitchen scope. |
| [Menu](family-menu.md#native-menu-contract) | Menu creates a private draft under an exact Kitchen. |
| [Core identity](../../packages/core/fireux-core/README.md#auth-and-appuser) | Auth establishes identity. AppUser owns explicit participation in the admitted App. |

Use the actual workspace owner and route layout. Preserve captured intent
and scope when a request is pending. Clear or reconcile state only for the
current account and record. Verify a successful creation, relevant denial
or validation errors, and the resulting acquisition.

See [Workspace](workspace.md), [server APIs](server-api.md), and
[mutation authority](../ai/firestore-mutations-context.md).
