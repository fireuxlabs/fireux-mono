# App configuration ownership

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## App entrance and optional Workspace

The consuming App owns `nuxt.config.ts`, route composition, and explicit
runtime settings. The [Core layer](../../packages/core/fireux-core/README.md)
provides App, Ecosystem and identity surfaces. Extend the owning native
layers for the capabilities the App actually uses. Workspace composition
is optional. Start with [FireUX](../../projects/fireux/fireux-app/README.md)
or [Misebox](../../projects/misebox/misebox-app/README.md).

## Public metadata reference

App and Ecosystem readers project approved presentation fields. The App
owns its page metadata and the use of those projections. See
[identity and literature](../ai/identity-literature-context.md).

## Tenant and standalone Apps

Tenant Apps may bind to a designated domain record. Apply the owning
layer's exact scope and authority. See the
[Bären native preview](../../projects/misebox/baeren-ringgenberg/native/README.md).
Hosting, Auth registration, and database release remain explicit App
responsibilities.
