# Working in FireUX Workspace

Follow the [root operating agreement](../../../AGENTS.md). The
[package README](README.md) describes the current runtime.

Build and prove the operator’s reference workflow before aligning other
consumers. Record temporarily unaligned consumers for a later slice. Follow the
[Workspace convention](../../../docs/concepts/workspace.md#context-and-capabilities).
The owning layout calls `provideWorkspace()` once. An Entity Workspace
provider receives that context, acquires through `useEntity()` and supplies
navigation. Descendants consume the established scope with `useEntityWorkspace()`.
Entity CRUD stays independent of Workspace. Capabilities
can compose records, tools, configuration and multi-entity workflows.

Apply the [capability conventions](../../../docs/concepts/workspace.md#capability-conventions)
before choosing an implementation. Keep common Entity capabilities local
until working examples demonstrate repetition. Other Entities can adopt them
independently.

Decide public exposure when a public consumer needs it. Specify which data
and behavior the consumer can access and enforce that boundary through data
access and trusted operations. Preserve authorized public workflows.
