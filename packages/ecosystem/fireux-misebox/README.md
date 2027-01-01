<!-- packages/ecosystem/fireux-misebox/README.md -->
# Misebox ecosystem

The native [Misebox App](../../../projects/misebox/misebox-app/nuxt.config.ts)
selects Kitchen, Workspace and [the Misebox layer](nuxt.config.ts). The layer supplies
the [Firebase binding](src/config/firebase/ecosystem.config.ts). The App opts into guest Auth.
See the [Misebox context](docs/ai/misebox-context.md) for ownership.
The [historical module](src/module.ts) depends on retired Core wiring.
Use the [Template One context](docs/ai/templates-context.md) for storefront work.

The inherited [`/users` page](app/pages/users/index.vue) uses Core’s
[AppUser collection](../../core/fireux-core/README.md#collection-and-detail-reads)
for the configured tenant. The [Misebox App page](../../../projects/misebox/misebox-app/app/pages/users/index.vue)
overrides it with the ecosystem User collection. Each requires its own approved target and origin.

## Misebox Item

Import the [hospitality presentation contract](shared/Item/item.ts) from
`fireux-misebox/item` and the [Detail component](app/Item/components/Detail.vue)
from `fireux-misebox/item/Detail.vue`. These imports work independently of the historical ecosystem layer.

A name is sufficient for the shared presentation. Owning records can supply an
ID and culinary information as they become available. Allergen status applies
to a named allergen. Missing information remains unknown, and confirmed absence
requires an explicit status. Supply a serving or quantity basis with nutrition.
The consuming App can compose production or procurement through Detail's
default slot. Record identity, storage and commands belong to their domain
owners. The [Misebox study](../../../projects/misebox/misebox-app/README.md#development-studies)
supplies the examples for this contract.

The [Misebox presentation](app/Workspace/components/Presentation.vue) exports
`fireux-misebox/workspace/Presentation.vue`. It frames the [Workspace shell](../../extensions/fireux-workspace/app/components/Workspace/Shell.vue)
with a supplied identity, permitted navigation links and a content slot.
The [App study](../../../projects/misebox/misebox-app/app/pages/docs/components/presentation.vue)
owns the fixed Kitchen read, signed-in Item and Menu reads and access states.
Identity reuses the Kitchen record. The [shared index](../../extensions/fireux-workspace/app/components/Workspace/WorkingIndex.vue)
and Menu detail stay inside the frame without editing controls.

A future public embed belongs on a Misebox route that supplies only an explicitly
approved, published customer Menu projection. It must never reconstruct a Kitchen
catalogue from that Menu or load private records, photos or account state.
No public embed is enabled.

[Interlaken Essen](../../../projects/misebox/interlaken-essen/nuxt.config.ts)
uses the existing language catalogue for category discovery. The public preview
has no verified seller directory, feed, account registration or store administration.
Check `/choufe` and its seven category links separately from historical Marketplace access.
The [account handlers](../../../projects/misebox/interlaken-essen/server/api/marketplace/)
remain unregistered. The [emulator test](../../../tests/interlaken-essen.test.js)
checks the App binding, registered caller, existing user or admin membership,
and isolation of private profile changes. The [personal account](../../../projects/misebox/interlaken-essen/app/composables/usePersonalMarketplace.ts)
uses Core authentication and account-scoped reads. Verify the complete
seller, account and moderation workflows with the intended App binding before
enabling those routes.

Use `pnpm --filter interlaken-essen run build` for a Node preview. To package the
Gen 2 function declared in [firebase.json](../../../projects/misebox/interlaken-essen/firebase.json),
run `pnpm --filter interlaken-essen run build:firebase`. Both commands replace
the App’s `.output` directory. Neither deploys it.
