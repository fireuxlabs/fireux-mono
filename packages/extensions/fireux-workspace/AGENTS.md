<!-- packages/extensions/fireux-workspace/AGENTS.md -->
# Working in FireUX Workspace

Use the [layer README](README.md) for runtime wiring. Keep reference validation
shared between Workspace reads and transactional provisioning. Reject malformed
references. Workspace reads never create an AppUser, Entity or reference, but
explicitly opening Identity or the FireUX Project Workspace can trigger first creation
when authorised and no reference of the selected type exists.
Keep [initial creation](../../../docs/concepts/workspace.md#workspace-creation) user-initiated.
Keep sign-in in Account. Respect deliberate sign-out and prevent duplicate
persisted Entities.

Expose a public projection only for an identified consumer. Define and enforce
its allowed data and actions while preserving authorised public workflows.
