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
this administrative relationship. The [naming convention](#naming)
uses `ecosystemId` throughout. The current App storage contract still uses
the single optional field `ecosystem_id` pending migration.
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
own identity, storage and authorization. Currency comes from the commercial
context. [Kitchen supplies it for Menu prices](family-menu.md#item-offer-denomination).

Native Core consumers explicitly extend `fireux-core/layer`. Core's `entities/` spine
groups domain implementation by owner alongside the native Nuxt and Nitro
entry points. The [runtime ownership map](runtime-filesystem.md) defines
record placement, discovery and cross-package contracts.

## Native source conventions

Colocate behaviour with its [domain owner](entities.md#working-vocabulary).
Entities and Records share the same implementation vocabulary. Vary it only
for demonstrated responsibilities or lifecycle needs. The [runtime map](runtime-filesystem.md)
owns placement, filenames and discovery. Add only what the experience needs.
Avoid compulsory files, empty directories, generic CRUD frameworks and factories.

### Naming

Use the same names across FireUX-owned TypeScript, API payloads and
Firestore documents throughout the repository. Apply these conventions
to new contracts and fields.

- Use camelCase for properties, functions and composables, such as
  `sectionId`, `createMenu()` and `useKitchenMenu()`. Keep the same field
  name in storage and in code. Avoid mapping fields solely to change case.
- Use PascalCase for types and Vue component filenames. Name a type for
  one value and its array property in the plural, as in `items: MenuItem[]`.
- Use plural camelCase for Firestore collection names, such as `menuItems`.
  Embedded arrays remain embedded. Preserve document IDs.
- Use lowercase CRUD filenames such as `update.ts` and kebab-case for
  literal URL segments such as `/api/app-user`. Keep dynamic IDs intact.
- Preserve external formats where required and translate at the integration
  boundary.

Existing storage names remain authoritative until the owning domain
migrates them. Coordinate readers, writers, queries, indexes, Rules and
tests with the [approved data migration](../ai/firestore-mutations-context.md).
A change in meaning, such as defining what counts as published, needs its
own review.

### Client acquisition

Give each owner requiring client acquisition one principal public composable.
Establishing scope performs no read. Invoke Collection and Detail independently
during setup. Neither acquires the other.

Name the owner contract after its domain and append `Collection` or `Detail`
to the acquisition. Use `.data` for the acquired records. Compose directly
when only one acquisition is needed, as Core does for the current membership.

```ts
const appUserDetail = useAppUser().detail()
```

Project, Kitchen, Kitchen Item and Menu implement independent acquisitions:

```ts
const project = useProject()
const projectCollection = project.collection()
const projectDetail = project.detail(projectId)

const kitchenDetail = useKitchen().detail(kitchenId)

const item = useKitchenItem(kitchenId)
const itemCollection = item.collection()
const itemDetail = item.detail(itemId)

const menu = useKitchenMenu(kitchenId)
const menuCollection = menu.collection()
const menuDetail = menu.detail(menuId)
```

Acquire once at the nearest common consumer of each authorised scope.
Keep identities reactive, release subscriptions, cancel obsolete work and
reject stale results on account or scope changes. Coordinate mutations and
reconcile acquired data through the owner. Split internals for complexity
without empty operations or forwarding wrappers. [Workspace](workspace.md#context-and-capabilities)
provides environment, selection and navigation independently of CRUD.

### Trusted operations

Use only implemented `server/create.ts`, `read.ts`, `update.ts` and `delete.ts`
under the owner. Keep single-operation validation inline when simple and
shared input validation in `server/input.ts`. Trusted domain operations own
business behaviour, validation, authority and persistence. Keep transaction
coordination in the operation, recheck authority inside writes and establish
new records and required relationships atomically. Complex operations may
delegate to owner-local files such as [Menu update/](../../packages/extensions/fireux-kitchens/entities/Menu/server/update/).
Name distinct projections, provisioning and workflows for their purpose.

### Nitro routes

Nitro owns HTTP entry points. Address ordinary CRUD by resource. GET reads
a collection or one resource, POST creates, PATCH updates and DELETE removes
when supported. This replaces ordinary `/collection`, `/detail`, `/create`
and `/update` suffixes. See the [target route tree](runtime-filesystem.md#resource-routes).

Resolve implicit identity from trusted deployment context or verified Auth,
as for AppUser. Validate supplied IDs within their authorised scope. Preserve
distinct endpoints for Workspace provisioning, public customer
projections and specialised domain commands. Route shape grants no access.
Authorised VueFire reads remain appropriate for live data.

### Presentation

Apps compose thin declarative pages and layouts. Domain components own
experiences. Follow the [component vocabulary](runtime-filesystem.md#domain-component-surfaces)
and [page convention](workspace.md#app-experiences-and-page-structure).
