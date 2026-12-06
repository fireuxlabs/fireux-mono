# Creating Entities and owned Records

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

Use the owning Entity composable and its supported create operation. The
consuming App provides the route and form. Forms collect input and present
validation, pending state, and the saved result. Trusted operations validate
the exact actor, parent, and data target.

| Reference | Current contract |
| --- | --- |
| [Project](../../packages/extensions/fireux-projects/README.md#project-workspace-reference) | The Entity owns protected creation and acquisition. |
| [Kitchen and Items](../../packages/extensions/fireux-kitchens/README.md#native-kitchen-layer) | Kitchen owns its create operation and its lazy Items capability. |
| [Menu](family-menu.md#native-menu-contract) | Menu creates a private draft under an exact Kitchen. |
| [Core identity](../../packages/core/fireux-core/README.md#auth-user-and-appuser) | User provisioning and App membership keep distinct commands and authority. |

Use the actual workspace owner and route layout. Preserve captured intent
and scope when a request is pending. Clear or reconcile state only for the
current account and record. Verify a successful creation, relevant denial
or validation errors, and the resulting acquisition.

See [Workspace](workspace.md), [server APIs](server-api.md), and
[mutation authority](../ai/firestore-mutations-context.md).
