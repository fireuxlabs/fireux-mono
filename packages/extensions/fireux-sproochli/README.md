<!-- packages/extensions/fireux-sproochli/README.md -->
# fireux-sproochli

Updated: 2026-11-16
Role: package entrypoint; implementation authority remains current source and guards

`fireux-sproochli` gives a host App Sproochli language selection, Menu
localization models, server-side provider transport, and host-local cache and
translation-memory helpers.

`seedSproochliText` prepares source text and existing translations for local
forms. It is synchronous and makes no provider calls. Kitchen Recipe and Prep
Item creation use it before their existing protected commands.

Sproochli localizes food content in context. Menu generation preserves dish,
ingredient, preparation, dietary, and allergen meaning; it is not a
word-for-word substitution seam. Generated output remains unreviewed and must
not be presented as reviewed safety, legal, or brand copy.

The [standalone preview](../../../projects/fireux/sproochli/nuxt.config.ts)
uses the language picker on `/menus` with the two existing EN and GSW strings.
The App leaves the historical translation and tool handlers unregistered.
Their provider identity, storage access and AI billing must be reviewed
before activation. The [service-account check](../../../projects/fireux/sproochli/server/utils/sproochliMenuProviderAuth.ts)
uses Google’s token verifier and checks the configured audience and host scope.
The [local test](../../../tests/sproochli.test.js) substitutes the verifier.
It checks claim handling, not live token acceptance. Metadata reads require the
`sproochli` database and return only published language labels and directions.

## Ownership

- The host owns its canonical content, `sproochli` Firestore database, cached
  translations, translation memory, authorization, and public projection.
- The central Sproochli provider owns bounded translation generation. It has no
  host database credentials and performs no host persistence.
- The browser selects a language. It never invokes the billable provider or
  writes translation records.

Server cache and memory readers accept optional Core live-projection sources.
They declare their existing exact cache, fingerprint-query and memory dependencies;
hosts pass the read scope instead of copying Sproochli storage paths or installing
listeners. This changes neither cache provenance nor provider and write authority.

The installation invariant is: **one installation, one scoped host identity,
host-owned storage, centrally provided translation intelligence**.

## FireUX host registration

Adding `fireux-sproochli` to `app.modules` enables the package. It does not
complete production registration.

A production FireUX Firebase SSR host also requires:

1. a dedicated host SSR service account bound through the host ecosystem's
   `ssr.serviceAccount`;
2. a server-only named Firestore database called `sproochli` in the host
   Firebase project;
3. the minimum host-local IAM required for that server to use its own storage;
4. `SPROOCHLI_MENU_PROVIDER_ENDPOINT` and
   `SPROOCHLI_MENU_PROVIDER_OIDC_AUDIENCE` set to the same exact HTTPS URL;
5. a matching central `SPROOCHLI_MENU_PROVIDER_SOURCE_SCOPES` grant containing
   the service-account email, host project, database, and permitted App ids;
6. a guarded deployment and live checks proving anonymous rejection and an
   authenticated call from the deployed host identity.

Do not use service-account keys, default compute identities, browser secrets,
Firebase CLI aliases, or provider access to host Firestore as shortcuts.
Non-secret deployment values belong in the App's `firebase.runtime-env.json`;
secrets and credentials do not.

Misebox is the current host-registration reference. General idempotent host provisioning is
still to be packaged as Sproochli onboarding, so new hosts must not copy
Misebox-specific identifiers.

## External hosts

A future WordPress or non-Google adapter may use a signed installation
credential instead of Google OIDC. It must retain the same registration
boundary: one server-verifiable installation principal scoped to the declared
host and host-owned storage. The authentication adapter may differ; ownership
and authorization do not.

## Current authority

- [Provider-family boundary](../../../docs/concepts/tool-provider.md)
- Localized-field preparation: `src/runtime/utils/translation-seed.ts`
- Host identity: `src/runtime/host.ts`
- Host persistence: `src/runtime/server/menu/`
- Provider client: `src/runtime/server/menu/provider-client.ts`

## Reviewed and generated copy

Apps choose where translation is enabled. Apps and domains own canonical
source copy and reviewed publication. Generated translation stays separate
from approval. Kitchen Menus retain canonical Default content regardless of
language selection. The host serves complete cached variants or uses its
authorized server generation path on a cache miss. A failed or incomplete
read does not establish availability. Interlaken Essen owns its reviewed
locale pack and localized site-shell copy.

A standalone server-side API-key offering remains a proposal. It would
need its own authentication, usage limits, billing and scope. Existing host
registration retains the server principal and host-owned storage rules above.
