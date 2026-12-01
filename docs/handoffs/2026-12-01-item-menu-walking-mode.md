# FireUX / Misebox — Walking Mode Architecture Handoff

Date: 2026-12-01

## 1. Development direction

Item → Item and Menu relationship → Menu → Services → Orders.

Establish the relationship before implementing Menus. Design first in the component studies, then verify the real application experience.

## 2. Universal Item

The agreed universal model is:

```ts
export type Item = {
  id: string
  name: string
  description?: string
  image?: string
  price?: number
  item_kind?: string
}
```

The consuming domain extends Item as needed. Misebox constrains item_kind to food, drink or merchandise. Currency comes from the wider commercial context; definitive ownership remains undecided. Item remains valid without a Menu, Recipe, Ingredient, Preparation or Service.

## 3. Item presentation

Use native Vue composition. FireUX supplies fundamental Item presentation; Misebox supplies domain-specific content through optional slots and components. Do not reintroduce a Catalogue abstraction or oversized form.

Component studies:
- FireUX: http://localhost:3000/docs/components/item
- Misebox: http://localhost:3001/docs/components/item

The normal La Tap Workspace at http://localhost:3001/workspace/ remains the real application review surface. No additional emulator is needed for local presentation examples.

The Food Item study explored ingredients, recipes, allergens, dietary classifications, nutrition, portions, variants, extras, choices and availability. These are candidates, not approved persisted fields. Distinguish owned information, associations, derived information and selling context. Preserve the illustrative nature of the design examples.

## 4. Decision — MenuItem

A Menu contains an ordered array of MenuItem objects, not merely an array of Item IDs.

A MenuItem is a lightweight packet representing an underlying Item within a particular Menu. It carries enough information to render the Menu without reading every underlying Item separately.

Agreed fundamental information:
- Item reference ID
- Name
- Description
- Base price before promotional offers and optional extras
- Optional image URL

Illustrative contract (exact naming to follow actual conventions):

```ts
export type MenuItem = {
  item_id: string
  name: string
  description?: string
  price?: number
  image?: string
}
```

This is a deliberate lightweight projection, not a complete copy of Item. Menu owns its own information and the organisation of its MenuItems. Grouping and any additional Menu-specific information are for the Menu study.

## 5. Decision — detail acquisition

The Menu presents its lightweight MenuItem collection. Selecting a MenuItem acquires the underlying detailed Item using its reference, following our existing Collection → Detail acquisition → DetailCard presentation pattern.

Fetch detailed descriptions, ingredient information, allergens, nutrition, choices and extras when needed, rather than embedding all detail in the Menu. Information needed for safe customer decisions must be available before ordering. Public acquisition must respect publication and customer access boundaries, not expose private Kitchen records.

## 6. Pricing

MenuItem carries the base selling price for its Menu presentation, excluding promotional discounts and optional extras. Item may provide a default price. Menu-specific pricing overrides are a possibility; exact inheritance and override mechanics are not decided.

Do not invent a fixed base price for mandatory-choice pricing. The distinction between fixed price, starting price, portions, variants, extras and promotional offers remains a subject for study.

## 7. Images

A MenuItem may carry the URL of the same underlying Item image. Do not upload separate physical images for each Menu placement.

The intended storage location is predictable and stable, conceptually kitchens/{kitchenId}/items/{itemId}/image. Prefer stable Item identity over mutable names (a proposed implementation detail). Check existing Firebase Storage conventions, URL/token stability and cache behaviour before implementing replacement. No new image management framework.

## 8. Source of truth

Item owns its fundamental identity and detailed information. MenuItem carries lightweight presentation information; Menu owns its organisation.

Deliberate denormalisation is accepted to avoid unnecessary reads. Refreshing copied fields, synchronization, publication snapshots and the boundary between current Item information, Menu-specific information and published information remain undecided. Do not silently introduce automatic synchronization, triggers or a publication workflow.

## 9. Next task

Inspect the existing historical Menu and MenuItem contracts and actual consumers. Compare them with the agreed direction.

Establish the simplest Item → MenuItem → Menu relationship in the component documentation studies:
- One underlying Item.
- A lightweight MenuItem packet.
- A Menu with several MenuItems.
- Selecting a MenuItem to acquire detailed Item information.

Reuse actual FireUX components where appropriate. Use illustrative local examples. Design and inspect the relationship before introducing persistence or full application functionality. Do not rush into a complete Menu editor.

## 10. Outstanding architecture work

At an appropriate checkpoint, audit native package structures across FireUX:
- Physical layer/ directories, distinct from public /layer exports.
- Inconsistent corresponding entity files.
- Temporary historical compatibility code.
- Mixed file responsibilities.
- Unnecessary component complexity.

Core and Product already demonstrate that physical layer/ directories are unnecessary. Verify the current state rather than assuming previously requested moves have been completed. Do not let the wider audit distract from the immediate Item/Menu study.

## 11. Constraints

Preserve completed local work before synchronizing with remote main. Verify actual repository state and keep normal browser review surfaces available. No live data mutations, migrations, deployment or speculative frameworks.

One repository. One branch: main. One worktree.

Simple. Predictable. Honest.
