# FireUX Layout Architecture continuity

## Checkpoint and authority

Application source baseline: [`3e68fda4a`](https://github.com/fireuxlabs/fireux-mono/commit/3e68fda4abac050bbddaf31c7ade02417880f290).
At transfer, the primary checkout of `fireuxlabs/fireux-mono` was clean on
`main` and matched GitHub. Expect a documentation-only handoff commit after
this baseline. Keep one branch and one worktree. FireUX Main (3) leads
architecture discussion. Codex verifies source and implements approved
decisions. Deployment and live data operations require separate approval.

The FireUX spine is **Core + Entities**. Workspace is a management environment.
This supersedes the three-part formulation in Alpha 27 and the previous Codex
handoff. Project and Kitchen are entities managed through Workspace. The
canon's “Active spine” is compatible with this correction, but “Organisation
and identity” still describes Project as a developer-managed Workspace. The
older Spine map still references builder composition and points at now-native
Misebox. Treat those builder patterns as historical. This transfer records the
discrepancies without revising the canon or implementation.

Native Nuxt, Nuxt UI and Firebase remain foundational. Use technical role
first, then entity or record family, then specialized context as needed.
Recover useful historical functionality and reasoning through source evidence.

## Layout state and decisions

- FireUX and Misebox roots already use neutral `UApp → NuxtLayout → NuxtPage`.
  Native `app/layouts/` selects the shell. Shells own their chrome where
  applicable. `app/components/Layouts/<Layout>/index.vue` owns reusable
  structure and a default slot. Parent pages use nested `NuxtPage` for child
  routes. A standalone App only needs the shells it uses; a mixed App may use
  different shells for public, Workspace and Docs routes.
- Core owns [LayoutsDefault](../../packages/core/fireux-core/app/components/Layouts/Default/index.vue).
  It is opt-in and Core registers no default fallback adapter.
- Workspace owns [LayoutsWorkspace](../../packages/extensions/fireux-workspace/app/components/Layouts/Workspace/index.vue).
  Its [native adapter](../../packages/extensions/fireux-workspace/app/layouts/workspace.vue)
  serves Misebox home and native Bären. The [Misebox Workspace parent](../../projects/misebox/misebox-app/app/pages/workspace.vue),
  [direct Kitchen parent](../../projects/misebox/misebox-app/app/pages/kitchens/%5Bid%5D.vue)
  and [Project parent](../../projects/fireux/fireux-app/app/pages/projects/%5Bid%5D.vue)
  compose the component directly with `layout: false`. The selected Kitchen
  parent owns live selection, title, navigation and actions. Before changing
  its shell selection, agree how those inputs would reach a root-selected
  adapter without duplicate reads, selection state or frames.
- Docs owns [LayoutsDocs](../../packages/extensions/fireux-docs/app/components/Layouts/Docs/index.vue).
  The [native Library adapter at the checkpoint](https://github.com/fireuxlabs/fireux-mono/blob/3e68fda4abac050bbddaf31c7ade02417880f290/packages/extensions/fireux-docs/library/app/layouts/library.vue)
  supplies navigation. The [Library layer](../../packages/extensions/fireux-docs/library/nuxt.config.ts)
  removes its docs routes from production. The [historical Docs runtime](../../packages/extensions/fireux-docs/src/runtime/layouts/docs.vue)
  already uses the name `docs`. Verify registration and consumers before
  renaming the native adapter. The Library is a set of component studies.
- Pending for discussion: Workspace `links` → `navigation`, native
  `library` → `docs`, and when to introduce App-owned Default or move selected
  Workspace routes to native layout selection. Keep Tenant and bespoke App
  layouts deferred. No universal interface or custom registration.
- The isolated Nuxt 4.6.1 `(public).vue` route-group experiment served flat
  URLs but did not wrap children in the parent and warned of a route-name
  collision at root. Ordinary nested route parents work.
- Nuxt UI template evidence: [Dashboard](https://github.com/nuxt-ui-templates/dashboard/tree/main/app)
  puts the sidebar in the shell and page controls in page panels.
  [Docs](https://github.com/nuxt-ui-templates/docs/tree/main/app) separates
  section navigation and article TOC, with global chrome for its docs-only App.
  [SaaS](https://github.com/nuxt-ui-templates/saas/tree/main/app) is the closest
  mixed-App reference, with a neutral entry and distinct public and Auth shells.

## Implementation evidence and scope

`482b519f3` introduced shared Workspace composition, `7b760644f` nested the
Misebox routes, `56c75cc37` verified the native component naming, and
`3e68fda4a` aligned all three families. FireUX and Misebox type checks,
production builds, lint and route checks passed at the last source checkpoint.
The dev studies render actual layouts side by side and are excluded from
production. The authenticated Misebox review exercised La Tap Overview,
Menus, Items, Tortilla detail, reload, Services and switching to Bären and back.
Authenticated Project review remains outstanding. The handoff did not rerun
browser or build verification.

### Layout alignment follow-up

The native Workspace frame and adapter now accept `navigation`. FireUX and
Misebox select the native `docs` layout for Library pages. Library remains the
name of the component studies, and the historical Docs runtime and the
development-only route policy remain in place.

FireUX, Misebox, and native Bären passed type checks. The FireUX and Misebox
production builds passed, and the checked Library routes returned 404 in
both production builds. Chrome checks covered FireUX desktop and Misebox
mobile study navigation, plus the signed-out Misebox nested Workspace.
Focused lint, local documentation links, and `git diff --check` passed.

The **authenticated Misebox Kitchen switch journey remains outstanding for
this checkpoint**. The earlier authenticated review is evidence for its own
source checkpoint. Rerun selection, switching between authorized Kitchens,
reload, and nested Overview, Menus, Items, Item detail and Services before
claiming authenticated verification for this alignment. Authenticated Project
review is also outstanding.

FireUX Main (3) will review the
[Nuxt UI template catalogue research](../audits/2026-12-02-nuxt-ui-template-catalogue.md)
before Directory design begins. Find My SEO is parked as a possible future
Directory, Portfolio and Workspace consumer.

### Misebox wordmark follow-up

Misebox supplies Core's App wordmark through the Workspace sidebar's
`brand` slot. Desktop and mobile review covered both colour modes and
the projected App name fallback. Authenticated emulator checks covered
switching between two Kitchens on Menus, reloading with the selection
retained, and switching back on Services. The wordmark stayed independent
of the selected Kitchen. **Authenticated switching and reload against
live Kitchen records remain outstanding.**

**Separate Item detail issue.** In the authenticated emulator preview,
clicking a row from `/workspace/items` opened `/workspace/items/item` and
displayed “Item not found.” Reloading that same page displayed the Item.
The protected detail endpoint for the exact Kitchen and Item returned 200.
The cause is unverified. Reproduce client navigation separately when
returning to Items. No Item code changed in the wordmark slice.

### Misebox sidebar follow-up

The landing and selected Kitchen Workspace share Overview, Menus with Items
under it, and Services. These are the native destinations available in this
checkpoint. The Kitchen chooser or switcher sits in the sidebar footer above
Account. The signed-in Firefox review followed the landing links on desktop
and opened Items from the mobile drawer. Live Kitchen switching and reload
remain outstanding. The [approved recovery sequence](../audits/2026-11-30-misebox-workspace-direction.md#approved-recovery-sequence)
records the implementation order and the independent Menu Hosting offering.

Preserve `/workspace` and its nested routes, account-scoped Kitchen selection,
and direct `/kitchens/[id]/…` access. Selection, read access and mutation
authority are separate. No live writes or layout changes are part of transfer.
Misebox remains bottom-up through Items, Menus, Services and Orders. Kitchen
operator authority and migration remain separate decisions. The ordered
MenuItem projection and its public detail boundary are in the
[Item and Menu handoff](2026-12-01-item-menu-walking-mode.md).
Trace and Giraffe findings stay available for product decisions in the
[Workspace direction](../audits/2026-11-30-misebox-workspace-direction.md).

## Reading order and conversation references

1. Read [AGENTS.md](../../AGENTS.md), [README](../../README.md) and relevant
   [shared guidance](../ai/gpt-context.md). Verify the repository, GitHub main,
   branch, worktree, HEAD and status before acting.
2. Read the [FireUX canon](../concepts/fireux.md), [Workspace convention](../concepts/workspace.md)
   and the owning package and App READMEs. Inspect the linked source above.
3. Read [Alpha 27](2026-11-30-alpha-27-final-continuity-audit.md),
   [28](alpha-28.md), [29](alpha-29.md) and [30](alpha-30.md) for historical
   reasoning. The [repository layout audit](../audits/2026-12-01-fireux-repository-layout-audit.md)
   is a dated inventory. Check live source for current registration.
4. Source Codex conversation: [FireUX — Architecture Reset](codex://threads/01a2153d-2bb5-79e2-b1dc-a479e5dc13c6).
   Search for “FireUX continuity handoff for conversation 3” and the later
   “Codex — FireUX context refresh”. The source chat remains unarchived.
   Architecture discussions: [Define layout architecture](https://chatgpt.com/c/6b0fe5e2-f1e8-83ed-a030-41272ef8bece),
   [Alpha2](https://chatgpt.com/c/6b078295-6cb0-83ed-90ee-3ba5cb279965),
   [Alpha Old](https://chatgpt.com/c/6b039d14-f148-83eb-9d9e-7cafdc190e7d).
   Use these only for details absent from source or repository handoffs.

## Successor bootstrap

> Work on Layout Architecture in the existing primary fireux-mono checkout
> on main. Prefix responses with “Codex (Layout Architecture):”. Read this
> handoff and its canonical reading order. FireUX Main (3) leads architecture
> discussion. The spine is Core + Entities, with Workspace as a management
> environment. The application source baseline is 3e68fda4a plus the
> documentation-only continuity commit. Verify the actual checkpoint and
> working tree. Explain the three system families, neutral app.vue and native
> selection, nested Workspace composition, Docs production boundary, the
> failed route-group experiment, superseded decisions and the precise next
> decision. Preserve the working Misebox Workspace. Your first response is
> a read-only continuity check. Stop for approval before implementation.
