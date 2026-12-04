# Working in FireUX Mono

Start with the [root README](README.md), then open the owning package or App
README and inspect the source and real consumers for the task. Follow applicable
local instructions and consult only relevant task guidance and active
[handoffs](docs/handoffs/).

## Architecture-first rebuild

FireUX is deliberately rebuilding on the native Nuxt spine + FireUX entities.
Core owns the shared foundation and its own entities. The goal is to deliver
current product workflows with the smallest implementation that fits the
approved architecture. Historical code provides evidence about prior behavior
and consumers. User-approved decisions govern the rebuild.

Use the [entity-first runtime convention](docs/concepts/runtime-filesystem.md)
for active entity code with settled ownership. Keep Nuxt and Nitro entry points
in their native locations. Organize domain code by owner within each runtime
and put owned records under that entity's `records/`. Check retained consumers
before moving historical implementations.

Apply these priorities in order:

1. User-approved architectural intent.
2. Native Nuxt, Nuxt UI and Firebase mechanisms.
3. Current product requirements.
4. The smallest implementation that meets them.
5. Historical implementation where it still serves a current need.

When historical code conflicts with the approved architecture, first check
whether the workflow is needed now, whether its entity is in active
development, and whether the component has an independent responsibility.
Trace its actual consumers and check what the native framework already provides.
Retain or modernize historical code only for a current requirement or an
explicitly retained contract. Prefer removing an unnecessary dependency over
adding compatibility machinery for it.
When the right choice is unclear, present the options to retain, simplify,
stub or delete before introducing another abstraction.

- Prefer direct composition and update retained consumers directly during
  approved replacements. Require a demonstrated responsibility for each
  abstraction. Consider a compatibility adapter only for an explicitly
  retained external or persisted contract.
- Remove unnecessary historical machinery. Keep undeveloped entities small.
  Where a retained dependency requires a stub, make its availability explicit
  and avoid implying that the stub verifies access or acquires data.
- Use one authoritative reactive record per entity and authorization scope.
  Consumers derive presentation from that record, and successful mutations
  reconcile it. Selection identifies the entity.
- Preserve domain knowledge in Git and existing documentation. Protect
  persisted data, authorization, security and explicitly retained live
  workflows. Report conflicts before making changes that would affect them.

## Entity composables: approved rebuild direction (2026-12-04)

- Every entity has an owner-scoped `useEntity()` composable for its CRUD
  contract (create, read, update, delete, including collection reads where
  needed). Expose only operations appropriate and authorized for the entity;
  do not invent working operations or bypass trusted database boundaries.
- A Workspace entity can additionally have `useEntityWorkspace()`, such as
  `useProjectWorkspace()` or `useKitchenWorkspace()`. It consumes the entity
  composable; CRUD does not depend on the Workspace. Selection is identity,
  not a separate entity cache or a required third composable.
- Organize Workspace functionality by capability. A capability may manage a
  collection of records or provide a tool or workflow; not every capability
  is a collection. Delegate entity operations to their respective CRUD owner.
- The contract is logical, not a requirement to co-locate files. Entity
  composables may be contributed by different packages under their
  entity-first native spine according to ownership. Do not duplicate CRUD
  or require all composables to be in one physical directory.
- Default to these two entry points rather than separate per-operation,
  interface, selection or speculative helper composables. Do not create
  catch-all utility layers to relocate historical complexity. Discuss a
  genuinely necessary exception before establishing a new convention.
- This is a rebuild, not feature parity. Prefer the clean modular structure
  over restoring inactive historical features. Reintroduce functionality only
  for current requirements. Preserve data, security and explicitly retained
  live workflows; this instruction does not authorize deletion or migration.
- Keep new testing infrastructure at the monorepo root rather than inside
  entity source trees. Defer SEO work until the product is ready for its
  marketing phase; do not restore historical SEO machinery by default.

For Workspace-first development, follow
[Workspace instructions](packages/extensions/fireux-workspace/AGENTS.md).
For the Kitchen application of that pattern, follow
[Kitchen instructions](packages/extensions/fireux-kitchens/AGENTS.md).
These approved directions supersede older composable-splitting prescriptions
in historical guidance; broader documentation alignment and implementation
remain separate work.

## Native source conventions

- Keep pages declarative. Render the main experience component and select its
  named Nuxt layout with `definePageMeta`. Keep route-specific metadata with the
  route. Let the layout and entity components own structure and functionality.
- Use one page-content slot in a native layout. Compose Nuxt UI's own slots
  directly. A route parent needs a routing responsibility independent of the
  layout. Check real consumers before retaining a second Dashboard shell.
- Compare Project and Kitchen when changing entity mechanics. Project is the
  simple reference Workspace entity; Kitchen is the richer stress test.
  Collection and Detail acquire through the entity contract and render their
  records. Card and Pill present their inputs. Create and Edit invoke the
  entity's commands and reconcile acquired state on success.
- Require a demonstrated responsibility for each prop, slot, watcher, computed
  value, wrapper, stylesheet and fallback. Prefer deletion over relocation and
  Nuxt UI defaults over local styles. Keep retired runtime imports out of native
  code. Use source review and existing checks for objective rules.

See the [FireUX canon](docs/concepts/fireux.md#native-source-conventions) for
the ownership behind these rules.

## IDE source review

When asked to open source files in the IDE, add their repository-relative path
as a comment on line one. Use the file's comment syntax, keep one path comment
per file, and preserve required headers and formats that cannot accept comments.

## UI implementation

- Use Nuxt UI presentation defaults and shared semantic styles and tokens.
- Get explicit approval for each exact authored Tailwind adjustment, including
  utilities in templates, generated strings, `ui` overrides, styles and
  `@apply`. Existing utility use and Nuxt UI internals grant no exception.

## Mandatory Git rules

- Work on `main` in the one primary worktree.
- Create a branch or worktree only with explicit user permission.
- Follow this workflow and obtain approval before deviating from it.
- Use `pnpm gitsave` for authorized checkpoints. Git saved means committed
  locally and pushed to GitHub `main`.
- Verify that local HEAD and GitHub `main` match after saving.
- Report Git workflow problems immediately.
- Deployment requires separate, explicit authorization.

## Protect the workspace

- Check Git status before editing and preserve concurrent edits.
- Get explicit authorization before staging, committing, pushing, changing live
  data or performing destructive operations.
- Before changing Firestore writes, storage scope or Rules, read the applicable
  [mutation and release boundaries](docs/ai/firestore-mutations-context.md).
  Live operations require authority for the exact target. A migration requires
  a reviewed plan, retained preimages, verification and separate authority for
  copy and retirement. An audit grants no authority to change live resources.

## Prove the change

- Before implementation or structural edits, inspect the owner, real consumers
  and nearest working reference. State the intended scope and any deliberate
  difference from that reference. Prefer native Nuxt and Firebase mechanics.
  Reuse existing FireUX owners where their responsibilities satisfy the requirement.
- Check the actual consuming result against the FireUX pattern and the requested
  behavior. Preserve access, readiness, cleanup and stale-result safeguards.
  Use focused tests and type or build checks as appropriate. Inspect
  UI changes in the actual consumer at affected viewport sizes and exercise
  changed interactions. Report evidence and gaps before calling work complete.
- For docs, verify claims, links and anchors. Run `git diff --check` before
  completion. Keep current explanations beside their owners.

Use [shared working guidance](docs/ai/gpt-context.md) when the task crosses
owners or needs UI, verification or coordination conventions. The
[repository map](docs/concepts/fireux-mono.md) explains package relationships.
