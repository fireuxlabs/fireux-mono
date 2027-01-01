<!-- docs/concepts/fireux.md -->
# FireUX Canon

## Purpose

FireUX is a web-first composition of Nuxt, Nuxt UI, Vue, Firebase and VueFire.
Prefer native mechanisms, then composition. Extend only for a demonstrated need.
These conventions guide development. Check the owner’s source for current behaviour.

## Zero wombling

Keep the provider understandable on its own. Three pressures add complexity
without proving a current need.

- **Historical** — Carrying superseded behaviour into a new contract.
- **Current** — Letting a particular consumer dictate the provider’s design.
- **Future** — Building for requirements that have yet to arise.

[Prove one path, then align the retained consumers](../../AGENTS.md#rebuild-core-outward).
Moving unnecessary work into a different file leaves it in the system.
Judge a file or abstraction by the responsibility it earns, without size quotas.

## Organisation and identity

- Core verifies identity and [App admission](../../packages/core/fireux-core/entities/App/server/read.ts).
  One App may manage several Entity types. Each trusted route specifies its type.
- [AppUser](../../packages/core/fireux-core/README.md#auth-and-appuser) owns participation
  in the admitted App for a verified UID.
  Core validates the typed references and checks Entity access. On authorised
  creation it attaches the reference in the Entity’s transaction.
- [Workspace](workspace.md) selects and composes accessible Entities.
  Entry reads existing participation only.
  Each Workspace Entity owns its reference type, collection, document, response fields,
  capabilities and commands.
- A Project is a domain Entity independent of Apps and Ecosystems.
  A Firebase project supplies infrastructure.

An Ecosystem groups Apps. Global Apps define its product pattern and Tenant Apps
adopt it. Both require Ecosystem membership. Standalone Apps define their own pattern
and may belong to an Ecosystem. App role and selection grant no permissions.

## Configuration and acquisition

Apps declare layers, deployment settings and stable kebab-case App IDs in Nuxt.
Core connects Firebase and validates the target. The server resolves its configured
App against `apps/{appId}`, checking status, role and required Ecosystem scope.
Private deployment restrictions are separate from stored membership.
An unscoped Standalone App may omit Ecosystem membership. Preserve the stored
`ecosystem_id` until an approved migration.

## Active spine

Nuxt supplies runtime and discovery. Core supplies shared contracts and Firebase
integration. Extensions own domain behaviour, ecosystems compose capabilities
and Apps compose experiences. Use native auto-imports where Nuxt discovers
components and composables, otherwise import explicitly.

Core authentication is a shared implementation. Collection and Detail naming
is a shared convention that domains can follow independently. Workspace is an
optional reusable capability. Kitchen owns the domain-specific implementation
of Item validation.

## AI

Across all Ecosystems, design every capability to be AI-ready. Use AI in
each tool where it adds value. Keep capabilities and tools independently
usable. Readiness alone requires no AI implementation, placeholder or agent.

Use [FireUX AI](../../packages/extensions/fireux-ai/README.md) for shared execution,
provider communication and provider-specific behaviour. Avoid duplicating
provider implementations. Keep knowledge alongside its owner.

- **Domain AI** supplies domain knowledge.
- **Capability AI** supplies capability-specific knowledge and semantics.
- **Tool AI** defines task instructions and expected output.

Compose only the context the task needs. These responsibilities can share
one AI call.

Use deterministic code wherever it reliably solves the task. AI may interpret
input or propose actions. [Trusted operations](#trusted-operations) retain
validation, authorisation, calculations, persistence and execution of mutations.

## Native source conventions

Place independently managed [Entities](entities.md#working-vocabulary) side by side
in the owning package. Keep embedded models with their owner. Parent scope and
access remain explicit in domain operations.
Follow the [runtime map](runtime-filesystem.md) for placement and discovery.
An Entity owns its fundamental properties. Capabilities own their configuration,
interpretation, validation and behaviour without requiring separate files or
composables. Entity reads may include embedded capability configuration.

### Naming

Use camelCase for new properties, functions, composables and plural Firestore
collections. Use PascalCase for types and Vue components, lowercase CRUD filenames
and kebab-case literal URL segments. Keep names consistent across code, API and
storage. Preserve IDs, external formats and existing storage contracts until
[coordinated migration](../ai/firestore-mutations-context.md) covers readers,
writers, queries, indexes, Rules and tests.

### Model-driven file organisation

For Entities and capabilities, start each server operation in one
file. Structured properties suggest where to split. Extract behaviour only
when it has a distinct responsibility.

Move a split operation into a directory of the same name. For example,
`update/index.ts` replaces `update.ts`. Name extracted files for the exact
model property they handle (`sections.ts`) or for the operation when it
spans properties or governs a lifecycle (`publication.ts`).

Keep simple mutation contracts with the model. Give substantial mutation
contracts their own file.

### Server acquisition

For ordinary reads use `readEntityCollection()` and `readEntityDetail()`,
substituting the domain name. Prefer native Firestore operations
within authorised scope. Create only the files and operations the domain needs.

Creation establishes valid documents. Updates preserve integrity. Input operations
validate incoming changes. Readers return safe, authorised results. Introduce
projections only for a demonstrated need. Name specialised operations explicitly.

### Client acquisition

Workspace selects the first matching reference. Each domain composes
its Entity Detail and loads capability records on demand. Share results within the authorised
scope and reconcile changes through the owner. Release subscriptions, cancel
obsolete work and reject stale results when the account or scope changes.
Direct browser reads require Rules authorisation and approval for the full document.

### Trusted operations

Trusted operations validate the actor, target and input, enforce domain policy
and own persistence. Recheck authority inside write transactions. Create records
and required relationships atomically. Public projections expose approved fields only.

### Nitro routes

Nitro owns [resource routes](runtime-filesystem.md#resource-routes). Use GET for
reads, POST for creation, PATCH for updates and DELETE for supported removals.
Derive implicit identity from trusted
deployment context or verified Auth. Validate supplied IDs within that scope.

### Presentation

Keep pages declarative. Apps own routes, links, product messaging and
entrance-specific presentation. Compose the same authorised capability
across entrances. Navigation grouping changes neither ownership nor access.
Give each component a coherent responsibility. Let children own local operations
and interactions. Avoid routing internal state
through parents via chains of props, callbacks, events or `v-model` bindings.
Reuse editors, forms and workflows where their responsibilities match.
Keep acquisition and mutations with their owners and domain interpretation
out of presentation. Follow the repository’s [composition and styling rules](../../AGENTS.md#composition-and-presentation).

Use the following roles where needed. They do not require separate components.

- Pages own content. Layouts own shared presentation.
- Collection requests and lists records through the domain reader.
- Card presents one record. Card, Collection or Page may own navigation.
- Detail presents the selected record.
- Editors own drafts, Save and Cancel. Trusted commands validate and persist changes.
