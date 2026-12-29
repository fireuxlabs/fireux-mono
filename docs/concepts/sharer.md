<!-- docs/concepts/sharer.md -->
# Sharer ecosystem map

Updated: 2026-08-27
Ref: 1813a2f9e
Role: map, not canon

## Purpose

Map the Sharer ecosystem, its free global App, and its branded tenant-App
product boundary.

## Links

- Parent: `fireux-mono.md`
- [Scoped context](../../packages/ecosystem/fireux-sharer/docs/ai/sharer-context.md)
- Runtime package: `runtime-package.md`
- App configuration: `app-config.md`
- Tool provider: `tool-provider.md`
- Brand assets: `brand-assets.md`
- Product language: `product-language.md`

## Family and nearest siblings

- Family: ecosystem identity/config runtime packages under
  `packages/ecosystem/fireux-*` and their registered global/tenant Apps.
- Nearest ecosystem sibling: `fireux-slap` for a small experience-led global
  App; nearest tenant sibling: Yellow Velo for a separately branded tenant App.
- Must match: Core ecosystem wiring, explicit Firebase binding, named database,
  App registry authority, global/tenant roles, Hosting configuration, complete
  App-owned asset families, PWA behavior, and guard coverage.
- May differ: Share Profile records, ordered link behavior, public sharing
  presentation, free Sharer attribution, and tenant-specific brand composition.

## Product boundary

Sharer owns one persistent `share_profiles/{appId}` document per App.
The global App exposes its links at `/shared`. Kjordi uses its tenant root.
Both surfaces display the same ordered fields, independent of Firebase sign-in.
Only the running App may supply the ID. The read-only transaction checks
active App admission before reading the document and returns validated public
links. It never lists profiles or returns audit fields.

Each link opens its destination directly. A visitor can also display a code
generated locally by Go QR. A rendering failure leaves the link available.
The native Apps do not register the historical admin editor, write handlers
or optional social statistics. Enable those capabilities only after verifying
their respective authority and provider contracts. Dynamic handle routing
and installable App packaging remain product targets.

## Current source and guards

- [Native layer](../../packages/ecosystem/fireux-sharer/nuxt.config.ts)
- [Public projection](../../packages/ecosystem/fireux-sharer/server/api/share-profile.get.ts)
- [Go QR renderer](../../packages/extensions/fireux-go-qr/src/runtime/utils/url-qr.ts)
- [Emulator checks](../../tests/sharer.test.js)
- `projects/sharer/sharer-app/nuxt.config.ts`
- `projects/sharer/kjordi/nuxt.config.ts`

The [Rules template](../../packages/ecosystem/fireux-sharer/src/config/firebase/firestore.template.rules)
names a historical output path. Verify deployed policy separately before release.

## Delta register

| Difference                                                                      | State      | Reason or alignment trigger                                                                                                                              |
| ------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sharer is a domain ecosystem rather than an Apps That Slap tenant               | `accepted` | Sharing profiles and customer PWA creation define the parent product family and its commercial boundary                                                  |
| The free App uses `sharify.web.app`                                             | `accepted` | `sharer.web.app` is reserved by another Firebase project; Sharer remains the stable product and technical key                                            |
| Kjordi owns a separate tenant App and Hosting site                              | `accepted` | The premium product is a customer-owned branded PWA, not a themed route in the global App                                                                |
| Kjordi has no App-local profile content                                         | `accepted` | Tenant and non-tenant social links use the same persisted Share Profile model; the tenant App owns identity and presentation, not a parallel data source |
| Go QR renders the selected URL locally                                  | `accepted` | Sharer owns the social target and interaction; Go QR owns QR rendering                                                         |
| Share Profiles use one App-keyed document with a read-only public projection | `accepted` | Tenant and global Apps use the same persisted model while App identity remains the ownership and presentation boundary                                   |

## Verification and maintenance

Build or type-check changed package contracts and smoke-test affected root routes. Update this map when Share
Profile authority, the free/premium boundary, or QR dependency direction
changes. Keep profile content and temporary launch state out of this map.
