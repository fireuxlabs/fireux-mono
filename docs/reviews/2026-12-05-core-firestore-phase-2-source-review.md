# Core Firestore Phase 2 source review

Published 2026-12-05 for G and the developer. The original source and test evidence were captured on December 4. G completed source review and accepted the follow-up results. The developer approved Phase 2 and authorized the Git save. Phase 3 requires separate authorization.

At publication, local and GitHub main were both at `cbcc0ca62`. That commit adds only the [December 5 walking-mode handoff](../handoffs/2026-12-05-alpha-4-walking-mode.md). The 23-file Phase 2 and continuity diff below still matches the original review capture against `f0c559865`. This document is the sole addition in the review commit.

The [Core README](../../packages/core/fireux-core/README.md) describes the implemented contract. The [roadmap](../roadmaps/fireux-priorities.md#current-checkpoint) tracks current status. The patch below preserves the original local changes presented to G.

## December 5 follow-up to G's source review

G accepted the native SDK design and requested three focused checks.
The following results supplement the original source capture below.

| Check | Observed result |
| --- | --- |
| Explicit `(default)` | Browser and Nitro returned the `(default)` marker from the same document path. |
| Alternate named database | Browser and Nitro returned the distinct `foundation-alt` marker. Both positive runs were repeated with the supported single Rules entry. |
| Malformed database ID | With `invalid/database` on both bindings, the browser initialization reported `Invalid Firestore browser database target` and the Nitro route returned HTTP 503 from Core target validation. |
| Other invalid Admin targets | Local built Nitro returned HTTP 503 for an empty database ID, mismatched demo project and non-loopback host. |
| Retained FireUX Auth | Chrome opened the existing Google popup through `provideAuth(options, name)`, completed sign-in with a fictitious emulator identity and displayed the signed-in name and protected profile and membership states. Sign-out restored the sign-in button and cleared that state. |
| Browser and Admin environment boundary | The local production build refused browser emulator initialization. The same built Nitro server returned HTTP 200 and the `foundation-alt` marker with the private demo and loopback target explicitly set. |

Keep this environment distinction. The private Admin binding supports local
verification of built Nitro with a matching demo project, a valid explicit
database ID and a loopback Firestore emulator host. The new binding has no
live path. The browser emulator remains a development-only opt-in.
The existing User and AppUser provisioning guards separately require Nuxt
development and the provisioning database. The Core runtime source and SDK
interfaces reviewed by G required no changes.

The [fixture README](../../tools/ide/fixtures/core-firestore/README.md#routing-checks)
records the marker seed and runtime overrides. The browser fixture and
[Nitro marker route](../../tools/ide/fixtures/core-firestore/server/api/routing-probe.get.ts)
read the same fixed path. Browser results came from Chrome and Nitro results
from requests to the loopback fixture. FireUX ran with
`pnpm --dir projects/fireux/fireux-app exec nuxt dev --dotenv env.defaults --host 127.0.0.1 --port 18757 --strictPort`
and the App's documented `demo-fireux-projects` emulator. The fixture passed
`pnpm exec nuxt typecheck tools/ide/fixtures/core-firestore` and
`pnpm exec nuxt build tools/ide/fixtures/core-firestore`. The built server ran
locally from the fixture's `.output/server/index.mjs` with
`NODE_ENV=production` and loopback Nitro and emulator bindings.

The first attempt to declare three database entries in the Firebase CLI
config disabled Rules loading in the installed CLI. The invalid-update check
caught it. The fixture keeps one Rules entry and seeds the additional named
database directly. An early CRUD rerun also reported a failed create read.
Its cause was not independently isolated. The final fixture waits for the
first VueFire record before issuing the independent server-backed read.
The final run passed client and Admin CRUD, native synchronization, invalid
payload denial, signed-out denial and cross-account denial. The build
reported ineffective dynamic imports where the fixture also uses static
Firebase or VueFire imports. It completed successfully.

These runs used disposable emulators. G accepted the results and reported
no blocking findings. The developer approved the checkpoint after this
verification.

## Checkpoint at capture

```markdown
## Current checkpoint

Phase 1 was approved and saved at `f0c559865`. Phase 2 was authorized and
implemented in the primary `main` worktree. The foundation diff is local and
awaits source review, developer approval and an authorized Git save.

**Alpha 4 starts with the Phase 2 source review.** Read [AGENTS.md](../../AGENTS.md)
for operating authority, the [FireUX Canon](../concepts/fireux.md) for approved
architecture, and the [Core README](../../packages/core/fireux-core/README.md#firestore-foundation)
for the contract and source links. Review the browser binding, Auth integration,
Nitro Admin target and [disposable proof](../../tools/ide/fixtures/core-firestore/README.md).
Codex supplies exact source and verification evidence. The developer establishes
Alpha 4, reviews the design and authorizes the Git save and subsequent scope.

The local proof covered native client CRUD and collection reads, named-database
Admin CRUD through an authenticated Nitro handler, VueFire synchronization,
and signed-out and cross-account denial. The fixture and Blank, FireUX,
Misebox, and Bären Native passed Nuxt typechecks. Live browser access
remains unverified.

### Historical context

- [Alpha 30](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/alpha-30.md) and the
  [Layout Architecture handoff](../handoffs/2026-12-02-layout-architecture-continuity.md)
  record an earlier technical-role-first source convention. The
  [current runtime map](../concepts/runtime-filesystem.md) places domain code
  by entity inside native runtime boundaries. Workspace is the management
  environment for an entity. Native named layouts own the surrounding frame.
- The December 4 [Firestore](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md)
  and [Entity and Workspace](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-walking-to-working-entity-workspace.md)
  handoffs record the original pause and proposals. The developer subsequently
  authorized Phase 2. The Core README and worktree establish the implemented
  SDK contract. The previous KitchenItem experiment is evidence for that
  earlier implementation.
```

## Git status at capture

```text
git rev-parse HEAD origin/main
f0c559865d76432f7e53e877064d3f0c0659699b
f0c559865d76432f7e53e877064d3f0c0659699b

git worktree list --porcelain
worktree <primary local fireux-mono checkout>
HEAD f0c559865d76432f7e53e877064d3f0c0659699b
branch refs/heads/main


git status -sb --untracked-files=all
## main...origin/main
 M README.md
 M docs/ai/firestore-mutations-context.md
 M docs/ai/gpt-context.md
 M docs/concepts/fireux.md
 M docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md
 M docs/roadmaps/fireux-priorities.md
 M packages/core/fireux-core/README.md
 M packages/core/fireux-core/app/composables/useAuth.ts
 M packages/core/fireux-core/nuxt.config.ts
 M packages/core/fireux-core/server/utils/firebase-admin.ts
 M packages/core/fireux-core/server/utils/require-firebase-user.ts
?? packages/core/fireux-core/app/composables/useDatabaseClient.ts
?? packages/core/fireux-core/app/utils/firebase-client.ts
?? packages/core/fireux-core/shared/firebase-target.ts
?? tools/ide/fixtures/core-firestore/README.md
?? tools/ide/fixtures/core-firestore/app/app.vue
?? tools/ide/fixtures/core-firestore/app/components/ProbeRecord.client.vue
?? tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
?? tools/ide/fixtures/core-firestore/firebase.json
?? tools/ide/fixtures/core-firestore/firestore.rules
?? tools/ide/fixtures/core-firestore/nuxt.config.ts
?? tools/ide/fixtures/core-firestore/package.json
?? tools/ide/fixtures/core-firestore/server/api/rename-probe.post.ts

git diff --cached --name-only returned no paths.
The local origin/main tracking ref equals HEAD. This was not a fresh fetch.
Combined patch includes 23 files.
Combined patch SHA-256: c54bd97a064a7a3019b8965683e4b5739828aaf10b46c933f0703d29d18392f4
Read-only checks passed: git diff --check <base> and git apply --reverse --check
on the combined patch, including untracked files.
```

## Implemented signatures and authority

```text
useDatabaseClient(): import("firebase/firestore").Firestore
useDatabaseServer(event: H3Event): import("firebase-admin/firestore").Firestore

Browser useDatabaseClient() reads runtimeConfig.public.firebaseClient.
Public keys: environment, projectId, databaseId, apiKey, appId, authDomain,
firestoreEmulatorHost, emulatorUrl. The environment is either emulator or live.
Emulator mode requires Nuxt dev, a demo project and a loopback Firestore host.
Live mode requires a non-demo project and empty emulator settings. The binding
initializes the named Firebase app and Firestore before any Auth requirement.
An opted-in provideAuth() shares that app. provideAuth(options, name) still
uses the caller's browser options and Firebase app name. Demo Auth requires
its own matching loopback Auth emulator URL. Browser Firebase config is public.

Nitro useDatabaseServer(event) requires the configured demo project to match
the private emulatorProjectId and FIRESTORE_EMULATOR_HOST to be loopback.
Private configuration selects the project and explicit database, including
(default) when explicitly supplied. Existing getRuntimeFirebase(event) still
provides { app, db, emulator } and retains the development-only ADC live-read
gate. The new Admin entry point is intentionally emulator-only. It grants
no caller-level authority. The fixture Nitro handler verifies the caller
through requireFirebaseUser(event) and derives the document path from the UID.

The contract consists of native SDK instances. Browser examples are addDoc
(or an explicitly authorized chosen-ID write), getDoc/getDocs, updateDoc and
deleteDoc. Admin examples are collection.add or ref.create, ref.get or a query
get, ref.update and ref.delete. A browser setDoc is an upsert unless the
entity's Rules and write pattern establish create-only behavior. VueFire
consumes native references. No generic privileged routes are added to Core.
```

## Executed emulator commands and observed results

```text
Recorded from the implementation turn. The emulators ran locally on disposable
data. No emulator or App process was started again to assemble this bundle.

From tools/ide/fixtures/core-firestore:
  JAVA_HOME=/opt/homebrew/opt/openjdk PATH=/opt/homebrew/opt/openjdk/bin:$PATH CI=1 firebase emulators:start --only auth,firestore --project demo-fireux-foundation

From repository root:
  FIRESTORE_EMULATOR_HOST=127.0.0.1:18754 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:19098 pnpm exec nuxt dev tools/ide/fixtures/core-firestore --host 127.0.0.1 --port 18755

Headless Chrome:
  probe_dir=$(mktemp -d /tmp/fireux-core-chrome.XXXXXX)
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-first-run --disable-background-networking --no-default-browser-check --user-data-dir="$probe_dir" --remote-debugging-port=18756 about:blank
  node /tmp/fireux-core-cdp.mjs http://127.0.0.1:18755/ 18756

Final browser output, exit 0:
PASS
Auth and Firestore share a Firebase app
SDK reuses the database connection
Client create and read
Client collection read
Rules reject invalid updates
Rules reject invalid creates
Nitro rejects missing identity
Nitro verifies identity and completes Admin CRUD
VueFire receives the Nitro update
Rules reject signed-out reads
Rules reject cross-account reads
Rules reject cross-account collection reads
Rules reject cross-account updates
Rules reject cross-account deletes
Rules reject cross-account creates
VueFire shows only the current account
Client delete and live removal

Nuxt typechecks, all exit 0, from repository root:
  pnpm exec nuxt typecheck tools/ide/fixtures/core-firestore
  pnpm --dir projects/fireux/fireux-blank exec nuxt typecheck
  pnpm --dir projects/fireux/fireux-app exec nuxt typecheck
  pnpm --dir projects/misebox/misebox-app exec nuxt typecheck
  pnpm --dir projects/misebox/baeren-ringgenberg/native exec nuxt typecheck

git diff --check and focused documentation link checks passed. Chrome, Nuxt
and the two emulators were stopped after verification.
```

## Failed attempts, proof limits and review questions

- The initial sandboxed Nuxt process could not bind its loopback port. The
  authorized local process started successfully. The default java launcher
  did not locate a JDK. Using the installed Homebrew OpenJDK started Firebase.
- The first browser run reported FAIL Error: Client create and read while
  Vite was discovering Firebase and VueFire dependencies. The failure's
  precise cause was not independently isolated. Fixture prebundling and per-run
  synthetic accounts allowed repeated passing runs, including the final run.
- The new Admin binding is deliberately emulator-only. There is no live
  browser or Admin behavior proof, Rules deployment, live data operation,
  or production build in these Phase 2 results. Both SDKs were exercised
  on the single named foundation database. Default database selection,
  wrong-target rejection, and alternate database routing were not exercised
  end to end.
- Account isolation evidence covers a sign-out followed by signing in as a
  distinct user, account-keyed VueFire state, server-backed reads and direct
  cross-account write denial. It does not cover offline cache behavior,
  expiring or revoked tokens, or a direct account switch without sign-out.
- Retained Apps passed typechecks. Their legacy Auth journeys and deployed
  consumers were not rerun in the browser during Phase 2. The Admin binding
  now validates demo project format and more narrowly validates database IDs.
- Review decisions: native SDK instances rather than custom CRUD wrappers,
  explicit opt-in browser live configuration, and emulator-only Admin
  persistence for Phase 2. Chosen-ID browser create-only semantics remain an
  entity responsibility. The separate Firebase Auth and Firestore emulator
  host checks establish loopback targets. The fixture pins exact ports.

## Complete combined worktree patch against f0c559865

````diff
diff --git a/README.md b/README.md
index 1542467fe1a78cc0c54681cecbb438c11f64f7df..04ddb244fb8856615b1d7f437645b713bc074101 100644
--- a/README.md
+++ b/README.md
@@ -19,10 +19,9 @@ The native Core reset is active in Blank, Holzworm, Misebox, FireUX and the
 uses the native Kitchen and Workspace layers. Core provides
 public App and Ecosystem reads through Firebase Admin and protected User and AppUser
 operations. Start with the [FireUX Canon](docs/concepts/fireux.md) and the
-[development checkpoint](docs/handoffs/2026-11-26-native-core-checkpoint.md)
-for reset work. The package and App listings include historical consumers.
-Use the [working sequence](docs/roadmaps/fireux-priorities.md#working-sequence)
-for approved phase order and the owning README for implemented capabilities.
+[current checkpoint](docs/roadmaps/fireux-priorities.md#current-checkpoint)
+for rebuild work. The package and App listings include historical consumers.
+Use the owning README and source for implemented capabilities.
 
 | Name          | Purpose                                      | Documentation                                 |
 | ------------- | -------------------------------------------- | --------------------------------------------- |
diff --git a/docs/ai/firestore-mutations-context.md b/docs/ai/firestore-mutations-context.md
index 0f96ae4f28aea5610157470ba24c8843314a6e32..a6b98a36e3e85ef60262e5d392fe6e5635165bd6 100644
--- a/docs/ai/firestore-mutations-context.md
+++ b/docs/ai/firestore-mutations-context.md
@@ -48,6 +48,12 @@ it must not replace Delete or be hidden inside a primitive.
 
 ## Authority
 
+The native [Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
+resolves runtime targets and returns SDK instances. Its Admin entry point is
+emulator-scoped. A connection gives the entity owner access to native
+operations. The entity owner still verifies the exact authority for each
+trusted command and scopes browser operations to the applicable Rules.
+
 The retained mutation types define three lanes: Client, Server, and MCP/Skill,
 with Create, Update, and Delete verbs. Client primitives remain implemented.
 Server commands use `runGuardedServerTransaction`; the consumed single-record
diff --git a/docs/ai/gpt-context.md b/docs/ai/gpt-context.md
index b840568255721f7d64210508d4261f9cf1dccb86..043e44126e67e597791fa65dcdd5d7504816e4f7 100644
--- a/docs/ai/gpt-context.md
+++ b/docs/ai/gpt-context.md
@@ -36,9 +36,8 @@ validation and data integrity in place from the start.
 Identity, membership, subscription and resource access are separate facts.
 Public projections omit protected data. Named server commands verify the
 actor and exact target independently of client Firestore Security Rules.
-Use native Firebase and VueFire for authorized reactive acquisition. The
-independent Core database foundation is a separate implementation phase.
-See the [Firestore handoff](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md).
+Use the [Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
+for native SDK bindings and VueFire for authorized reactive acquisition.
 Use the [mutation context](firestore-mutations-context.md) and the owning App's
 release policy for Firestore work. Open development Rules apply only to their
 approved scope. Stored data, authored Rules and deployed Rules require separate
diff --git a/docs/concepts/fireux.md b/docs/concepts/fireux.md
index ede9075b455ef1290ff793d9838e87379c8587b5..3d38ac81eb24eeb1bdd6ef61447fb25e0a1af4fb 100644
--- a/docs/concepts/fireux.md
+++ b/docs/concepts/fireux.md
@@ -1,7 +1,7 @@
 # FireUX Canon
 
-Status: established direction for the native reset. For implementation and
-verification, see the [development checkpoint](../handoffs/2026-11-26-native-core-checkpoint.md).
+Status: established direction for the native rebuild. For current progress and
+verification, see the [development checkpoint](../roadmaps/fireux-priorities.md#current-checkpoint).
 
 ## Purpose
 
@@ -122,9 +122,11 @@ Choose browser or server access per operation. Direct browser reads require
 an authorized Rules boundary and approval for the full stored document. Keep
 trusted operations in Nitro.
 
-The [Firestore foundation handoff](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md)
-records the proposed independent Core client and server interfaces. Their
-signatures and implementation remain a later phase.
+The [Core Firestore foundation](../../packages/core/fireux-core/README.md#firestore-foundation)
+binds native browser and Admin SDKs to explicit runtime targets. The browser
+binding initializes independently of Auth. The new Admin entry point is
+emulator-scoped. Entity owners choose the transport and authorization for each
+operation.
 
 - Nuxt SSR renders the initial HTML and Nuxt hydrates it for interactivity.
 - Browser Firebase Auth establishes identity and supplies an ID token.
diff --git a/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md b/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md
index 1c34243155439c708279cf01089ace7697612342..a4e318ea9012b5e25071af954f265ba8d40ff9e6 100644
--- a/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md
+++ b/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md
@@ -36,6 +36,8 @@ First establish configuration, initialization, Firestore implementation and data
 
 KitchenItem trial already demonstrated reactive detail/collection reads with VueFire and trusted Nitro writes, including cross-tab updates and account switching, in a local owner-only emulator. Production authorization parity, raw-document visibility and data migration remain unresolved; the experiment is not shipping proof.
 
+The developer subsequently authorized Phase 2. The [Core foundation](../../packages/core/fireux-core/README.md#firestore-foundation) now exposes native SDK instances, with an emulator-scoped Admin entry point. The independent [browser and Nitro fixture](../../tools/ide/fixtures/core-firestore/README.md) exercised CRUD, VueFire updates, and account isolation on the named `foundation` emulator database. Entity migration and deployment require separate authorization.
+
 ## 4. Entity Spine Audit — subsequent job
 
 One native Nuxt spine per package/layer, not a miniature Nuxt application inside every entity. Entity-specific components/composables/utilities belong under app/Entity; trusted server functionality under package-level server/; shared models under shared/. Keep native Nuxt/Nitro entry points in their conventional locations. Owned records belong to their entity family.
diff --git a/docs/roadmaps/fireux-priorities.md b/docs/roadmaps/fireux-priorities.md
index 9a01116e0a854af16ea313c902249cbfa224975d..d34ffbe71aea51b50effbae27cfd0bb78b434946 100644
--- a/docs/roadmaps/fireux-priorities.md
+++ b/docs/roadmaps/fireux-priorities.md
@@ -3,23 +3,58 @@
 Updated: 2026-12-04
 Role: current work and decisions
 
+## Current checkpoint
+
+Phase 1 was approved and saved at `f0c559865`. Phase 2 was authorized and
+implemented in the primary `main` worktree. The foundation diff is local and
+awaits source review, developer approval and an authorized Git save.
+
+**Alpha 4 starts with the Phase 2 source review.** Read [AGENTS.md](../../AGENTS.md)
+for operating authority, the [FireUX Canon](../concepts/fireux.md) for approved
+architecture, and the [Core README](../../packages/core/fireux-core/README.md#firestore-foundation)
+for the contract and source links. Review the browser binding, Auth integration,
+Nitro Admin target and [disposable proof](../../tools/ide/fixtures/core-firestore/README.md).
+Codex supplies exact source and verification evidence. The developer establishes
+Alpha 4, reviews the design and authorizes the Git save and subsequent scope.
+
+The local proof covered native client CRUD and collection reads, named-database
+Admin CRUD through an authenticated Nitro handler, VueFire synchronization,
+and signed-out and cross-account denial. The fixture and Blank, FireUX,
+Misebox, and Bären Native passed Nuxt typechecks. Live browser access
+remains unverified.
+
+### Historical context
+
+- [Alpha 30](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/alpha-30.md) and the
+  [Layout Architecture handoff](../handoffs/2026-12-02-layout-architecture-continuity.md)
+  record an earlier technical-role-first source convention. The
+  [current runtime map](../concepts/runtime-filesystem.md) places domain code
+  by entity inside native runtime boundaries. Workspace is the management
+  environment for an entity. Native named layouts own the surrounding frame.
+- The December 4 [Firestore](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md)
+  and [Entity and Workspace](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-walking-to-working-entity-workspace.md)
+  handoffs record the original pause and proposals. The developer subsequently
+  authorized Phase 2. The Core README and worktree establish the implemented
+  SDK contract. The previous KitchenItem experiment is evidence for that
+  earlier implementation.
+
 ## Working sequence
 
 1. **Context.** Align developer and agent instructions, repository guidance
-   and canon. The developer reports the human-side context updates complete.
-   The repository documentation is ready for approval.
-2. **Foundation.** Establish the independent Core Firestore client and server
-   database contracts, CRUD and native reactivity on disposable emulator data.
-   The proposed interface names and the existing KitchenItem proof are recorded
-   in the [Firestore handoff](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md).
+   and canon. Complete at the checkpoint above.
+2. **Foundation.** Establish and verify native Firestore bindings before
+   moving entity consumers. Source review is the current step.
 3. **Entity spine.** Audit active consumers, cull obsolete implementations in
    scope, and develop App, Ecosystem, User and AppUser.
 4. **Workspace.** Develop Project and ProjectWorkspace as the simple reference,
    then Kitchen, KitchenWorkspace and KitchenItem as the richer reference.
-5. **Misebox.** Resume capability-by-capability walking-mode development.
-   SEO stays deferred until marketing.
+5. **Misebox.** Resume the approved bottom-up sequence of Items, Menus,
+   Services and Orders. Keep Menu Hosting and assisted Menu Express distinct.
+   The [Misebox Workspace decisions](../audits/2026-11-30-misebox-workspace-direction.md#product-decisions)
+   and [Menu and Orders boundary](../concepts/menu-ordering.md) preserve
+   product scope. SEO stays deferred until marketing.
 
-Phase 2 is paused until the developer explicitly authorizes implementation.
+Entity spine implementation requires separate developer authorization.
 The [Workspace handoff](https://github.com/fireuxlabs/fireux-mono/blob/2d514ec231f3897f3d79c996d48b47ff6b54cd12/docs/handoffs/2026-12-04-walking-to-working-entity-workspace.md)
 preserves the discussion and audit evidence that led to this sequence.
 
diff --git a/packages/core/fireux-core/README.md b/packages/core/fireux-core/README.md
index 63f7c301ebb0c9f02cbbd7d00748bdc9797a2e0a..3730e1a74cf66069abc720d7bff757c21fd04eef 100644
--- a/packages/core/fireux-core/README.md
+++ b/packages/core/fireux-core/README.md
@@ -9,14 +9,11 @@ Consuming Apps own Nuxt assembly, page composition, and styling. Deployment
 configuration supplies Firebase targets and credentials. App, Ecosystem, and
 extension owners define their product behavior and domain authorization.
 Core provides an opt-in Firebase browser session and account experience.
-Apps supply browser Auth configuration, choose the provider and compose the
-account experience where needed.
+Apps supply browser Firebase configuration, choose the Auth provider and
+compose the account experience where needed.
 
 See the [FireUX canon](../../../docs/concepts/fireux.md) for project-wide
-principles. This README documents the implemented native layer. The
-[Firestore foundation proposal](../../../docs/handoffs/2026-12-04-development-context-and-firestore-architecture.md)
-describes an independent Core client and server database contract for a later
-phase. The proposed entity CRUD entry points are also migration targets.
+principles. This README documents the implemented native layer.
 
 ## Default layout component
 
@@ -62,6 +59,47 @@ private Firebase target with `NUXT_FIREBASE_PROJECT_ID` and
 See the [Firebase Admin connection](server/utils/firebase-admin.ts) for target
 validation.
 
+## Firestore foundation
+
+Entity owners acquire a native Firestore instance from
+[`useDatabaseClient()`](app/composables/useDatabaseClient.ts) in browser
+setup or [`useDatabaseServer(event)`](server/utils/firebase-admin.ts) in
+Nitro. The SDK supplies references, snapshots, transactions and CRUD.
+Use `addDoc` / `collection.add` for generated IDs, `getDoc` / `ref.get` to
+read, `updateDoc` / `ref.update` to update, and `deleteDoc` / `ref.delete`
+to delete. For a chosen ID, Admin supports `ref.create`. A browser
+chosen-ID create must establish its create-only behavior through the
+entity's Rules and write pattern. Entity owners also define paths, data
+validation, and any collection query.
+
+The browser binding is opt-in. Configure `runtimeConfig.public.firebaseClient`
+or its `NUXT_PUBLIC_FIREBASE_CLIENT_*` overrides:
+
+| Key | Value |
+| --- | --- |
+| `environment` | `emulator` in Nuxt development, or `live` for a real project. |
+| `projectId`, `apiKey` | Explicit Firebase browser project and API key. Use a `demo-*` project for the emulator. |
+| `databaseId` | An explicit named database ID or `(default)`. |
+| `appId`, `authDomain` | Firebase browser App options for the selected deployment and Auth provider. |
+| `firestoreEmulatorHost` | Loopback `127.0.0.1:<port>` in emulator mode. Leave empty in live mode. |
+| `emulatorUrl` | Optional loopback `http://127.0.0.1:<port>` Auth emulator URL. Required when using Auth in emulator mode. Leave empty in live mode. |
+
+Firestore can initialize before Auth. Call `provideAuth()` without arguments
+to opt the account session into the same Firebase App. The two-argument
+`provideAuth(options, name)` form continues to supply existing Apps' Auth
+configuration. Pass client document and query references directly to VueFire.
+Scope each protected binding and its rendered record to the current account
+and entity identity. Direct browser access requires Rules that permit the
+operation and the full document visibility it entails.
+
+The new Admin contract currently requires the explicitly configured demo
+emulator with the private target above. Protected callers use named Nitro
+handlers that verify the caller and enforce domain policy before using
+Admin. Existing Nitro reads continue through `getRuntimeFirebase(event)`
+with their current live-read gate. See the
+[disposable Core proof](../../../tools/ide/fixtures/core-firestore/README.md)
+for exercised behavior.
+
 ## Directory ownership
 
 Organize by **runtime → entity → responsibility** and keep framework entry
@@ -120,8 +158,8 @@ App Detail and AppWordmark share `useAppDetail()`. Ecosystem Detail uses
 development inspection.
 
 An App can call `provideAuth` in a common parent and render
-`AuthDetail`, `UserDetail` and `AppUserDetail` as siblings. Core initializes
-Firebase in the browser and owns readiness, authenticated identity, sign-in
+`AuthDetail`, `UserDetail` and `AppUserDetail` as siblings. Core owns browser
+Auth readiness, authenticated identity, sign-in
 and sign-out. Protected reads acquire ID tokens directly from the Firebase user. The client-only [Auth Detail](app/components/Auth/Detail.client.vue)
 presents the account and actions using the consuming App's sign-in label and
 native Firebase `AuthProvider`. Auth is a capability and has no persisted entity model.
diff --git a/packages/core/fireux-core/app/composables/useAuth.ts b/packages/core/fireux-core/app/composables/useAuth.ts
index 38daf779a05466778e1708012cea295345936b75..e79c03cc269995ecb424c73fd3a577e9a24aa65f 100644
--- a/packages/core/fireux-core/app/composables/useAuth.ts
+++ b/packages/core/fireux-core/app/composables/useAuth.ts
@@ -20,13 +20,13 @@ export function useAuth() {
   return inject(sessionKey, undefined)
 }
 
-export function provideAuth(
-  {
-    emulatorUrl,
-    ...firebase
-  }: FirebaseOptions & { projectId: string; emulatorUrl: string },
-  name: string
-) {
+type FirebaseAuthOptions = FirebaseOptions & { projectId: string; emulatorUrl: string }
+
+export function provideAuth(): FirebaseAuthSession
+export function provideAuth(config: FirebaseAuthOptions, name: string): FirebaseAuthSession
+export function provideAuth(config?: FirebaseAuthOptions, name?: string) {
+  const options = config ?? useRuntimeConfig().public.firebaseClient
+  const { emulatorUrl, ...firebase } = options
   const user = shallowRef<User | null>(null)
   const ready = ref(false)
   const busy = ref(false)
@@ -54,14 +54,18 @@ export function provideAuth(
         throw new Error('Auth emulator is required for the demo project')
       }
 
-      const [apps, authSdk] = await Promise.all([
+      const [{ initializeApp }, { getFirebaseClientApp }, authSdk] = await Promise.all([
         import('firebase/app'),
+        import('../utils/firebase-client'),
         import('firebase/auth'),
       ])
       if (stopped) return
 
+      const app = 'environment' in options
+        ? getFirebaseClientApp(options)
+        : initializeApp(firebase, name)
       sdk = authSdk
-      auth = sdk.getAuth(apps.initializeApp(firebase, name))
+      auth = sdk.getAuth(app)
       if (emulator && !auth.emulatorConfig)
         sdk.connectAuthEmulator(auth, emulator.origin)
       unsubscribe = sdk.onAuthStateChanged(auth, (currentUser) => {
diff --git a/packages/core/fireux-core/nuxt.config.ts b/packages/core/fireux-core/nuxt.config.ts
index 0436a67ce8de35c0715b7fa37f17686e4c2b7fb6..50944e8ddbac2d03f2fe3a6862bb1c258c6bb969 100644
--- a/packages/core/fireux-core/nuxt.config.ts
+++ b/packages/core/fireux-core/nuxt.config.ts
@@ -24,6 +24,16 @@ export default defineNuxtConfig({
       ecosystemId: '',
     },
     public: {
+      firebaseClient: {
+        projectId: '',
+        databaseId: '',
+        apiKey: '',
+        appId: '',
+        authDomain: '',
+        firestoreEmulatorHost: '',
+        emulatorUrl: '',
+        environment: '',
+      },
       fireux: {
         appId: '',
       },
diff --git a/packages/core/fireux-core/server/utils/firebase-admin.ts b/packages/core/fireux-core/server/utils/firebase-admin.ts
index f0279bddac98a7132598de553f31ff913443fcd3..273c71de90b4f045f7b62e5d3b67cbedbcc1c061 100644
--- a/packages/core/fireux-core/server/utils/firebase-admin.ts
+++ b/packages/core/fireux-core/server/utils/firebase-admin.ts
@@ -1,6 +1,7 @@
 import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
 import { getFirestore } from 'firebase-admin/firestore'
 import { createError, setResponseHeader, type H3Event } from 'h3'
+import { isFirebaseProjectId, isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'
 
 export function isProvisioningTarget(event: H3Event) {
   const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
@@ -8,16 +9,15 @@ export function isProvisioningTarget(event: H3Event) {
     projectId === emulatorProjectId && databaseId === 'user-provisioning'
 }
 
-export function getRuntimeFirebase(event: H3Event) {
+function resolveRuntimeFirebase(event: H3Event, emulatorOnly: boolean) {
   const { projectId, databaseId, emulatorProjectId, liveReads, developmentDatabase } = useRuntimeConfig(event).firebase
   const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST
-  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(emulatorHost ?? '')?.[1])
   const emulator = projectId.startsWith('demo-') && projectId === emulatorProjectId &&
-    Number.isInteger(port) && port >= 1 && port <= 65535
-  const live = import.meta.dev && liveReads === true && emulatorHost === undefined &&
-    /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId) && !projectId.startsWith('demo-')
+    Boolean(loopbackPort(emulatorHost))
+  const live = !emulatorOnly && import.meta.dev && liveReads === true && emulatorHost === undefined &&
+    !projectId.startsWith('demo-')
 
-  if (!(emulator || live) || !/^(\(default\)|[a-z][a-z0-9-]{2,62})$/.test(databaseId)) {
+  if (!(emulator || live) || !isFirebaseProjectId(projectId) || !isFirestoreDatabaseId(databaseId)) {
     throw createError({ statusCode: 503, statusMessage: 'Firebase emulator is not configured' })
   }
 
@@ -37,3 +37,11 @@ export function getRuntimeFirebase(event: H3Event) {
   }
   return { app, db, emulator }
 }
+
+export function getRuntimeFirebase(event: H3Event) {
+  return resolveRuntimeFirebase(event, false)
+}
+
+export function useDatabaseServer(event: H3Event) {
+  return resolveRuntimeFirebase(event, true).db
+}
diff --git a/packages/core/fireux-core/server/utils/require-firebase-user.ts b/packages/core/fireux-core/server/utils/require-firebase-user.ts
index a6b6fe3edb91e0cc4225ae32f59086e28924fec7..91615b43ace8f0df03609b2e1813bb6ba1ac8c24 100644
--- a/packages/core/fireux-core/server/utils/require-firebase-user.ts
+++ b/packages/core/fireux-core/server/utils/require-firebase-user.ts
@@ -2,6 +2,7 @@ import { getAuth } from 'firebase-admin/auth'
 import { createError, getHeader, type H3Event } from 'h3'
 import { getRuntimeFirebase } from './firebase-admin'
 import { isFirestoreDocumentId } from './firestore-document-id'
+import { loopbackPort } from '../../shared/firebase-target'
 
 export async function requireFirebaseUser(event: H3Event) {
   const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
@@ -11,8 +12,7 @@ export async function requireFirebaseUser(event: H3Event) {
 
   const { app, db, emulator } = getRuntimeFirebase(event)
   const authEmulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST
-  const authEmulatorPort = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(authEmulatorHost ?? '')?.[1])
-  if (emulator ? !(authEmulatorPort >= 1 && authEmulatorPort <= 65535) : authEmulatorHost !== undefined) {
+  if (emulator ? !loopbackPort(authEmulatorHost) : authEmulatorHost !== undefined) {
     throw createError({ statusCode: 503, statusMessage: 'Firebase Auth target does not match Firestore' })
   }
 
diff --git a/packages/core/fireux-core/app/composables/useDatabaseClient.ts b/packages/core/fireux-core/app/composables/useDatabaseClient.ts
new file mode 100644
index 0000000000000000000000000000000000000000..e6f0331b4983ae4c89259229629279062fa6834b
--- /dev/null
+++ b/packages/core/fireux-core/app/composables/useDatabaseClient.ts
@@ -0,0 +1,18 @@
+import { initializeFirestore } from 'firebase/firestore'
+import { isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'
+import { getFirebaseClientApp } from '../utils/firebase-client'
+
+export function useDatabaseClient() {
+  const config = useRuntimeConfig().public.firebaseClient
+  const { databaseId, environment, firestoreEmulatorHost, emulatorUrl } = config
+  const emulator = environment === 'emulator'
+  const port = loopbackPort(firestoreEmulatorHost)
+  if (!isFirestoreDatabaseId(databaseId) ||
+    (emulator ? !port : Boolean(firestoreEmulatorHost || emulatorUrl))) {
+    throw new Error('Invalid Firestore browser database target')
+  }
+
+  const app = getFirebaseClientApp(config)
+  // Set the endpoint at initialization so repeated acquisition cannot retarget an existing instance.
+  return initializeFirestore(app, emulator ? { host: `127.0.0.1:${port}`, ssl: false } : {}, databaseId)
+}
diff --git a/packages/core/fireux-core/app/utils/firebase-client.ts b/packages/core/fireux-core/app/utils/firebase-client.ts
new file mode 100644
index 0000000000000000000000000000000000000000..c0fd1aab16e21c89921352edfde78942b7b88eb6
--- /dev/null
+++ b/packages/core/fireux-core/app/utils/firebase-client.ts
@@ -0,0 +1,19 @@
+import { initializeApp } from 'firebase/app'
+import { isFirebaseProjectId } from '../../shared/firebase-target'
+
+export function getFirebaseClientApp(config: {
+  environment: string
+  projectId: string
+  apiKey: string
+  appId: string
+  authDomain: string
+}) {
+  const { environment, projectId, apiKey, appId, authDomain } = config
+  const demo = projectId.startsWith('demo-')
+  const allowed = environment === 'emulator' ? import.meta.dev && demo : environment === 'live' && !demo
+  if (!import.meta.client || !allowed || !isFirebaseProjectId(projectId) || !apiKey) {
+    throw new Error('Invalid Firebase browser application target')
+  }
+
+  return initializeApp({ projectId, apiKey, appId, authDomain }, 'fireux-client')
+}
diff --git a/packages/core/fireux-core/shared/firebase-target.ts b/packages/core/fireux-core/shared/firebase-target.ts
new file mode 100644
index 0000000000000000000000000000000000000000..d3b321f4af81f07f1d586d5618398bb2dcf37c55
--- /dev/null
+++ b/packages/core/fireux-core/shared/firebase-target.ts
@@ -0,0 +1,12 @@
+export function isFirebaseProjectId(projectId: string) {
+  return /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)
+}
+
+export function isFirestoreDatabaseId(databaseId: string) {
+  return /^(\(default\)|[a-z][a-z0-9-]{2,61}[a-z0-9])$/.test(databaseId)
+}
+
+export function loopbackPort(host: string | undefined) {
+  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(host ?? '')?.[1])
+  return port >= 1 && port <= 65535 ? port : undefined
+}
diff --git a/tools/ide/fixtures/core-firestore/README.md b/tools/ide/fixtures/core-firestore/README.md
new file mode 100644
index 0000000000000000000000000000000000000000..57a84f280e01215993e22e4c5b3bf536bf5f162d
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/README.md
@@ -0,0 +1,29 @@
+# Core Firestore emulator proof
+
+This Nuxt fixture extends the Core layer. Its data, Rules, Auth accounts and
+Nitro command are disposable and scoped to `demo-fireux-foundation` and its
+named `foundation` database.
+
+Start the Firebase emulators from this directory with a supported Java
+runtime.
+
+```sh
+firebase emulators:start --only auth,firestore --project demo-fireux-foundation
+```
+
+From the repository root, start the fixture.
+
+```sh
+FIRESTORE_EMULATOR_HOST=127.0.0.1:18754 \
+FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:19098 \
+pnpm exec nuxt dev tools/ide/fixtures/core-firestore --host 127.0.0.1 --port 18755
+```
+
+Open `http://127.0.0.1:18755` and click **Run checks**. The probe initializes
+the Core client database for the VueFire plugin before the Core Auth provider
+mounts. The test exercises document and collection reads, both SDKs' CRUD,
+Nitro token verification, VueFire delivery of trusted writes, and switching
+between two accounts. The fixture checks signed-out denial, cross-account
+read/write denial, and invalid update rejection. Owner access comes from the
+verified UID in the path. The only allowed record field is a bounded string.
+Stopping the emulators discards the test accounts and data.
diff --git a/tools/ide/fixtures/core-firestore/app/app.vue b/tools/ide/fixtures/core-firestore/app/app.vue
new file mode 100644
index 0000000000000000000000000000000000000000..a7215053eb91f580be27254339a3de68363d42f8
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/app/app.vue
@@ -0,0 +1,86 @@
+<script setup lang="ts">
+import { createUserWithEmailAndPassword, getAuth, signOut } from 'firebase/auth'
+import { collection, deleteDoc, doc, getDocFromServer, getDocsFromServer, setDoc, updateDoc } from 'firebase/firestore'
+
+const { ready, user } = provideAuth()
+const result = ref('waiting')
+const checks: string[] = []
+
+function check(condition: unknown, label: string) {
+  if (!condition) throw new Error(label)
+  checks.push(label)
+}
+
+async function denied(operation: () => Promise<unknown>, label: string) {
+  const error = await operation().then(() => null, error => error)
+  check(error?.code === 'permission-denied', label)
+}
+
+async function observed(value: string) {
+  for (let attempt = 0; attempt < 200; attempt++) {
+    if ((document.querySelector('#record')?.textContent ?? '') === value) return
+    await new Promise(resolve => setTimeout(resolve, 50))
+  }
+  throw new Error(`Live view did not settle to "${value}"`)
+}
+
+async function run() {
+  try {
+    const db = useDatabaseClient()
+    const auth = getAuth(db.app)
+    check(auth.emulatorConfig?.port === 19098, 'Auth and Firestore share a Firebase app')
+    await signOut(auth)
+    check(db === useDatabaseClient(), 'SDK reuses the database connection')
+    const runId = crypto.randomUUID()
+    const alice = await createUserWithEmailAndPassword(auth, `alice-${runId}@example.test`, 'test-password')
+    const records = collection(db, 'accounts', alice.user.uid, 'records')
+    const probe = doc(records, 'probe')
+    await setDoc(probe, { value: 'created' })
+    check((await getDocFromServer(probe)).data()?.value === 'created', 'Client create and read')
+    check((await getDocsFromServer(records)).size === 1, 'Client collection read')
+    await observed('created')
+    await updateDoc(probe, { value: 'updated by client' })
+    await observed('updated by client')
+    await denied(() => updateDoc(probe, { value: 1 }), 'Rules reject invalid updates')
+    await denied(() => setDoc(doc(records, 'invalid'), { value: 'x'.repeat(81) }), 'Rules reject invalid creates')
+    const unauthenticated = await $fetch('/api/rename-probe', { method: 'POST' })
+      .then(() => null, error => error)
+    check(unauthenticated?.status === 401, 'Nitro rejects missing identity')
+    const token = await alice.user.getIdToken()
+    const response = await $fetch('/api/rename-probe', {
+      method: 'POST',
+      headers: { authorization: `Bearer ${token}` },
+    })
+    check(response.uid === alice.user.uid, 'Nitro verifies identity and completes Admin CRUD')
+    await observed('updated by Nitro')
+    check(true, 'VueFire receives the Nitro update')
+
+    await signOut(auth)
+    await observed('')
+    await denied(() => getDocFromServer(probe), 'Rules reject signed-out reads')
+    const bob = await createUserWithEmailAndPassword(auth, `bob-${runId}@example.test`, 'test-password')
+    const bobProbe = doc(db, 'accounts', bob.user.uid, 'records', 'probe')
+    await setDoc(bobProbe, { value: 'Bob only' })
+    await observed('Bob only')
+    await denied(() => getDocFromServer(probe), 'Rules reject cross-account reads')
+    await denied(() => getDocsFromServer(records), 'Rules reject cross-account collection reads')
+    await denied(() => updateDoc(probe, { value: 'forbidden' }), 'Rules reject cross-account updates')
+    await denied(() => deleteDoc(probe), 'Rules reject cross-account deletes')
+    await denied(() => setDoc(doc(records, 'new'), { value: 'forbidden' }), 'Rules reject cross-account creates')
+    check(document.querySelector('#record')?.textContent === 'Bob only', 'VueFire shows only the current account')
+    await deleteDoc(bobProbe)
+    await observed('')
+    check(!(await getDocFromServer(bobProbe)).exists(), 'Client delete and live removal')
+    await signOut(auth)
+    result.value = `PASS\n${checks.join('\n')}`
+  } catch (error) {
+    result.value = `FAIL ${String(error)}\n${checks.join('\n')}`
+  }
+}
+</script>
+
+<template>
+  <ProbeRecord v-if="user" :key="user.uid" :uid="user.uid" />
+  <button type="button" :disabled="!ready" @click="run">Run checks</button>
+  <pre id="result">{{ result }}</pre>
+</template>
diff --git a/tools/ide/fixtures/core-firestore/app/components/ProbeRecord.client.vue b/tools/ide/fixtures/core-firestore/app/components/ProbeRecord.client.vue
new file mode 100644
index 0000000000000000000000000000000000000000..cedef90309c353cddacad491e24e8e0e9881a2db
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/app/components/ProbeRecord.client.vue
@@ -0,0 +1,12 @@
+<script setup lang="ts">
+import { doc } from 'firebase/firestore'
+import { useDocument } from 'vuefire'
+
+const { uid } = defineProps<{ uid: string }>()
+const db = useDatabaseClient()
+const record = useDocument(doc(db, 'accounts', uid, 'records', 'probe'))
+</script>
+
+<template>
+  <output id="record">{{ record?.value }}</output>
+</template>
diff --git a/tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts b/tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
new file mode 100644
index 0000000000000000000000000000000000000000..c4fddff7c504e0e9def6a0b996f11687bba417db
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts
@@ -0,0 +1,5 @@
+import { VueFire } from 'vuefire'
+
+export default defineNuxtPlugin(({ vueApp }) => {
+  vueApp.use(VueFire, { firebaseApp: useDatabaseClient().app })
+})
diff --git a/tools/ide/fixtures/core-firestore/firebase.json b/tools/ide/fixtures/core-firestore/firebase.json
new file mode 100644
index 0000000000000000000000000000000000000000..0a136dde91a41b9d62cdf9dd22f62cf5f5cf7d51
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/firebase.json
@@ -0,0 +1,10 @@
+{
+  "firestore": [
+    { "database": "foundation", "rules": "firestore.rules" }
+  ],
+  "emulators": {
+    "auth": { "host": "127.0.0.1", "port": 19098 },
+    "firestore": { "host": "127.0.0.1", "port": 18754 },
+    "ui": { "enabled": false }
+  }
+}
diff --git a/tools/ide/fixtures/core-firestore/firestore.rules b/tools/ide/fixtures/core-firestore/firestore.rules
new file mode 100644
index 0000000000000000000000000000000000000000..90c8932af2acc03dbfe4e709e42ca066922bad45
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/firestore.rules
@@ -0,0 +1,19 @@
+rules_version = '2';
+service cloud.firestore {
+  match /databases/{database}/documents {
+    match /accounts/{uid}/records/{record} {
+      function ownsAccount() {
+        return database == 'foundation' && request.auth != null && request.auth.uid == uid;
+      }
+
+      function validRecord() {
+        return request.resource.data.keys().hasOnly(['value']) &&
+          request.resource.data.value is string &&
+          request.resource.data.value.size() <= 80;
+      }
+
+      allow read, delete: if ownsAccount();
+      allow create, update: if ownsAccount() && validRecord();
+    }
+  }
+}
diff --git a/tools/ide/fixtures/core-firestore/nuxt.config.ts b/tools/ide/fixtures/core-firestore/nuxt.config.ts
new file mode 100644
index 0000000000000000000000000000000000000000..0871eb0336cd67b62ea69418d5830b695c8c671a
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/nuxt.config.ts
@@ -0,0 +1,22 @@
+export default defineNuxtConfig({
+  extends: ['../../../../packages/core/fireux-core'],
+  devtools: { enabled: false },
+  vite: { optimizeDeps: { include: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'vuefire'] } },
+  runtimeConfig: {
+    firebase: {
+      projectId: 'demo-fireux-foundation',
+      emulatorProjectId: 'demo-fireux-foundation',
+      databaseId: 'foundation',
+    },
+    public: {
+      firebaseClient: {
+        environment: 'emulator',
+        projectId: 'demo-fireux-foundation',
+        databaseId: 'foundation',
+        apiKey: 'demo-key',
+        firestoreEmulatorHost: '127.0.0.1:18754',
+        emulatorUrl: 'http://127.0.0.1:19098',
+      },
+    },
+  },
+})
diff --git a/tools/ide/fixtures/core-firestore/package.json b/tools/ide/fixtures/core-firestore/package.json
new file mode 100644
index 0000000000000000000000000000000000000000..3f128c3d081ebaefd2ae7637a3cc474a520dabb1
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/package.json
@@ -0,0 +1,5 @@
+{
+  "name": "core-firestore-fixture",
+  "private": true,
+  "type": "module"
+}
diff --git a/tools/ide/fixtures/core-firestore/server/api/rename-probe.post.ts b/tools/ide/fixtures/core-firestore/server/api/rename-probe.post.ts
new file mode 100644
index 0000000000000000000000000000000000000000..439b3e42b57438ef50eec39c951fd585800bf853
--- /dev/null
+++ b/tools/ide/fixtures/core-firestore/server/api/rename-probe.post.ts
@@ -0,0 +1,26 @@
+import { createError, defineEventHandler } from 'h3'
+
+export default defineEventHandler(async (event) => {
+  const { projectId, databaseId } = useRuntimeConfig(event).firebase
+  if (projectId !== 'demo-fireux-foundation' || databaseId !== 'foundation' ||
+    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:18754' ||
+    process.env.FIREBASE_AUTH_EMULATOR_HOST !== '127.0.0.1:19098') {
+    throw createError({ statusCode: 503, statusMessage: 'Fixture emulators required' })
+  }
+
+  const db = useDatabaseServer(event)
+  const { uid } = await requireFirebaseUser(event)
+  const privateProbe = db.collection('server-probes').doc()
+  try {
+    await privateProbe.create({ value: 'created' })
+    if ((await privateProbe.get()).get('value') !== 'created') throw new Error('Admin create/read failed')
+    await privateProbe.update({ value: 'updated' })
+    if ((await privateProbe.get()).get('value') !== 'updated') throw new Error('Admin update failed')
+  } finally {
+    await privateProbe.delete()
+  }
+  if ((await privateProbe.get()).exists) throw new Error('Admin delete failed')
+
+  await db.doc(`accounts/${uid}/records/probe`).update({ value: 'updated by Nitro' })
+  return { uid }
+})
````

## Full source and browser driver

### Unchanged source

`packages/core/fireux-core/package.json`

```json
{
  "name": "fireux-core",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "exports": {
    "./currency": "./shared/utils/is-currency.ts",
    "./item": "./shared/Item/item.ts",
    "./server/ecosystem-response": "./server/ecosystem/to-response.ts",
    "./layer": "./nuxt.config.ts"
  },
  "files": [
    "nuxt.config.ts",
    "app",
    "server",
    "shared"
  ],
  "engines": {
    "node": ">=22.23 <23",
    "pnpm": "11.9.0"
  },
  "dependencies": {
    "firebase": "11.10.0",
    "firebase-admin": "^12.7.0",
    "h3": "^1.15.4"
  },
  "peerDependencies": {
    "@nuxt/ui": "^4.12.0",
    "nuxt": "^4.6.1",
    "vue": "^3.5.43"
  }
}
```

### Unchanged source

`packages/core/fireux-core/server/utils/firestore-document-id.ts`

```ts
export function isFirestoreDocumentId(value: unknown): boolean {
  const segment = typeof value === 'string' ? value.trim() : ''
  return (
    Boolean(segment) &&
    segment !== '.' &&
    segment !== '..' &&
    !segment.includes('/') &&
    !(segment.startsWith('__') && segment.endsWith('__')) &&
    new TextEncoder().encode(segment).length <= 1_500
  )
}
```

### Unchanged source

`packages/core/fireux-core/server/api/app/[id]/detail.get.ts`

```ts
import { createError, defineEventHandler, getRouterParam, setResponseHeader } from 'h3'
import { readAppDetail } from '../../../app/read'
import { getRuntimeFirebase } from '../../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  if (!ecosystemId) throw createError({ statusCode: 503, statusMessage: 'App Ecosystem is not configured' })
  const { db } = getRuntimeFirebase(event)
  return readAppDetail(db, ecosystemId, getRouterParam(event, 'id', { decode: true }))
})
```

### Unchanged source

`packages/core/fireux-core/server/api/app/collection.get.ts`

```ts
import { createError, defineEventHandler, getQuery, setResponseHeader } from 'h3'
import { readAppCollection } from '../../app/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  if (!ecosystemId) throw createError({ statusCode: 503, statusMessage: 'App Ecosystem is not configured' })
  const { db } = getRuntimeFirebase(event)
  return readAppCollection(db, ecosystemId, getQuery(event))
})
```

### Unchanged source

`packages/core/fireux-core/server/api/app/detail.get.ts`

```ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { isConfiguredAppId, readAppDetail } from '../../app/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const { db } = getRuntimeFirebase(event)
  return readAppDetail(db, fireux.ecosystemId.trim() || undefined, appId)
})
```

### Unchanged source

`packages/core/fireux-core/server/api/app-user/create.post.ts`

```ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { joinApp } from '../../app-user/create'
import { isConfiguredAppId } from '../../app/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  if (!isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Joining requires the provisioning emulator database' })
  }

  const { uid, db } = await requireFirebaseUser(event)
  const appId = config.public.fireux.appId
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  return joinApp(db, appId, config.fireux.ecosystemId.trim() || undefined, uid)
})
```

### Unchanged source

`packages/core/fireux-core/server/api/app-user/detail.get.ts`

```ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readAppUserDetail } from '../../app-user/read'
import { isConfiguredAppId } from '../../app/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const { public: { fireux: { appId } }, fireux } = useRuntimeConfig(event)
  if (!isConfiguredAppId(appId)) {
    throw createError({ statusCode: 503, statusMessage: 'App is not configured' })
  }

  const membership = await readAppUserDetail(db, appId, fireux.ecosystemId.trim() || undefined, uid)
  if (!membership) {
    throw createError({
      statusCode: 404,
      statusMessage: 'App membership not found',
      data: { code: 'APP_MEMBERSHIP_NOT_FOUND', creationAvailable: isProvisioningTarget(event) },
    })
  }
  return membership
})
```

### Unchanged source

`packages/core/fireux-core/server/api/ecosystem/detail.get.ts`

```ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { readEcosystemDetail } from '../../ecosystem/read'
import { getRuntimeFirebase } from '../../utils/firebase-admin'

export default defineEventHandler(event => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const ecosystemId = useRuntimeConfig(event).fireux.ecosystemId.trim()
  const { db } = getRuntimeFirebase(event)
  return readEcosystemDetail(db, ecosystemId)
})
```

### Unchanged source

`packages/core/fireux-core/server/api/user/create.post.ts`

```ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { provisionUser } from '../../user/create'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isProvisioningTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'User creation requires the provisioning emulator database' })
  }

  const { uid, db } = await requireFirebaseUser(event)
  const user = await provisionUser(db, uid, await readBody(event))
  setResponseStatus(event, 201)
  return user
})
```

### Unchanged source

`packages/core/fireux-core/server/api/user/detail.get.ts`

```ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readUserDetail } from '../../user/read'
import { isProvisioningTarget } from '../../utils/firebase-admin'
import { requireFirebaseUser } from '../../utils/require-firebase-user'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db } = await requireFirebaseUser(event)
  const user = await readUserDetail(db, uid)
  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'User profile not found',
      data: { code: 'USER_PROFILE_NOT_FOUND', creationAvailable: isProvisioningTarget(event) },
    })
  }
  return user
})
```

### Unchanged source

`packages/core/fireux-core/app/composables/useAuthRead.ts`

```ts
// packages/core/fireux-core/app/composables/useAuthRead.ts
/** Share a protected endpoint within the App's root Firebase Auth session. */
export function useAuthRead<Path extends `/api/${string}`>(endpoint?: Path) {
  const session = useAuth()
  const user = computed(() => session?.ready.value ? session.user.value : null)
  const read = useAsyncData(authReadKey(endpoint), async (_, { signal }) => {
    const account = user.value
    if (!account || !endpoint) throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })

    const token = await account.getIdToken()
    signal.throwIfAborted()
    return $fetch(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
      retry: 0,
      signal,
    })
  }, {
    server: false,
    serialize: false,
    enabled: () => Boolean(endpoint && user.value),
    watch: [user],
    dedupe: 'defer',
  })

  // Clear the previous account before Nuxt schedules the next read.
  watch(user, () => read.clear(), { flush: 'sync' })
  return read
}

export function clearAuthRead(endpoint: `/api/${string}`) {
  clearNuxtData(authReadKey(endpoint))
}

function authReadKey(endpoint?: `/api/${string}`) {
  return `auth-read:${endpoint}`
}
```

### Unchanged source

`packages/core/fireux-core/app/composables/useAuthPatch.ts`

```ts
// packages/core/fireux-core/app/composables/useAuthPatch.ts
export function useAuthPatch() {
  const session = useAuth()
  const nuxtApp = useNuxtApp()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  let request: AbortController | undefined

  watch(account, () => request?.abort(), { flush: 'sync' })
  onScopeDispose(() => request?.abort())

  return async function patch(
    endpoint: `/api/${string}`,
    body: Record<string, unknown>,
    refresh?: (signal: AbortSignal) => Promise<void>,
  ) {
    const user = account.value
    if (!user || request) return

    request = new AbortController()
    const { signal } = request
    try {
      const token = await user.getIdToken()
      if (signal.aborted) return

      await $fetch(endpoint, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body,
        retry: 0,
        signal,
      })
      if (signal.aborted) return
      if (refresh) await nuxtApp.runWithContext(() => refresh(signal))
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
    }
  }
}
```

### Unchanged source

`packages/core/fireux-core/app/components/Auth/Detail.client.vue`

```vue
<template>
  <UPageCard
    v-if="auth"
    as="section"
    :description="ready && !user ? 'Sign in to access your profile and membership.' : undefined"
  >
    <template #title><h2>{{ user ? 'Your account' : 'Sign in' }}</h2></template>

    <template v-if="user" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        size="lg" class="account-identity"
      />
    </template>

    <template v-if="error || !ready" #body>
      <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
      <p v-else role="status">Checking sign-in…</p>
    </template>

    <template v-if="ready" #footer>
      <UButton v-if="user" label="Sign out" color="neutral" variant="outline" :loading="busy" @click="signOut" />
      <UButton v-else :label="signInLabel" :loading="busy" @click="signIn?.(provider)" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { AuthProvider } from 'firebase/auth'

defineProps<{
  signInLabel: string
  provider: AuthProvider
}>()

const auth = useAuth()
const { user, ready, busy, error, signIn, signOut } = auth ?? {}
</script>

<style scoped>
.account-identity {
  margin-block-start: calc(var(--spacing) * 3);
}
</style>
```

### Full Phase 2 source

`packages/core/fireux-core/nuxt.config.ts`

```ts
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  components: [
    'components',
    { path: 'App/components', prefix: 'App' },
    { path: 'Ecosystem/components', prefix: 'Ecosystem' },
    { path: 'Item/components', prefix: 'Item' },
    { path: 'User/components', prefix: 'User' },
  ],
  imports: {
    dirs: ['App/composables'],
  },
  css: [fileURLToPath(new URL('./app/assets/styles/main.css', import.meta.url))],
  runtimeConfig: {
    firebase: {
      projectId: '',
      databaseId: '',
      emulatorProjectId: '',
      liveReads: false,
      developmentDatabase: false,
    },
    fireux: {
      ecosystemId: '',
    },
    public: {
      firebaseClient: {
        projectId: '',
        databaseId: '',
        apiKey: '',
        appId: '',
        authDomain: '',
        firestoreEmulatorHost: '',
        emulatorUrl: '',
        environment: '',
      },
      fireux: {
        appId: '',
      },
    },
  },
})
```

### Full Phase 2 source

`packages/core/fireux-core/shared/firebase-target.ts`

```ts
export function isFirebaseProjectId(projectId: string) {
  return /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)
}

export function isFirestoreDatabaseId(databaseId: string) {
  return /^(\(default\)|[a-z][a-z0-9-]{2,61}[a-z0-9])$/.test(databaseId)
}

export function loopbackPort(host: string | undefined) {
  const port = Number(/^127\.0\.0\.1:(\d{1,5})$/.exec(host ?? '')?.[1])
  return port >= 1 && port <= 65535 ? port : undefined
}
```

### Full Phase 2 source

`packages/core/fireux-core/app/utils/firebase-client.ts`

```ts
import { initializeApp } from 'firebase/app'
import { isFirebaseProjectId } from '../../shared/firebase-target'

export function getFirebaseClientApp(config: {
  environment: string
  projectId: string
  apiKey: string
  appId: string
  authDomain: string
}) {
  const { environment, projectId, apiKey, appId, authDomain } = config
  const demo = projectId.startsWith('demo-')
  const allowed = environment === 'emulator' ? import.meta.dev && demo : environment === 'live' && !demo
  if (!import.meta.client || !allowed || !isFirebaseProjectId(projectId) || !apiKey) {
    throw new Error('Invalid Firebase browser application target')
  }

  return initializeApp({ projectId, apiKey, appId, authDomain }, 'fireux-client')
}
```

### Full Phase 2 source

`packages/core/fireux-core/app/composables/useDatabaseClient.ts`

```ts
import { initializeFirestore } from 'firebase/firestore'
import { isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'
import { getFirebaseClientApp } from '../utils/firebase-client'

export function useDatabaseClient() {
  const config = useRuntimeConfig().public.firebaseClient
  const { databaseId, environment, firestoreEmulatorHost, emulatorUrl } = config
  const emulator = environment === 'emulator'
  const port = loopbackPort(firestoreEmulatorHost)
  if (!isFirestoreDatabaseId(databaseId) ||
    (emulator ? !port : Boolean(firestoreEmulatorHost || emulatorUrl))) {
    throw new Error('Invalid Firestore browser database target')
  }

  const app = getFirebaseClientApp(config)
  // Set the endpoint at initialization so repeated acquisition cannot retarget an existing instance.
  return initializeFirestore(app, emulator ? { host: `127.0.0.1:${port}`, ssl: false } : {}, databaseId)
}
```

### Full Phase 2 source

`packages/core/fireux-core/app/composables/useAuth.ts`

```ts
// packages/core/fireux-core/app/composables/useAuth.ts
import type { FirebaseOptions } from 'firebase/app'
import type { Auth, AuthProvider, User } from 'firebase/auth'
import type { InjectionKey, Ref, ShallowRef } from 'vue'

type FirebaseAuthSession = {
  ready: Ref<boolean>
  user: ShallowRef<User | null>
  busy: Ref<boolean>
  error: Ref<string>
  signIn: (provider: AuthProvider) => Promise<void>
  signOut: () => Promise<void>
}

const sessionKey: InjectionKey<FirebaseAuthSession> = Symbol(
  'Firebase Auth session'
)

export function useAuth() {
  return inject(sessionKey, undefined)
}

type FirebaseAuthOptions = FirebaseOptions & { projectId: string; emulatorUrl: string }

export function provideAuth(): FirebaseAuthSession
export function provideAuth(config: FirebaseAuthOptions, name: string): FirebaseAuthSession
export function provideAuth(config?: FirebaseAuthOptions, name?: string) {
  const options = config ?? useRuntimeConfig().public.firebaseClient
  const { emulatorUrl, ...firebase } = options
  const user = shallowRef<User | null>(null)
  const ready = ref(false)
  const busy = ref(false)
  const error = ref('')
  let auth: Auth | undefined
  let sdk: typeof import('firebase/auth') | undefined
  let unsubscribe: (() => void) | undefined
  let stopped = false

  onMounted(async () => {
    try {
      const emulator = emulatorUrl ? URL.parse(emulatorUrl) : null
      if (
        emulatorUrl &&
        (!import.meta.dev ||
          !firebase.projectId.startsWith('demo-') ||
          emulator?.protocol !== 'http:' ||
          emulator.hostname !== '127.0.0.1' ||
          !emulator.port ||
          emulator.origin !== emulatorUrl)
      ) {
        throw new Error('Invalid Auth emulator configuration')
      }
      if (firebase.projectId.startsWith('demo-') && !emulator) {
        throw new Error('Auth emulator is required for the demo project')
      }

      const [{ initializeApp }, { getFirebaseClientApp }, authSdk] = await Promise.all([
        import('firebase/app'),
        import('../utils/firebase-client'),
        import('firebase/auth'),
      ])
      if (stopped) return

      const app = 'environment' in options
        ? getFirebaseClientApp(options)
        : initializeApp(firebase, name)
      sdk = authSdk
      auth = sdk.getAuth(app)
      if (emulator && !auth.emulatorConfig)
        sdk.connectAuthEmulator(auth, emulator.origin)
      unsubscribe = sdk.onAuthStateChanged(auth, (currentUser) => {
        user.value = currentUser
        ready.value = true
      })
    } catch {
      if (!stopped) error.value = 'Could not initialize authentication.'
    }
  })

  onUnmounted(() => {
    stopped = true
    unsubscribe?.()
    user.value = null
  })

  async function signIn(provider: AuthProvider) {
    if (stopped || !auth || !sdk || !ready.value || busy.value || user.value) return

    busy.value = true
    error.value = ''
    try {
      await sdk.signInWithPopup(auth, provider)
    } catch {
      if (!stopped) error.value = 'Could not sign in.'
    } finally {
      busy.value = false
    }
  }

  async function signOut() {
    if (!auth || !sdk || !ready.value || busy.value || !user.value) return

    busy.value = true
    error.value = ''
    try {
      await sdk.signOut(auth)
    } catch {
      if (!stopped) error.value = 'Could not sign out.'
    } finally {
      busy.value = false
    }
  }

  const session = { user, ready, busy, error, signIn, signOut }
  provide(sessionKey, session)
  return session
}
```

### Full Phase 2 source

`packages/core/fireux-core/server/utils/firebase-admin.ts`

```ts
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { createError, setResponseHeader, type H3Event } from 'h3'
import { isFirebaseProjectId, isFirestoreDatabaseId, loopbackPort } from '../../shared/firebase-target'

export function isProvisioningTarget(event: H3Event) {
  const { projectId, databaseId, emulatorProjectId } = useRuntimeConfig(event).firebase
  return import.meta.dev && projectId.startsWith('demo-') &&
    projectId === emulatorProjectId && databaseId === 'user-provisioning'
}

function resolveRuntimeFirebase(event: H3Event, emulatorOnly: boolean) {
  const { projectId, databaseId, emulatorProjectId, liveReads, developmentDatabase } = useRuntimeConfig(event).firebase
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST
  const emulator = projectId.startsWith('demo-') && projectId === emulatorProjectId &&
    Boolean(loopbackPort(emulatorHost))
  const live = !emulatorOnly && import.meta.dev && liveReads === true && emulatorHost === undefined &&
    !projectId.startsWith('demo-')

  if (!(emulator || live) || !isFirebaseProjectId(projectId) || !isFirestoreDatabaseId(databaseId)) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase emulator is not configured' })
  }

  const name = `fireux-${live ? 'live' : 'emulator'}:${projectId}`
  const app = getApps().find(app => app.name === name) ?? initializeApp(
    live ? { projectId, credential: applicationDefault() } : { projectId },
    name,
  )
  const db = databaseId === '(default)' ? getFirestore(app) : getFirestore(app, databaseId)
  if (import.meta.dev) {
    setResponseHeader(event, 'X-FireUX-Data-Source', JSON.stringify({
      projectId,
      databaseId,
      source: live ? 'live' : 'emulator',
      developmentDatabase: emulator || developmentDatabase === true,
    }))
  }
  return { app, db, emulator }
}

export function getRuntimeFirebase(event: H3Event) {
  return resolveRuntimeFirebase(event, false)
}

export function useDatabaseServer(event: H3Event) {
  return resolveRuntimeFirebase(event, true).db
}
```

### Full Phase 2 source

`packages/core/fireux-core/server/utils/require-firebase-user.ts`

```ts
import { getAuth } from 'firebase-admin/auth'
import { createError, getHeader, type H3Event } from 'h3'
import { getRuntimeFirebase } from './firebase-admin'
import { isFirestoreDocumentId } from './firestore-document-id'
import { loopbackPort } from '../../shared/firebase-target'

export async function requireFirebaseUser(event: H3Event) {
  const token = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Sign-in required' })
  }

  const { app, db, emulator } = getRuntimeFirebase(event)
  const authEmulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST
  if (emulator ? !loopbackPort(authEmulatorHost) : authEmulatorHost !== undefined) {
    throw createError({ statusCode: 503, statusMessage: 'Firebase Auth target does not match Firestore' })
  }

  const identity = await getAuth(app).verifyIdToken(token, true).catch((error: unknown) => {
    const code = (error as { code?: string } | null)?.code
    if (code === 'auth/argument-error' || code === 'auth/invalid-id-token' ||
      code === 'auth/id-token-expired' || code === 'auth/id-token-revoked' ||
      code === 'auth/user-disabled' || code === 'auth/user-not-found') {
      throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase sign-in' })
    }
    throw createError({ statusCode: 503, statusMessage: 'Could not verify sign-in' })
  })

  if (!isFirestoreDocumentId(identity.uid)) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid Firebase identity' })
  }

  return { uid: identity.uid, db, signInProvider: identity.firebase.sign_in_provider }
}
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/README.md`

````markdown
# Core Firestore emulator proof

This Nuxt fixture extends the Core layer. Its data, Rules, Auth accounts and
Nitro command are disposable and scoped to `demo-fireux-foundation` and its
named `foundation` database.

Start the Firebase emulators from this directory with a supported Java
runtime.

```sh
firebase emulators:start --only auth,firestore --project demo-fireux-foundation
```

From the repository root, start the fixture.

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:18754 \
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:19098 \
pnpm exec nuxt dev tools/ide/fixtures/core-firestore --host 127.0.0.1 --port 18755
```

Open `http://127.0.0.1:18755` and click **Run checks**. The probe initializes
the Core client database for the VueFire plugin before the Core Auth provider
mounts. The test exercises document and collection reads, both SDKs' CRUD,
Nitro token verification, VueFire delivery of trusted writes, and switching
between two accounts. The fixture checks signed-out denial, cross-account
read/write denial, and invalid update rejection. Owner access comes from the
verified UID in the path. The only allowed record field is a bounded string.
Stopping the emulators discards the test accounts and data.
````

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/app/app.vue`

```vue
<script setup lang="ts">
import { createUserWithEmailAndPassword, getAuth, signOut } from 'firebase/auth'
import { collection, deleteDoc, doc, getDocFromServer, getDocsFromServer, setDoc, updateDoc } from 'firebase/firestore'

const { ready, user } = provideAuth()
const result = ref('waiting')
const checks: string[] = []

function check(condition: unknown, label: string) {
  if (!condition) throw new Error(label)
  checks.push(label)
}

async function denied(operation: () => Promise<unknown>, label: string) {
  const error = await operation().then(() => null, error => error)
  check(error?.code === 'permission-denied', label)
}

async function observed(value: string) {
  for (let attempt = 0; attempt < 200; attempt++) {
    if ((document.querySelector('#record')?.textContent ?? '') === value) return
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  throw new Error(`Live view did not settle to "${value}"`)
}

async function run() {
  try {
    const db = useDatabaseClient()
    const auth = getAuth(db.app)
    check(auth.emulatorConfig?.port === 19098, 'Auth and Firestore share a Firebase app')
    await signOut(auth)
    check(db === useDatabaseClient(), 'SDK reuses the database connection')
    const runId = crypto.randomUUID()
    const alice = await createUserWithEmailAndPassword(auth, `alice-${runId}@example.test`, 'test-password')
    const records = collection(db, 'accounts', alice.user.uid, 'records')
    const probe = doc(records, 'probe')
    await setDoc(probe, { value: 'created' })
    check((await getDocFromServer(probe)).data()?.value === 'created', 'Client create and read')
    check((await getDocsFromServer(records)).size === 1, 'Client collection read')
    await observed('created')
    await updateDoc(probe, { value: 'updated by client' })
    await observed('updated by client')
    await denied(() => updateDoc(probe, { value: 1 }), 'Rules reject invalid updates')
    await denied(() => setDoc(doc(records, 'invalid'), { value: 'x'.repeat(81) }), 'Rules reject invalid creates')
    const unauthenticated = await $fetch('/api/rename-probe', { method: 'POST' })
      .then(() => null, error => error)
    check(unauthenticated?.status === 401, 'Nitro rejects missing identity')
    const token = await alice.user.getIdToken()
    const response = await $fetch('/api/rename-probe', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
    })
    check(response.uid === alice.user.uid, 'Nitro verifies identity and completes Admin CRUD')
    await observed('updated by Nitro')
    check(true, 'VueFire receives the Nitro update')

    await signOut(auth)
    await observed('')
    await denied(() => getDocFromServer(probe), 'Rules reject signed-out reads')
    const bob = await createUserWithEmailAndPassword(auth, `bob-${runId}@example.test`, 'test-password')
    const bobProbe = doc(db, 'accounts', bob.user.uid, 'records', 'probe')
    await setDoc(bobProbe, { value: 'Bob only' })
    await observed('Bob only')
    await denied(() => getDocFromServer(probe), 'Rules reject cross-account reads')
    await denied(() => getDocsFromServer(records), 'Rules reject cross-account collection reads')
    await denied(() => updateDoc(probe, { value: 'forbidden' }), 'Rules reject cross-account updates')
    await denied(() => deleteDoc(probe), 'Rules reject cross-account deletes')
    await denied(() => setDoc(doc(records, 'new'), { value: 'forbidden' }), 'Rules reject cross-account creates')
    check(document.querySelector('#record')?.textContent === 'Bob only', 'VueFire shows only the current account')
    await deleteDoc(bobProbe)
    await observed('')
    check(!(await getDocFromServer(bobProbe)).exists(), 'Client delete and live removal')
    await signOut(auth)
    result.value = `PASS\n${checks.join('\n')}`
  } catch (error) {
    result.value = `FAIL ${String(error)}\n${checks.join('\n')}`
  }
}
</script>

<template>
  <ProbeRecord v-if="user" :key="user.uid" :uid="user.uid" />
  <button type="button" :disabled="!ready" @click="run">Run checks</button>
  <pre id="result">{{ result }}</pre>
</template>
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/app/components/ProbeRecord.client.vue`

```vue
<script setup lang="ts">
import { doc } from 'firebase/firestore'
import { useDocument } from 'vuefire'

const { uid } = defineProps<{ uid: string }>()
const db = useDatabaseClient()
const record = useDocument(doc(db, 'accounts', uid, 'records', 'probe'))
</script>

<template>
  <output id="record">{{ record?.value }}</output>
</template>
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/app/plugins/vuefire.client.ts`

```ts
import { VueFire } from 'vuefire'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(VueFire, { firebaseApp: useDatabaseClient().app })
})
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/firebase.json`

```json
{
  "firestore": [
    { "database": "foundation", "rules": "firestore.rules" }
  ],
  "emulators": {
    "auth": { "host": "127.0.0.1", "port": 19098 },
    "firestore": { "host": "127.0.0.1", "port": 18754 },
    "ui": { "enabled": false }
  }
}
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/firestore.rules`

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /accounts/{uid}/records/{record} {
      function ownsAccount() {
        return database == 'foundation' && request.auth != null && request.auth.uid == uid;
      }

      function validRecord() {
        return request.resource.data.keys().hasOnly(['value']) &&
          request.resource.data.value is string &&
          request.resource.data.value.size() <= 80;
      }

      allow read, delete: if ownsAccount();
      allow create, update: if ownsAccount() && validRecord();
    }
  }
}
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/nuxt.config.ts`

```ts
export default defineNuxtConfig({
  extends: ['../../../../packages/core/fireux-core'],
  devtools: { enabled: false },
  vite: { optimizeDeps: { include: ['firebase/app', 'firebase/auth', 'firebase/firestore', 'vuefire'] } },
  runtimeConfig: {
    firebase: {
      projectId: 'demo-fireux-foundation',
      emulatorProjectId: 'demo-fireux-foundation',
      databaseId: 'foundation',
    },
    public: {
      firebaseClient: {
        environment: 'emulator',
        projectId: 'demo-fireux-foundation',
        databaseId: 'foundation',
        apiKey: 'demo-key',
        firestoreEmulatorHost: '127.0.0.1:18754',
        emulatorUrl: 'http://127.0.0.1:19098',
      },
    },
  },
})
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/package.json`

```json
{
  "name": "core-firestore-fixture",
  "private": true,
  "type": "module"
}
```

### Full Phase 2 source

`tools/ide/fixtures/core-firestore/server/api/rename-probe.post.ts`

```ts
import { createError, defineEventHandler } from 'h3'

export default defineEventHandler(async (event) => {
  const { projectId, databaseId } = useRuntimeConfig(event).firebase
  if (projectId !== 'demo-fireux-foundation' || databaseId !== 'foundation' ||
    process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:18754' ||
    process.env.FIREBASE_AUTH_EMULATOR_HOST !== '127.0.0.1:19098') {
    throw createError({ statusCode: 503, statusMessage: 'Fixture emulators required' })
  }

  const db = useDatabaseServer(event)
  const { uid } = await requireFirebaseUser(event)
  const privateProbe = db.collection('server-probes').doc()
  try {
    await privateProbe.create({ value: 'created' })
    if ((await privateProbe.get()).get('value') !== 'created') throw new Error('Admin create/read failed')
    await privateProbe.update({ value: 'updated' })
    if ((await privateProbe.get()).get('value') !== 'updated') throw new Error('Admin update failed')
  } finally {
    await privateProbe.delete()
  }
  if ((await privateProbe.get()).exists) throw new Error('Admin delete failed')

  await db.doc(`accounts/${uid}/records/probe`).update({ value: 'updated by Nitro' })
  return { uid }
})
```

### Executed browser driver

`fireux-core-cdp.mjs`

```js
const [url, port] = process.argv.slice(2)
const target = (await (await fetch('http://127.0.0.1:' + port + '/json')).json()).find(tab => tab.type === 'page')
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))
let next = 0
const pending = new Map()
const errors = []
ws.addEventListener('message', ({data}) => {
  const message = JSON.parse(data)
  if (message.id) pending.get(message.id)?.(message.result)
  else if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails)
})
function call(method, params = {}) {
  const id = ++next
  const result = new Promise(resolve => pending.set(id, resolve))
  ws.send(JSON.stringify({ id, method, params }))
  return result
}
async function evaluate(expression) {
  const response = await call('Runtime.evaluate', { expression, returnByValue: true })
  return response.result.value
}
await call('Runtime.enable')
await call('Page.navigate', {url})
let clicked = false
for (let i = 0; i < 240; i++) {
  if (!clicked) clicked = await evaluate("(()=>{const button=document.querySelector('button');if(!button||button.disabled)return false;button.click();return true})()")
  const result = await evaluate("document.querySelector('#result')?.textContent")
  if (result && /^(PASS|FAIL)/.test(result)) {
    console.log(result)
    process.exitCode = result.startsWith('PASS') ? 0 : 1
    ws.close()
    process.exit(process.exitCode)
  }
  await new Promise(resolve => setTimeout(resolve,250))
}
console.log(JSON.stringify(errors, null, 2).slice(0,4000))
console.log(await evaluate("document.body.innerText.slice(0,1000)"))
ws.close()
process.exit(1)
```
