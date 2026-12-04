# Working in FireUX Workspace

Follow the [root operating agreement](../../../AGENTS.md). The
[package README](README.md) describes the current runtime.

Build the operator's workflow first. In the approved direction,
`useEntityWorkspace()` coordinates the entity's capabilities through
`useEntity()`. Entity CRUD stays independent of Workspace. Capabilities
can compose records, tools, configuration and multi-entity workflows.

Decide public exposure when a public consumer needs it. Specify which data
and behavior the consumer can access and enforce that boundary through data
access and trusted operations. Preserve authorized public workflows.
