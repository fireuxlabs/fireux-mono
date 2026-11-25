# App

The [model](models/model.ts) owns App identity, Ecosystem relationship, role,
status, and branding. [Public document interpretation](utils/readApp.ts)
selects the fields readers may expose. The [Detail card](components/Detail/Card.vue)
receives an acquired record and performs no reads.

Blank runs on native Nuxt and its loopback Firebase plugin. It supplies the
configured App and Ecosystem IDs and owns the demo queries. Its App entity
imports need neither the Core module nor its layer.

The reset exposes two public GET endpoints through Blank's native Nuxt server.
They use an explicit disposable project and database, and apply the App public
field allowlist. App status, provisioning, editing, asset sync and membership
entry points were removed in this checkpoint.

AppUser contracts and server helpers that still enforce authority in other
domains remain outside the public App read pipeline.
