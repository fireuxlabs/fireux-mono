# FireUX Canon

Status: established direction for the native rebuild. For current progress and
verification, see the [development checkpoint](../roadmaps/fireux-priorities.md#current-checkpoint).

## Purpose

FireUX is a pre-release, web-first framework for building and maintaining Apps.
Misebox is a proving ground. Develop Core outward through extensions, ecosystems
and Apps. Nuxt owns application infrastructure, Nuxt UI provides foundational
interface components, and Firebase provides backend services. FireUX extends
those foundations with Firebase integration, entity architecture, organisational
relationships across Apps, and reusable user experiences.

Use native mechanisms and explicit dependencies. A FireUX abstraction earns
its place through a demonstrated responsibility. Eliminate unnecessary code
before relocating it. Git is the reference for historical implementations.
Approved internal replacements update affected consumers and retire superseded
implementations within scope. Existing deployments are development previews.
Preserve explicitly retained workflows, authorization and persisted data.

## Organisation and identity

- **Project** is an entity managed through [Workspace](workspace.md). It belongs
  to a FireUX User and can exist independently of Apps and Ecosystems.
- **Firebase project** is technical infrastructure.
- **Ecosystem** is an organisational grouping of separate Apps that can share
  authentication, data and services.
- **App** is an individual application. Each FireUX App declares an identity
  and has a corresponding Firestore document at `apps/{appId}`. App IDs are
  explicitly assigned, stable, unique within `apps`, and kebab-case. App
  documents use these IDs instead of Firestore-generated IDs.

An App role describes how the App's product purpose relates to an
Ecosystem's established product pattern.

- **Global defines the pattern.** The Global App serves the wider purpose of
  its Ecosystem and establishes the product, shared capabilities and
  management experiences that other Apps can adopt.
- **Tenant follows the pattern.** A Tenant App adopts an established
  Ecosystem product. Branding, theme, domain, App identity, designated entity
  bindings, enabled capabilities and composition can vary while the App
  reuses the established entity and Workspace mechanisms. Tenant creation
  should primarily be configuration.
- **Standalone defines its own pattern.** A Standalone App sets its own
  product purpose and development direction. It can belong to an Ecosystem
  or operate independently. Building with FireUX Core is common to all roles.
  A FireUX Tenant adopts the FireUX application-development and management
  product pattern.

Global and Tenant Apps require Ecosystem membership. The App document owns
this administrative relationship. It uses `ecosystemId` in application
terminology and the single optional `ecosystem_id` field in storage.
A Standalone App without membership omits the stored field. Ecosystem records
own their own facts. App lists and counts derive from the App relationship.

Tenant and Standalone Apps can consume the same entity layers and authorized
Ecosystem data. An App can consume multiple entities and use Workspace
independently of its role. Deployment configuration selects Firebase
infrastructure and trusted scope. Entity bindings identify the records an App
uses. Server operations apply their own policies for data access and
management authority. App role itself grants no permissions. Any future
participation across Ecosystems is separate from administrative membership.

Authentication establishes identity and is available to every App role.
Public functionality can be available without sign-in. Core owns the optional
browser Firebase Auth session and the shared account experience. Consuming
Apps supply configuration, choose the provider and compose the experience.
Auth is a capability. User describes the person. AppUser is that person's membership in one App. AppUser role,
subscription and domain grants each have separate authority. Server operations enforce permissions
independently of the UI.

## Configuration and acquisition

Nuxt configuration assembles the App. Core connects it. Firestore describes
it. Nuxt renders it. Assign each fact a single authoritative owner.

- **Environment** supplies connection values, deployment-specific restrictions
  and credentials.
- **Native Nuxt configuration** uses `defineNuxtConfig` to declare the
  running App ID, explicit modules and layers, and App settings. Every role
  follows this pattern. Core supplies reusable runtime keys and trusted
  Firebase connection behavior. App-specific connection values come from
  the environment.
- **The Firestore App document** owns authoritative App identity and
  metadata, including name, short name, description, contact information,
  branding and published asset references, role, status and Ecosystem membership. The stored asset field remains
  `media`. Bundled assets belong to the consuming App.
- **Repository documentation** owns development context, product intent and
  working instructions.

Derive or validate any copies needed for build-time assets or trusted
deployment restrictions. A private deployment scope is a security setting
separate from the App document's stored Ecosystem membership. The server selects its own App by the configured
App ID and Firebase target. A deployment with an Ecosystem scope requires a
matching record. An Ecosystem-free deployment can read its own active,
valid standalone App with absent membership. Peer acquisition requires its
own configured Ecosystem scope. Both reads expose explicit public projections.
App reads omit malformed optional metadata and select only permitted public
links and media.

AppUser self-read and join use the verified caller and the configured App.
They apply the same active App, role and deployment scope rules as public
self-acquisition, including an unscoped standalone App with absent
membership. New membership creation also requires a User profile.

App, Ecosystem, User and AppUser describe their stored documents in
server-owned models. Document paths establish identity. Core has no common
audit stamp requirement. Historical stamps remain private. Operations own
runtime validation and project API responses. The entity’s `read.ts` owns
detail and collection acquisition. Other responsibilities use descriptive
filenames. Nitro infers the response types.
Views declare component props where presentation needs a direct input.

Use native Nuxt SSR to acquire the running App once and reuse the result
across its presentation. Add no replacement configuration or state framework.

The current native Core generally acquires records through Nitro and Firebase
Admin. Misebox's canonical KitchenItem opt-in proves reactive Firestore and
VueFire reads paired with trusted Nitro writes in a local owner-only emulator.
Choose browser or server access per operation. Direct browser reads require
an authorized Rules boundary and approval for the full stored document. Keep
trusted operations in Nitro.

The [Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
binds native browser and Admin SDKs to explicit runtime targets. The browser
binding initializes independently of Auth. The new Admin entry point is
emulator-scoped. Entity owners choose the transport and authorization for each
operation.

- Nuxt SSR renders the initial HTML and Nuxt hydrates it for interactivity.
- Browser Firebase Auth establishes identity and supplies an ID token.
- Browser requests to Nitro can carry that token for server verification and
  server-mediated Firestore operations.
- Direct browser Firestore access uses the Firebase Client SDK and has its
  own access and lifecycle requirements.

## Active spine

The FireUX spine is the **native Nuxt spine + FireUX entities**. Nuxt UI
provides the presentation foundation. FireUX adds domain concepts and reusable
experiences. Core is the foundational FireUX layer and defines App, Ecosystem,
User and the shared Item contract. Layouts, templates and environments such as
Workspace describe the user experience. Blank uses Core alone.
[Holzworm](../../projects/fireux/holzworm/README.md) adds Product for signed-out
catalogue reads.

[FireUX](../../projects/fireux/fireux-app/README.md) and
[Misebox](../../projects/misebox/misebox-app/README.md) compose the same five
Core experiences. They add Project and Kitchen respectively through their
native layers. See [Workspace](workspace.md).

Core provides an industry-independent [Item contract](../../packages/core/fireux-core/shared/Item/item.ts)
and reusable Item presentation. Entity layers define permitted Item kinds and
own identity, storage and authorization. A price's currency comes from commercial
context. The owning context is still open.

FireUX layers use native Nuxt discovery. Core's package root is its layer
root, with `nuxt.config.ts` beside `app/`, `server/`, and `shared/`. Apps
explicitly extend `fireux-core/layer`. Use native Nuxt and Nitro discovery for
components, composables, routes, and supported server utilities. Use native or
relative imports within a package. Reserve explicit package exports for
deliberate cross-package contracts. A component can participate in a Nuxt layer
without its own package export.

Within each runtime, organize native domain code by entity, then by
responsibility. Place owner-scoped record code below its owner in `records/`.
This deliberately supersedes the technical-role-first convention recorded in
[Alpha 30](../handoffs/alpha-30.md). Preserve native Nuxt and Nitro entry
points. Use the [runtime ownership map](runtime-filesystem.md) for the
reference implementation, discovery and the placement of shared contracts.

Native Nitro handlers use singular kebab-case entity namespaces.
Use `/api/{entity}/{responsibility}` for the trusted context and
`/api/{entity}/{id}/{responsibility}` when an operation supports a supplied ID.
The server resolves identity from trusted deployment configuration or verified
authentication when the URL omits the ID. Use GET for Detail and Collection
and POST for Create. The route convention grants no authority.

Where an entity supports creation, its `Create.vue` submits an explicit
authenticated POST to Nitro. The HTTP handler verifies the caller and invokes
the entity's `create.ts` operation. The operation owns input validation,
authorization, relationships and Firestore persistence. Return the permitted
entity fields so the owning Detail can display the result. A protected read
can report creation availability when it confirms absence. Diagnostics describe
the data source, while the POST verifies creation authority. Developer-facing
and customer-facing forms can use the same underlying operation when their
authorization allows it.

Create a directory when a real responsibility needs it. Core provides
`fireux-core/layer` for Nuxt assembly and `fireux-core/item` for the shared
Item type. The layer provides discovered components, shared imports, and
typed HTTP routes. Consuming Apps own
configuration and page composition. Domain access remains with the owning
domain. Preserve explicit public projections and exact server-side authority
checks.

## Native source conventions

A page renders its main experience component and selects the native layout
with `definePageMeta`. This applies to Default, Workspace and Docs. Route
metadata can declare an identity source when the URL establishes one. A
route parent needs a separate routing responsibility. A layout frames the
experience with one default page-content slot and composes Nuxt UI's slots
where the interface needs them. See [Workspace](workspace.md) for the layout
and Dashboard boundaries.

Project is the simple Workspace reference. Kitchen is the richer reference.
They share mechanics where their domain responsibilities match.

| Source family | Responsibility |
| --- | --- |
| `useEntity()` | Own the persisted entity's authorized CRUD contract, including scoped collection reads where needed |
| `useEntityWorkspace()` | Consume entity operations and compose the Workspace's capabilities |
| Collection and Detail | Render records acquired through the entity contract |
| Card and Pill | Present supplied data |
| Create and Edit | Invoke the entity command and use its established reconciliation |

Selection carries identity. Remember it when the experience needs to, with
account isolation. Misebox remembers Kitchen selection with
`useKitchenSelection()` and supplies explicit IDs to the Entity. Add a
selection helper when the consuming experience needs remembered identity.

An Entity can expose owned Record operations as lazy capabilities without a
standalone public Record composable. Kitchen exposes Items through
`useKitchen({ id }).capabilities.items`. Its Workspace reuses that capability.
Implementation stays under the owning Entity's Record spine. KitchenItem
reuses Core Item fields. Core Item is a shared contract with no independent
persistence. Workspace capabilities can also compose tools, configuration
and workflows. See the [scoped Workspace instructions](../../packages/extensions/fireux-workspace/AGENTS.md).

Keep composition direct. Each additional prop, slot, watcher, computed value,
wrapper, stylesheet or fallback needs a demonstrated responsibility. Prefer
native presentation defaults and remove retired machinery from native source.
