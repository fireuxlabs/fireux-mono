# Working in FireUX Workspace

Use the [layer README](README.md) for runtime wiring. Keep reference validation
shared between Workspace reads and transactional provisioning. Reject malformed
references. GET requests must never provision. Any mounted Entity Workspace
consumer can establish the first Entity after an account-matched empty read.
Respect deliberate sign-out and prevent duplicate persisted Entities.

Expose a public projection only for an identified consumer. Define and enforce
its allowed data and actions while preserving authorised public workflows.
