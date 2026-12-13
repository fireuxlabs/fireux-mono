<!-- docs/handoffs/2026-12-13-workspace-architecture-checkpoint.md -->
# Workspace architectural MVP — 13 December 2026

The shared Workspace architectural MVP is complete for Misebox Kitchen and
FireUX Platform Project. This checkpoint follows the [autonomous Kitchen MVP](https://github.com/fireuxlabs/fireux-mono/commit/22e9e062d6723d9bbebef6fc72c16c820e6e925a).
The [Menu handoff](2026-12-13-workspace-mvp-menu-checkpoint.md) records an
earlier baseline. Its task list and catalogue limit describe that point in time.
Use the [current roadmap](../roadmaps/fireux-priorities.md#current-checkpoint)
and [Workspace canon](../concepts/workspace.md) for current guidance.

## Completed alignment

- Both App layouts establish shared Auth and AppUser once and pass that
  context to their Entity provider. Each provider selects and acquires its
  Entity once for the sidebar and descendants and supplies domain links.
- Kitchen handles initial creation, cancellation, membership refresh and
  live acquisition independently of the editor. Project uses its existing
  protected Detail read with a reactive ID and no automatic creation.
- The shared Shell and Sidebar compose native Nuxt UI components. The Apps
  supply selected Entity pills and Misebox supplies Kitchen Settings.
  The old navigation slot and navbar Teleport have been removed.
- Both Apps route Overview to the same AppUser-only component. It can
  render while Entity acquisition is pending or no Entity is selected.

## Verification

- In the built-in browser, direct entry to Misebox Menus and Platform
  Ecosystems acquired the corresponding Entity. Verified desktop navigation
  at 1280px, shared Overview and reload, and the mobile sidebar at 390px.
  Both Entity pills returned to the correct Workspace Detail. Ecosystems
  remains intentionally empty.
- Isolated Vue fixtures exercised one AppUser and Entity acquisition setup
  per layout, reactive names and Project selection, Detail remounts,
  Kitchen creation without the editor, refresh and cancellation on UID change.
  These counts cover composable setup, not live network traffic.
- Both Overview routes passed idle, loading, empty, mixed reference and
  error fixtures without Entity providers. The fallback layout rendered
  Overview navigation, guest identity and page content without Entity scope.
- Verified native discovery, retired references and Git whitespace checks.
  App typechecks still fail with the same diagnostics as the earlier runs.
  Misebox has 20 in older Kitchen consumers, studies and docs. Platform has
  11 in standalone Project components. No new typecheck diagnostics appeared.
  VS Code separately reported unresolved Nuxt auto-imports in extension source.

## Outstanding boundaries

No human action remains for this architectural checkpoint. Account switching
is unverified end to end. The intermittent AppUser HTTP 500 has no established
cause. Interactive Workspace switching and richer reference presentation are
deferred. Standalone consumers and their diagnostics remain separate work.
Kitchen ownership policy, production Rules and IAM, hosted verification and
release tooling remain open. No deployment or access changes are included.
