# FireUX Canon

Status: established direction for the native reset. For implementation and
verification, see the [development checkpoint](../handoffs/2026-11-26-native-core-checkpoint.md).

## Purpose

We are investing in FireUX so Apps are easier to build, maintain, and ship.
Misebox is a proving ground for this investment. Nuxt owns application
infrastructure, Nuxt UI provides foundational interface components, and
Firebase provides backend services. FireUX extends those foundations with
Firebase integration, consistent entity architecture, organisational
relationships across Apps, and reusable user experiences.

Use native mechanisms and explicit dependencies. A FireUX abstraction earns
its place through a demonstrated responsibility. Eliminate unnecessary code
before relocating it. Git is the reference for historical implementations.
Historical consumers establish migration scope. They do not define the new
architecture. The module, builder, VueFire and runtime conventions described
in older maps apply to historical consumers outside the reset; they do not
describe the active Core spine.

## Organisation and identity

- **Project** is an organisational grouping of applications and source code.
- **Firebase project** is technical infrastructure.
- **Ecosystem** is a functional grouping of Apps that can share authentication,
  data and services.
- **App** is an individual application. Each FireUX App declares an identity
  and has a corresponding App document.

One App model has three classifications: `global` is the principal App of an
Ecosystem, `tenant` represents a business or organisation within an Ecosystem,
and `standalone` functions independently. Global and tenant Apps require an
Ecosystem. A standalone App can belong to one or operate outside one. App role
does not select a builder, inject modules, or grant authority.
`App.ecosystem_id` owns the membership relationship. Ecosystem records own
their own facts; App lists and counts derive from the App relationship.

Authentication establishes identity. User describes the person. AppUser is
that person's membership in one App. AppUser role, subscription and domain
grants each have separate authority. Server operations enforce permissions
independently of the UI.

## Configuration and acquisition

Configuration connects the App. Firestore describes the App. Nuxt renders the
App. Assign each fact a single authoritative owner.

- **Environment** supplies connection values, deployment-specific restrictions
  and credentials.
- **Native Nuxt configuration** declares the running App ID, explicit modules
  and layers, runtime configuration keys, and native settings.
- **The Firestore App document** owns App metadata: name, short name,
  description, contact information, branding and published asset references,
  role, status and Ecosystem relationship. The stored asset field remains
  `media`. Bundled assets belong to the consuming App.
- **Repository documentation** owns development context, product intent and
  working instructions.

Build-time asset requirements and trusted deployment restrictions may need
separate inputs. Derive or validate necessary copies and preserve existing
security boundaries. Acquire the authoritative App record through its
configured identity and Firebase target using native Nuxt SSR acquisition.
Reuse SSR-compatible acquired state where multiple components need it.
Add no replacement configuration or state framework.

## Active spine

Core is a native Nuxt layer. In Core, `app/` owns Vue presentation and
acquisition sections, `shared/` owns entity contracts, and `server/` owns
trusted operations and running-App Firebase connection code. Consuming Apps
own configuration and page composition. Domain access remains with the
owning domain. Preserve explicit public projections and exact server-side
authority checks.
