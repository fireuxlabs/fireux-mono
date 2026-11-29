# Misebox Item and service review

Source baseline `178406f0a` and the preserved Item cutover history. The native
review pages are part of this worktree change. Historical runtime source is
present in the repository and remains outside the native Misebox layer graph.
The November Kitchen dump is dated evidence. Current live records were outside
the review.

## Product and Kitchen Item

| Concern | Native Product | Kitchen Item |
| --- | --- | --- |
| Persistence | `products/{productId}`, filtered by trusted `source_app_id` in the configured database | `kitchens/{kitchenId}/items/{itemId}`, scoped by the owning Kitchen |
| Sellable identity | Name, description, category, image and alt text | Name, description, photo and optional food/drink kind |
| Selling terms | Optional price/currency, published or draft, product or concept | Optional base price and currency, bounded choice groups with a full price or supplements |
| Visibility and availability | Public read requires `published` and matching App | Item has no publication status. Menu and offering own visibility, placement and service hours |
| Acquisition | Native Nitro public reads with explicit projection | Historical Workspace reads used the previous authenticated Firestore layer. The new native preview reads through Nitro and Admin |
| Transactions | Native Product slice provides catalogue reads | Historical Kitchen has guarded create, update and delete, and its former customer ordering resolved Item terms into an Order |

A wooden engraved sign, a standard metal part, a cappuccino and a pizza can each
own a sales name, photo, description and price. Choices, availability and ordering
are business needs that can apply to all four. Existing Product has no choice-group
model or ordering operation. The historical Item holds terms for a particular
Kitchen and has no reference to a root Product. Its model describes a
Kitchen-contextual sellable. The code does not establish whether a future shared
sellable needs one identity or a reusable identity with seller-specific terms.

## Exact models

### Current native Product

```typescript
export type ProductDocument = {
  name: string
  description?: string
  category?: string
  image_url?: string
  image_alt?: string
  price?: number
  currency?: string
  status: 'draft' | 'published'
  kind: 'concept' | 'product'
  source_app_id: string
}
```

### Item before selling-terms consolidation

