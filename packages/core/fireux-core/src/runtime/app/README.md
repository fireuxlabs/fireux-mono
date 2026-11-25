# App

The [model](../../shared/app/app.model.ts) owns App identity, Ecosystem relationship, role,
status, and branding. [Public document interpretation](../../server/app/read-app-document.ts)
selects the fields readers may expose. The [Detail card](../../app/components/App/Detail/Card.vue)
receives an acquired record and performs no reads.

Blank and Misebox opt into the [native Core layer](../../nuxt.config.ts).
Its two sections use Nuxt `useFetch` against the public App endpoints during
SSR. The shared card receives the acquired public App record directly. Blank's
prior native Firebase client proof is recoverable at `6beeefc50`.

The server routes supply the configured Ecosystem and Firestore database to
the App readers. The layer's Firebase Admin utility handles the running App's
loopback emulator connection independently of App record policy.

AppUser contracts and server helpers that still enforce authority in other
domains remain outside the public App read pipeline.
