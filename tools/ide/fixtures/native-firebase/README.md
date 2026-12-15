# Native Firebase foundation experiment

The seed, revocation and parity commands have been retired. The remaining
source records the isolated experiment and does not constitute a runnable suite.

This disposable Nuxt fixture uses Firebase App, Auth, Firestore, Vue, and Nuxt
directly. Core and production configuration are outside the fixture. All
credentials and records are synthetic under `demo-native-foundation`. The
server requires the fixture's exact emulator destinations.

## What to inspect

- [Client plugin](app/plugins/firebase.client.ts) initializes Firebase, chooses
  the configured named database, connects emulators, and observes Auth once.
- [Browser probe](app/components/NativeProbe.vue) uses one-time SDK reads and
  explicitly manages the two live subscriptions needed for this test. It
  clears the previous Kitchen synchronously and disposes the listener on a
  source change. The polling in this component is test orchestration.
- [Admin setup](server/utils/admin.ts) and the [rename command](server/api/rename.post.ts)
  use native Admin APIs. The command reads membership and grant in its write
  transaction. [Fixture Rules](firestore.rules) protect the browser path.
- [Public page](app/pages/index.vue) uses Nuxt SSR with a deliberately narrow
  [projection](server/api/public.get.ts).
- [Session page](app/pages/session.vue) resolves the incoming cookie through
  a [server endpoint](server/api/session.get.ts) and marks its response private
  and non-cacheable.
