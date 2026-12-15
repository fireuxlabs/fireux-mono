<!-- docs/concepts/fireux.md -->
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
Prove the replacement through the reference pipeline, then align affected
consumers and retire superseded implementations in scope. Historical code
and existing consumers provide evidence for alignment. Existing deployments
are development previews.
Downstream consumers may remain temporarily unaligned. Record their actual
status for a later alignment slice. Preserve authorization and persisted data.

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
Public functionality can be available without sign-in. Core supplies Firebase
Auth and VueFire plus the shared account experience. Consuming Apps provide
deployment settings, choose the sign-in provider and compose the experience.
Auth is a Core system. [AppUser](entities.md#identity-plus-membership) owns
App-specific membership. Server operations enforce
permissions independently of the UI.

## Configuration and acquisition

Nuxt configuration assembles the App. Core connects it. Firestore describes
it. Nuxt renders it. Assign each fact a single authoritative owner.

- **Consuming Apps** declare deployment settings, the running App ID, modules
  and layers in native Nuxt configuration. Environment overrides apply to
  declared settings. Credentials remain private.
- **FireUX Core** owns Firebase integration and target validation.
- **The Firestore App document** supplies the status, role and Ecosystem
  membership used by App admission. Bundled assets belong to the consuming App.
- **Repository documentation** owns development context, product intent and
  working instructions.

Derive or validate any copies needed for build-time assets or trusted
deployment restrictions. A private deployment scope is a security setting
separate from the App document's stored Ecosystem membership. The server selects its own App by the configured
App ID and Firebase target. A deployment with an Ecosystem scope requires a
matching record. An Ecosystem-free deployment can admit an active standalone
App with absent membership.

AppUser uses the verified caller and configured App. The same active App,
role and deployment scope checks apply to membership acquisition and
creation. The verified UID identifies the caller.

AppUser describes its stored document in a server-owned model.
Document paths establish identity. Operations own runtime validation and
project API responses. Nitro infers response types.

Choose browser or Nitro access per operation. Direct browser reads require
an authorized Rules boundary and approval for the full stored document.
Trusted operations belong in Nitro. The
[Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
owns the two explicit SDK bindings.

- Nuxt SSR renders the initial HTML and Nuxt hydrates it for interactivity.
- Browser Firebase Auth establishes identity and supplies an ID token.
- Browser requests to Nitro can carry that token for server verification and
  server-mediated Firestore operations.
- Direct browser Firestore access uses the Firebase Client SDK and has its
  own access and lifecycle requirements.

## Active spine

The FireUX spine is the **native Nuxt spine + FireUX entities**. Nuxt UI
provides the presentation foundation. FireUX adds domain concepts and reusable
experiences. Core supplies Firebase connectivity, Auth, App admission,
AppUser and the shared Item contract. Layouts, templates and environments such as
Workspace describe the user experience. Blank uses Core alone.
[Holzworm](../../projects/fireux/holzworm/README.md) adds Product for signed-out
catalogue reads.

[FireUX](../../projects/fireux/fireux-app/README.md) and
[Misebox](../../projects/misebox/misebox-app/README.md) share the Core identity pipeline. They add Project and Kitchen respectively through their
native layers. See [Workspace](workspace.md).

Core provides an industry-independent [Item contract](../../packages/core/fireux-core/entities/Item/shared/item.ts)
and reusable Item presentation. Entity layers define permitted Item kinds and
own identity, storage and authorization. A price's currency comes from commercial
context. The owning context is still open.

Apps explicitly extend `fireux-core/layer`. Core's `entities/` spine
groups domain implementation by owner alongside the native Nuxt and Nitro
entry points. The [runtime ownership map](runtime-filesystem.md) defines
record placement, discovery and cross-package contracts.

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

| Source family | Responsibility |
| --- | --- |
| Entity or Record model | Define the owned fields. The Firestore path supplies the document ID. |
| Server operations | Use the same filenames for every Entity and Record. Add only implemented operations (`create.ts`, `read.ts`, `update.ts`, `delete.ts`). Keep native Nitro entry points in their discovery locations. Complex operations may compose owner-local functions under the operation name (for example, Menu `update/`). Keep transaction coordination in the CRUD file. Simple operations stay in one file. |
| Input validation | Validate inline for a single operation. Use owner-local `input.ts` when operations such as Create and Update share validation. |
| Collection and Detail | Acquire through the Entity or Record contract. Use independent acquisition where callers need it. |
| Entity or Record composables | Own acquisition, mutations and reconciliation of acquired data. Use native Nuxt acquisition by default and VueFire where live synchronisation is required. |
| Workspace composables | Provide context and scope. Pair entity-specific entry orchestration with the Entity's own operations when the Workspace supports it. |
| Card and Pill | Present supplied data. |
| Create and Edit | Invoke the owning operation and report its result. |

Workspace owns the working environment. The selected entity owns the work
performed within it. The App composes both. Follow the [Workspace convention](workspace.md#context-and-capabilities)
for shared Auth and AppUser context, Entity providers and capability navigation.
Records remain under their owning Entity regardless of
route hierarchy. When creation establishes a stored relationship, write the
record and relationship atomically. Recheck authority in write transactions.
See the [scoped Workspace instructions](../../packages/extensions/fireux-workspace/AGENTS.md).

Keep composition direct. Each additional prop, slot, watcher, computed value,
wrapper, stylesheet or fallback needs a demonstrated responsibility. Prefer
native presentation defaults and remove retired machinery from native source.