Reference [`5a06d53b1`](https://github.com/fireuxlabs/fireux-mono/commit/5a06d53b1cfc78bd9bef03b6302d2c401edfdc40).
The `dishId` placeholder named the existing document identifier within the same
`items` collection. The old scheme had a separate `dishes` record family, still
visible in the [dated data snapshot](2026-11-23-kitchen-data-dump.md).

```typescript
import type {
  FireuxCreatedStamp,
  FireuxUpdatedStamp,
} from 'fireux-core/runtime/models/utils/stamps.model'

/** Kitchen-owned Item record. The reader supplies id from its path. */
export type Item = {
  id: string
  name: string
  description?: string
  /** One photographic image URL, delivered through the shared photo contract. */
  image?: string
  /** Older records may lack provenance; creation commands still write both stamps. */
  created?: FireuxCreatedStamp
  updated?: FireuxUpdatedStamp
}

export const ItemStorage = {
  shape: 'scoped',
  path: 'kitchens/{kitchenId}/items/{dishId}',
  collection: 'items',
  parent: 'kitchen',
  idParam: 'dishId',
} as const
```

### Item after consolidation and before reference cutover

Reference [`426219c59`](https://github.com/fireuxlabs/fireux-mono/commit/426219c594d7ca14034b13b0362e3d5a12585cac).

```typescript
import type {
  FireuxCreatedStamp,
  FireuxUpdatedStamp,
} from 'fireux-core/runtime/models/utils/stamps.model'

export type ItemKind = 'food' | 'drink'

export type ItemChoiceGroup = {
  id: string
  name: string
  min: number
  max: number | null
  pricing: 'full' | 'additional'
  options: Array<{ id: string; label: string; price: number }>
}

/** Selections are request state. */
export type ItemChoiceSelection = Record<string, string[]>

/** Kitchen-owned Item record. The reader supplies id from its path. */
export type Item = {
  id: string
  name: string
  description?: string
  item_kind?: ItemKind
  /** Base price for Items without a full-price choice group. */
  price?: number
  /** Denominates the base price and all choices on this Item. */
  currency_code?: string
  choice_groups?: ItemChoiceGroup[]
  /** One photographic image URL, delivered through the shared photo contract. */
  image?: string
  /** Older records may lack provenance; creation commands still write both stamps. */
  created?: FireuxCreatedStamp
  updated?: FireuxUpdatedStamp
}

export const ItemStorage = {
  shape: 'scoped',
  path: 'kitchens/{kitchenId}/items/{dishId}',
  collection: 'items',
  parent: 'kitchen',
  idParam: 'dishId',
} as const
```

### Item at the reset Git checkpoint

The reference cutover changed Menu entry references from `dish_id` to
`item_id` and the Item path parameter to `itemId`. Menu entries still use the
`items` child collection of each section. Separate legacy Dish records in the
dated snapshot remain historical. Data coverage was not verified against live
Firestore. The review change moves the pricing choice types to
`kitchen/utils/item-choices.ts` and re-exports them from the Item model; the type
shapes and persistence contract stay the same. The native Item route infers a
read projection and has no new persisted model.

```typescript
import type { FireuxStamps } from 'fireux-core/runtime/models/utils/stamps.model'

export type ItemKind = 'food' | 'drink'

export type ItemChoiceGroup = {
  id: string
  name: string
  min: number
  max: number | null
  pricing: 'full' | 'additional'
  options: Array<{ id: string; label: string; price: number }>
}

/** Selections are request state. */
export type ItemChoiceSelection = Record<string, string[]>

/** Kitchen-owned Item record. The reader supplies id from its path. */
export type Item = {
  id: string
  name: string
  description?: string
  item_kind?: ItemKind
  /** Base price for Items without a full-price choice group. */
  price?: number
  /** Denominates the base price and all choices on this Item. */
  currency_code?: string
  choice_groups?: ItemChoiceGroup[]
  /** One photographic image URL, delivered through the shared photo contract. */
  image?: string
  /** Older records may lack provenance; creation commands still write both stamps. */
  created?: FireuxStamps['created']
  updated?: FireuxStamps['updated']
}

export const ItemStorage = {
  shape: 'scoped',
  path: 'kitchens/{kitchenId}/items/{itemId}',
  collection: 'items',
  parent: 'kitchen',
  idParam: 'itemId',
} as const
```

## Relevant source inventory

Paths below are rooted at
[`packages/extensions/fireux-kitchens/src/runtime/`](../../packages/extensions/fireux-kitchens/src/runtime/).
These are the owners relevant to the sellable and its downstream consumers.

```text
ingredient/
  models/ingredient.model.ts
  utils/ingredient.ts
recipe/
  models/model.ts
kitchen/
  models/item.model.ts
  records/prep/preparations/preparation.ts
  records/menus/promotions/promotion.ts
  composables/useKitchenItemCollection.ts
  composables/items/
    item-usage.ts
    useItemActions.ts
    useItemEditorScope.ts
    useItemImageUpload.ts
    useItemUsage.ts
    useKitchenItemContext.ts
    useKitchenItemRead.ts
  server/
    mutation-targets.ts
    items/
      create.ts
      delete.ts
      flagship-projection.ts
      image.ts
      read-usage.ts
      record-input.ts
      update.ts
      usage.ts
    offerings/
      read.ts
      target.ts
  utils/
    item.ts
    item-catalogue-route.ts
    item-choices.ts
    item-identity.ts
    item-image-storage.ts
    item-preparation.ts
    item-pricing.ts
    item-specification.ts
    kitchen-ingredient.ts
    offering-policy.ts
    offerings.ts
menu/
  models/
    menu.model.ts
    menu-storage.model.ts
  records/sections/
    entry.ts
    section.ts
  components/
    Browse/Item.vue
    ItemChoices.vue
    ItemDetail.vue
    ItemDisplay.vue
    ItemImage.vue
    ItemPlacement.vue
  server/
    items/{remove,write}.ts
    manifest/choices.ts
server/api/
  menus/service/items.get.ts
  workspace/kitchen/
    items/
      index.delete.ts
      index.patch.ts
      index.post.ts
      usage.get.ts
      [itemId]/{flagship.patch,image.post}.ts
    menus/item.delete.ts
```

- **Create and edit.** The historical create command derives a stable slug ID
  from the name, checks authority and duplicates transactionally, validates
  selling terms and writes audit stamps. Update preserves the ID and explicitly
  accepts identity, selling terms and separately validated organization fields.
  The image command owns media upload. Optional station references are
  operational extensions, rather than requirements for the base Item identity.
- **Detail and collection reads.** The historical exact reader uses the scoped
  Item path, resolves identity and terms from the same document, and takes the
  ID from the path. Collection reads the same Kitchen child collection and also
  exposed transitional row/Dish shapes. `item-pricing.ts` defines the historical
  flat `price_options` and `add_ons` handling. The preview shows canonical
  groups and an invalid-group message. Historical dish reads also project
  stored flat options into choice groups.
- **Pricing and choice.** A full-price group requires exactly one choice and
  there can be at most one such group. Its option sets the initial price.
  Additional groups add amounts. Price, option and selection validation are
  separate from presentation. Menu publication checks sellable terms;
  promotions can supply a different offer. Placement does not own a price copy.
- **Delete.** The guarded Item delete checks usage and rejects Items referenced
  by Menus or Promotions. Removing a Menu entry retires the placement without
  deleting the sellable Item.

## Entity relationships

| Record | Identity and responsibility |
| --- | --- |
| Ingredient | Canonical culinary identity at `ingredients/{ingredientId}`. Kitchen-specific usage uses `kitchens/{kitchenId}/ingredients/{kitchenIngredientId}` to reference the canonical Ingredient. A canonical Ingredient has no Kitchen field. |
| Recipe | A Kitchen-scoped record under `kitchens/{kitchenId}/recipes`. It references Ingredient or Preparation inputs with quantities, holds method and expected yield, and can name its output Preparation. It records authored instructions. |
| Preparation | Reusable Kitchen-scoped output identity under `kitchens/{kitchenId}/prep-items`. May represent a sauce, component or prepared dish. Actual production and availability belong to separate operational records. |
| Dish | Historically a sellable record persisted under `kitchens/{kitchenId}/dishes`, including some prices and add-ons, and referenced as `dish_id`. A finished dish also has a culinary meaning in Prep. The reference cutover places sellable identity and terms in Item; this does not make each Item a Recipe or Preparation. |
| Item | Kitchen owns the sellable and its pricing. A coffee or bottled drink can be sold without an authored Recipe. Prep specifications and station relationships are separate operational concerns. |
| Menu | Kitchen-owned publication at `kitchens/{kitchenId}/menus/{menuId}`. Document Menus expose an attachment; interactive Menus have sections and placements. |
| Menu placement | Section-owned record at `kitchens/{kitchenId}/menus/{menuId}/sections/{sectionId}/items/{entryId}`. It references an Item or a promotion and owns local status and order. The same Item can belong to several Menus. |
| Product | Root catalogue identity in the configured App database. `source_app_id` is its publication scope. No Kitchen relationship exists in the native contract. |

## Service dependencies

- **Menu Hosting** packages file upload, public link and QR above the Kitchen
  Menu document tools. Its identity and publication mechanism could also be
  applied to trade documents. **Menu Express** adds a Misebox-owned assisted
  request and approval process over Menu preparation.
- **Collection Ordering** and **Kiosk Ordering** historically resolved public
  Menus and Items under Kitchen offering and hours rules, then submitted an
  Order to the same Kitchen fulfilment path. Customer checkout and the public
  Kiosk entrance were subsequently removed. Staff orders remain historical
  Workspace functionality, outside the new review. A terminal, basket and
  pickup are broadly applicable; Kitchen service timings, Eat in/Takeaway and
  its food fulfilment rules are domain-specific.
- **Delivery and Table** have published read-only Menu surfaces. The Table
  label is route context. **Catering Orders** was a roadmap candidate. The
  release evidence does not establish those as separate commercial offers.
- **Room service** shares Menu projection and uses a required room label.
  Guest access, stays and room charging are hotel-specific requirements absent
  from the read-only room route. Internal destination routing is a broader
  idea. **Website menu** links to published Menu browsing and embedding.
- The Services source reads persisted Kitchen `offerings`, which link Menu
  IDs and interaction configuration. The older Kitchen root `services` field is historical storage evidence and
  is a read-only fallback when the local Misebox offerings collection is empty.
  An enabled interaction says what is saved, separately from ordering or
  payment readiness. See [Menu and Orders](../concepts/menu-ordering.md) and
  [Misebox offer and service context](../../packages/ecosystem/fireux-misebox/docs/ai/misebox-context.md).

## Native Misebox review

The App routes are under
[`projects/misebox/misebox-app/app/pages/kitchens/`](../../projects/misebox/misebox-app/app/pages/kitchens/).
The parent composes the existing Workspace layout with Overview, Items, Menus
and Services. The nested pages use Core's `useAuthRead` with route-keyed
component instances. The Kitchen layer adds read-only GET handlers at
`/api/kitchen/[id]/items`, `/api/kitchen/[id]/menus` and
`/api/kitchen/[id]/services`, reusing the Kitchen Detail access check and any
designated deployment restriction. Native reads require ownership. On the
original Misebox target the verified account association supplies read access.
They support the configured emulator and local authorized Misebox reads,
return explicit field selections with private no-store responses, and are
bounded to 50 rows with an explicit truncation flag. For the local Misebox
target, an empty `items` collection falls back to `dishes` and an empty
`offerings` collection falls back to named root `services`. A saved section
title is displayed as context. It does not create a service row. No data migrations,
production writes or release steps are part of this pilot.

## Application comparison and open decisions

- **Holzworm:** Product catalogue is verified. Variants or collection orders
  need a demonstrated sales workflow. A Kitchen or Workspace is unnecessary
  for the public catalogue.
- **Michel:** A standard metal Product can be displayed with the same
  mechanics. Bespoke fabrication usually needs enquiries or quotes before
  price and fulfilment. Those workflows are proposals.
- **Bangin Coffee:** The repository shows an event-booking website. Kiosk and
  loyalty are requirements to explore. Stable coffee Items, their price and
  choices are relevant. A Kitchen Workspace depends on prep, service and
  fulfilment needs. App role depends on intended product adoption.
- **Bären:** Kitchen and published Menus fit the actual venue. Menu placements
  and named services have distinct responsibilities. Ordering or staff access
  still needs an authorized operational path. The existing production
  membership timestamp and staff authority dependencies remain open.

Before moving Kiosk or Ordering, establish who owns sellable identity and
seller-specific terms, whether non-food catalogues need reusable placements,
and what the first cross-industry order or enquiry actually needs. Keep
commercial packaging distinct from those technical decisions.
