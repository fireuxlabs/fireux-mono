<!-- docs/handoffs/2026-12-13-workspace-mvp-menu-checkpoint.md -->
# Workspace MVP Menu checkpoint

The [Menu MVP checkpoint](https://github.com/fireuxlabs/fireux-mono/commit/078a5e167f1ef7cc6bb09e120855a98a1d557bbe)
is on local and GitHub `main`. The working tree was clean after synchronisation.
This handoff follows that implementation checkpoint.

Start with [AGENTS.md](../../AGENTS.md), [the root README](../../README.md),
[task guidance](../ai/gpt-context.md), the [roadmap](../roadmaps/fireux-priorities.md)
and the owning [Kitchen instructions](../../packages/extensions/fireux-kitchens/AGENTS.md)
and [README](../../packages/extensions/fireux-kitchens/README.md).
The [Alpha 6 handoff](2026-12-11-alpha-6-zero-wombling.md) records the
pipeline-first decision. Its pending Task 4, Task 5 and Service list reflects
that date. Use the current roadmap and runtime for those outcomes.

## Verified reference experience

- Misebox Workspace acquired La Tap Berne for a returning account and
  provisioned and reacquired a private Kitchen for a new anonymous account.
  Kitchen editing is verified for name, description, currency and visibility.
- The guest Item journey verified creation, name and description edits,
  navigation and reload persistence. The guest Menu journey exercised creation,
  identity editing, placement add, reorder and removal, and price set and clear.
- In the signed-in Drinks draft, manual verification confirmed an unsaved
  price disappeared when its placement was removed and re-added. Codex then
  confirmed CHF 13.50 persisted after reload. The temporary Tortilla de Patata
  placement was removed and a second reload confirmed Drinks was empty again.
  Published Menus were untouched.
- The Codex built-in browser opens Misebox at `http://localhost:3001/`.
  It showed Guest. Use it for this session's browser verification and reuse
  its tab. Sign in manually when an authorised La Tap Berne check requires it.

## Decisions and open work

The current Misebox MVP is Core → Workspace entry → Kitchen → Items → Menus.
AppUser `myWorkspaces` supplies typed references and is the server-controlled
Workspace authority. Writes recheck exact membership transactionally.
Kitchen owns the Item catalogue. Menu owns its ordered Item placements and
optional placement prices. Collection acquires and creates. Detail acquires
and updates. Workspace provides Kitchen scope. Prefer native Nuxt and Vue,
VueFire for required live synchronisation, native discovery and declarative pages.

The [roadmap](../roadmaps/fireux-priorities.md#workspace-mvp-progress) still lists
Menus as pending. The [Misebox README](../../projects/misebox/misebox-app/README.md)
still describes read-only Menus, manager-authorised reads and paused editing.
The verified Workspace implementation supersedes these descriptions. The
roadmap's Task 2.3 trace describes the earlier, now retired User profile path.

Open items are the 50-Item catalogue limit, the difference between AppUser
reference projection and Kitchen's exact two-key reference validation,
unverified account switching, and the intermittent AppUser 500 pending
evidence. Production Rules, IAM, hosted verification and release gates remain
separate. Menu save feedback can be reviewed separately if requested.

## Next review

Start the next consistency slice at Core → Workspace after the Menu checkpoint.
Review up to five source files covering AppUser reference validation and
Workspace scope. Report evidence and the smallest proposed changes before editing.
Proposed order afterward is Kitchen, Item, then any remaining Menu or
cross-cutting naming and CRUD discrepancies. Check validation filenames and
ownership, wrappers and custom state. The Item limit is separate functionality.

Keep Services and Orders, publication and public delivery, themes, translations,
Team roles and advanced permissions, unrelated consumer alignment, data
migrations, production security and deployment outside this sweep. Protect
stored data and use the current reference workflow for focused verification.
