<!-- packages/ecosystem/fireux-werkbox/docs/ai/werkbox-context.md -->
# Werkbox GPT Context

Updated: 2026-11-02
Ref: 4141961e7
Role: living context
Scope: Werkbox ecosystem and Apps

This is the scoped context entrypoint for work on Werkbox inside
`fireuxlabs/fireux-mono`. It inherits the root `AGENTS.md` and
`docs/ai/gpt-context.md`.

## Purpose and scope

Werkbox is the general hub for cleaning and other non-hospitality practical
work. Cleaning is a Werkbox domain/category, not a separate ecosystem. Misebox
continues to own hospitality work.

This scope covers the Werkbox ecosystem package, Werkbox project apps, and the
way shared work domains are composed into Werkbox. It does not transfer shared
Job, Place, Company, profile, or other reusable domain authority into the
ecosystem package.

[Richies](../../../../../projects/werkbox/richies-reinigung/nuxt.config.ts) uses
[the native Werkbox layer](../../nuxt.config.ts). Its phone and email links do
not provision a Workspace, write Job data or confer access to the main App.

## Refresh and authority

Before each Werkbox task:

1. Follow `AGENTS.md` through the owning App or package README.
2. Inspect `packages/ecosystem/fireux-werkbox`, the relevant app under
   `projects/werkbox/*`, and the owning extension packages for any shared
   domains in scope.
3. Consult the sections of this context and the concept maps that apply.
4. Use the nearest working sibling in the same family before proposing a
   Werkbox-specific shape. Misebox is the nearest global ecosystem/app sibling;
   tenant siblings depend on the surface being changed.
5. Run focused package or App typechecks and relevant source-owned tests after a
   change; broaden verification only when shared seams or registrations move.

Current source and executable tests are implementation truth. Concept
maps provide navigation. Deleted Cleanbox documentation, prior chat state, and
remembered implementations are not authority.

## Ownership boundaries

- `packages/ecosystem/fireux-werkbox` owns shared Werkbox identity, Firebase
  binding, configuration, and genuine cross-app ecosystem behavior.
- `projects/werkbox/*` owns app-specific composition, branding, content,
  routes, hosting configuration, and tenant presentation.
- Both Apps extend `fireux-werkbox/nuxt`. The native layer supplies Core and
  the private Cleanbox binding. Neither App enables sign-in, Jobs, Company
  or Place operations. Keep the Jobs review notice in
  `packages/extensions/fireux-jobs/src/runtime/content/swiss-legal-review.ts`
  and complete the review before enabling placements.
- The main App owns the photography, Cleaning guide and descriptive cards in
  `projects/werkbox/werkbox-app/app/components/Landing`. The shared
  `fireux-app` pricing components present plans and contact links. Verify
  the native routes and links separately from future hiring operations.
- Reusable work concepts remain in their owning extension packages. Job and
  category identifiers must stay product-neutral so a category can move to a
  different product without rewriting its underlying records.
- Cleaning is represented by a neutral category identifier such as
  `cleaning`; do not encode `cleanbox` or `werkbox` into reusable Job/category
  identity.
- The Cleaning landing page carries no Job query or application action.
  Keep hiring and application access in the owning domain if activated.
- Hospitality-specific composition remains under Misebox. Do not make Werkbox
  an umbrella for Kitchen/Menu behavior or move those authorities here.
- Future Werkbox Workspace surfaces should consume the shared Workspace–Entity family proved
  by the Project and Kitchen siblings. Work-domain packages retain their Entity
  data and actions; Werkbox Apps compose them and must not introduce a parallel
  Workspace selection, Team, landing, or Test system.
- The canonical logical Ecosystem id is `werkbox`. The ongoing migration still
  uses the existing Firebase project `cleanbox-f15bc`, named database
  `cleanbox`, stored Ecosystem id `cleanbox`, canonical Project id `werkbox`,
  and main App id `cleanbox-app`. Those physical and stored legacy identifiers
  must change only through the explicitly approved migration. Project Apps inherit
  that physical database binding from `fireux-werkbox`; they do not repeat it
  as an App-level `databaseId` override. Renaming, moving, or deleting remote
  resources requires an explicitly approved migration.
- Operational tooling resolves the identity database from that Firebase
  binding. The logical key `werkbox` is not a database ID; both current App and
  identity records use the existing named database `cleanbox`.
- Werkbox's current development Rules deliberately permit public CRUD. Existing
  package server APIs retain their checks, but direct Firestore access is not
  restricted by them. This is not a shipping policy.
- Werkbox owns its development Rules target manifest at
  `packages/ecosystem/fireux-werkbox/src/config/firebase/firestore.template.rules`
  and selects the shared Core open-development fragment. Adjacent domain Rules
  fragments are retained inactive policy, not current access protection. Follow
  `docs/ai/firestore-mutations-context.md` for backup, exact-target deployment
  verification and the required shipping-policy replacement. Verify targets, origins and runtime environments before release.

## Living context

Refresh this context when Werkbox ownership, App boundaries, shared authority
or Firebase bindings change. For alignment, identify the shared contract,
allowed differences, nearest working sibling and affected files.
