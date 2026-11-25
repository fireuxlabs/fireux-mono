# App

The [model](models/model.ts) owns App identity, Ecosystem relationship, role,
status, and branding. [Public document interpretation](utils/readApp.ts)
selects the fields readers may expose. The [Detail card](components/Detail/Card.vue)
receives an acquired record and performs no reads.

Blank runs on native Nuxt and its loopback Firebase plugin. It supplies the
configured App and Ecosystem IDs and owns the demo queries. Its App entity
imports need neither the Core module nor its layer.

The reset retains server handlers and their dependencies for authority,
database routing, public reads and asset contracts. Existing App shells,
dashboards and management routes still refer to deleted client code and
remain outside the verified reset baseline.

[Initialization](server/initialization/initialize.ts) requires an existing
Ecosystem, then atomically creates the App and first administrator in the
owning App database. A trusted developer entrypoint can first call the
[Ecosystem provisioner](../ecosystem/server/identity/provision.ts) for the
supported Main App bootstrap. Cross-database locators reconcile separately.
Keep exact relationship validation, retry safety, and developer authority.

[AppUser](records/app-user.ts) is one App-owned membership per App/User pair.
Explicit Join uses the existing [membership commands](server/membership/).
The App-owned document decides role and subscription. User-side locators
support discovery and confer no authorization. Account setup belongs to User.
