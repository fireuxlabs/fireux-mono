# Runtime package contract

Updated: 2026-12-06
Ref: 2d514ec23
Role: map, not canon

## Registration steps

1. Expose the owned native layer or module through the package manifest.
2. Compose required owners in the consuming App's Nuxt configuration.
3. Keep components and Nitro routes in the appropriate native runtime
   directories. Verify generated discovery in the affected App where needed.
4. Preserve existing registrations that still serve maintained consumers.

See [Native source placement](runtime-filesystem.md) and
[App configuration](app-config.md). For retained runtimes, follow the
registered module and actual consuming Apps. The
[Core layer README](../../packages/core/fireux-core/README.md) describes the
current native entry point.
