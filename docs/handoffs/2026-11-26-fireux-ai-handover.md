# FireUX reset — AI handover

FireUX extends Nuxt, Nuxt UI and Firebase with reusable entity contracts,
organisation across Apps, infrastructure integration and UX. We are rebuilding
the foundation so future product development, maintenance and shipping are
simpler with AI assistance. Blank proved the minimum. Misebox is the maintained
consumer. Use the current design to guide downstream migration and consult Git
for earlier runtime, builders and removed surfaces.

## Read first

1. [AGENTS.md](../../AGENTS.md) for operating rules.
2. [FireUX Canon](../concepts/fireux.md) for settled architecture.
3. [Development checkpoint](2026-11-26-native-core-checkpoint.md) for actual
   state, verification, configuration, and the next proposed slice.
4. [Root README](../../README.md), [Core README](../../packages/core/fireux-core/README.md),
   then [Misebox Nuxt config](../../projects/misebox/misebox-app/nuxt.config.ts)
   and [Blank Nuxt config](../../projects/fireux/fireux-blank/nuxt.config.ts).
   For the next slice, read the App model, App Detail API and its SSR consumer
   linked from the checkpoint.

## Where to resume

Use the existing `codex/app-architecture-reset` worktree at
`/private/tmp/fireux-app-architecture-reset` in `fireuxlabs/fireux-mono`.
Verify branch, HEAD and status before editing. The checkpoint records the
clean baseline and verified implementation commit. Preserve any local
documentation edits and leave the original checkout untouched. The local
Misebox proof verified App and Ecosystem reads, Firebase connectivity and
Authentication. User and
AppUser are independent, with verified self reads, development-only creation
and explicit join, and a server-verified administrative read. The next
checkpoint is configuration ownership and metadata deduplication. Its
implementation is pending. Resolve standalone scope and trusted deployment
binding before changing the App contract.

Implement small verified slices only after confirming scope. Use native
Nuxt and Firebase and explicit package dependencies. Consult historical
source selectively. Use Firefox Developer Edition through FireUX Launcher
where available. Keep one development-only Copy Debug JSON button and identify
non-production data. Use isolated development targets for writes. Verify
both consuming Apps and exercise changed behavior. Record evidence and gaps in the checkpoint and
settled decisions in the canon. Follow AGENTS.md for authorization and keep
access and private data boundaries intact. For a chat without repository
access, paste a self-contained summary with the source paths for later use.
