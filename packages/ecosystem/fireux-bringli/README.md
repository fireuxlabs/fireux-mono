<!-- packages/ecosystem/fireux-bringli/README.md -->
# Bringli

[Bringli](../../../projects/bringli/bringli-app/nuxt.config.ts) extends
[the native layer](nuxt.config.ts) for Core and the private ecosystem binding.
The [root](../../../projects/bringli/bringli-app/app/pages/index.vue) and `/workspace`
use the same Supplier Workspace. `/home` redirects to `/`.
The historical rollout and pricing pages have their own landing layout.

The [historical supplier layer](src/config/app/supplier-layer.ts) is separate.
The [native Supplier](../../extensions/fireux-suppliers/README.md) uses shared
Workspace navigation, Identity and Settings. Bringli requires sign-in for
private records and does not start anonymous sessions.
