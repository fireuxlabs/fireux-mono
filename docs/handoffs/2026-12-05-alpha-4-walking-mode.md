# FireUX Alpha 4 — Walking-mode handover

**Date:** 5 December 2026
**Repository:** fireuxlabs/fireux-mono
**From:** G (GPT) to C (Codex)
**Status:** Walking mode concluded; ready to resume working mode.

## Start here

This is a discussion handover, not implementation authority. Reconcile it with the current local worktree, prior handovers and `docs/roadmaps/fireux-priorities.md`. The saved Phase 1 checkpoint is `f0c559865`. C reported Phase 2 implemented and emulator-tested in the primary main worktree, with its source-review bundle prepared. G has not yet reviewed that unsaved source. Phase 2 still requires source review, developer approval and an authorised Git save. Phase 3 requires separate authorisation. Do not migrate, deploy or implement the future features below.

G and the developer collaborate on architecture and product direction; C implements and verifies approved tasks. Historical Alpha knowledge is evidence to recover selectively, not authority to import wholesale. Confirm which historical handovers have already been processed, what remains relevant and any unresolved contradictions. The remote documentation-only handover commit does not save Phase 2; reconcile it without overwriting local changes.

## 1. FireUX and the monorepo

- FireUX is an extension of Nuxt and an opinionated application architecture. Nuxt owns the native runtime; Nuxt UI supplies UI foundations; Firebase/Firestore provide infrastructure and persistence; FireUX supplies reusable UX and architecture; ecosystems provide domain functionality; apps compose products.
- Develop primarily for FireUX developers and our own apps now. External Nuxt module distribution is not a current priority. A future `fireux.app/modules` catalogue is an idea, not a deliverable.
- Modularity is a discipline even where reuse is not immediately required. Distinguish modularity, reuse and unnecessary generalisation.
- Core should contain central system functionality; do not promote something merely because it might be reusable.
- FireUX Workspace is the preferred home for shared Workspace management, ownership and operator permissions. The package boundary must be reconciled against existing source; enforce authority outside the UI, including on the server.

## 2. Component libraries

- Develop components organically alongside live library demonstrations, not a speculative catalogue. A component surviving outside its originating app tests independence.
- FireUX and Misebox should develop their own components and libraries alongside Nuxt UI (future surfaces include `fireux.app/library` and `misebox.app/library`). Misebox examples: Kitchen, Chef, KitchenItem, Station.
- Supply example data externally at the demonstration site; do not embed mock data in the component just for its demo.
- Display components generally receive data; calculation and data-fetching components are permissible when justified. No universal fetching rule agreed.
- The component library is not a Firestore emulator integration test environment.

## 3. Workspace, ownership and onboarding

- One Workspace manages one primary Entity. A Workspace Entity is simply an Entity with a Workspace, not a second persisted identity.
- Common navigation, management structure and experience are a design discipline across Workspace Entities. Domain capabilities remain specific; a Workspace can interact with other Entities.
- Initial Misebox direction: one Kitchen owner, potentially multiple operators; the same person can fulfil both roles. Owners can delegate and revoke access. No elaborate role-specific permission sets until needed.
- Professional Misebox Operators may manage several independent Kitchens, subject to subscription capacity and individual Kitchen authorisation. This is important to assisted onboarding and could become a profession.
- Prepare a Kitchen and its content before its owner joins. Public Kitchen directory publication requires both an owner and an operator (possibly the same person).
- Initial ownership verification is manual by email and developer approval; automate when justified. Authentication alone does not verify business ownership.
- Proposed onboarding route: any authenticated user may request ownership, as well as operator-assisted invitation; both subject to manual verification. The one-owner baseline was accepted.

## 4. Subscriptions — agreed working direction, flag for review

- FireUX supplies the underlying subscription system; individual applications determine tiers, prices, capacity and capabilities.
- A Kitchen is a Kitchen, not a Free/Pro/Business Kitchen. Separate Entity data, domain permissions and acting user's app subscription entitlements.
- Different users can manage the same Kitchen with different capabilities. Business-tier users may manage multiple Kitchens.
- Existing data created by an entitled operator continues to exist and appropriately authorised Free users can benefit from it. Creation/modification depends on their own entitlements and permissions.
- Developer explicitly requested review of this model as Misebox grows; commercial and technical feasibility is not settled. In particular ongoing service entitlements and operator departure are not resolved.

## 5. Entities, Records and capabilities

- Preserve native Nuxt spine and domain ownership; storage scope alone is not Entity classification. An Entity may be parent-scoped if it has meaningful identity and lifecycle.
- Kitchen, Project and Supplier are Workspace Entities. Ingredient is a canonical Entity. Recipe is an independent Entity. Menu remains a Kitchen-scoped Entity (publication and other domain behaviour). KitchenItem and KitchenStation are Kitchen-owned Records. MenuItem is a Menu-owned Record.
- Prefer MenuItem over historical MenuEntry terminology. KitchenItem is canonical within the Kitchen; MenuItem references it and supplies menu-context pricing, variants or presentation. Deleting a menu placement must not delete the KitchenItem.
- Developer does not currently see a need for standalone `useKitchenItem()`; consider retiring it during relevant approved migration, not now. Potential owner-context interfaces: `useKitchen().capabilities.items` and `useKitchenWorkspace().capabilities.items`. The precise Entity vs Workspace capability boundary remains open; these are examples, not final contracts. Record operations should not require unnecessary Workspace presentation state.
- A future demonstrated independent consumption requirement may justify a standalone Record composable. No compatibility wrapper or speculative architecture authorised.

## 6. Recipe — ownership flagged for review

- Recipes can exist independently of Kitchens: chef recipe books, private recipes, cross-Kitchen usage and potentially a dedicated public recipe app.
- Capture chef attribution, Kitchen provenance and Kitchen-use associations; visibility/publication is deliberate.
- The saved User-only ownership agreement needs review. Developer prefers recording the facts rather than deciding chef/employer intellectual property disputes. Attribution is not legal ownership. Editing, publication and operational authority still require an explicit contract.
- Existing approved-version and retained-use concepts are prior context; this discussion does not silently supersede them. Do not implement a Recipe migration.

## 7. Misebox as a Kitchen Operating System

The long-term product value is connecting purchasing, ingredient prices, recipes and yields, production economics, menus, sales, waste, stock and purchasing decisions. This is direction, not the current shipping scope.

### KitchenItem economics and MenuItem prices

- KitchenItem concerns production economics; MenuItem determines actual selling price. Do not assume a KitchenItem default retail price. Cost of goods, estimated production cost, break-even and margin-based target price are distinct concepts; exact costing methodology remains open.
- Calculate production costs from Recipe quantities/yields and appropriate ingredient price data. Supplier cost changes should affect estimated costs but never automatically change Menu selling prices.
- Distinguish stored data, calculated information and historical performance; showing it on a KitchenItem does not require storing everything in its document.
- Economics as a Kitchen capability is a proposal, not another Entity; its owner/Workspace interface and persistence boundaries are open.
- Track price and margin history. Small fluctuations need not interrupt operators; configurable significant-change alerts could be premium.
- Separate current catalogue prices for forecasting from actual purchasing prices for historical costing. Preserve sufficient history to support margin-over-time analysis. Actual performance and theoretical recipe cost should remain distinguishable.

### Waste, stock and purchasing

- Record wastage with item/ingredient, quantity or weight, reason, category, date, and financial impact where calculable. Example categories: storage/spoilage, preparation, overproduction, customer/plate waste. Tax/accounting treatment and exact taxonomy require verification. Staff meals, complimentary meals and donations are non-sale consumption, not automatically waste.
- Maintain theoretical stock from recorded operational activity. A human still performs physical counts; compare with theoretical stock to identify variance. Stocktakes and stock movements as Kitchen-owned Records are proposed, not final schema.
- Suggested supplier orders for human review/approval are agreed long-term direction, informed by expected stock, consumption and other relevant operational data. Do not silently automate purchasing.

## 8. Suppliers, document ingestion and ingredients

- Misebox must work even when suppliers do not participate. AI-assisted scanning/upload of delivery notes and invoices can build a Kitchen's observed purchasing catalogue: products, codes, pack sizes, dates and actual prices when available. A delivery note may not contain price; invoice can supply it. Historical purchase price is not a promise of a future price.
- The observed catalogue may be incomplete but can be sufficient for a Kitchen's operation. Confirm uncertain extracted information before treating it as trusted. Exact ingestion capability and existing AI implementation not verified.
- Developer proposes a "ghost supplier": a real shared Supplier Entity that has not been claimed or managed by the supplier. A supplier may later claim it rather than duplicate it.
- Kitchen–Supplier relationship owns private purchasing facts, including negotiated prices, discounts/specials, account details and delivery arrangements. Keep these private; never promote a Kitchen-specific special or discount to a shared supplier price.
- Shared product information may be contributed across Kitchens, separate from private commercial terms. Distinguish observed/incomplete catalogue from supplier-maintained catalogue. Specific provenance, matching and review contracts remain open.
- Canonical Ingredient (e.g. mozzarella) links to relevant supplier products. Existing saved architecture already identifies Ingredient as a shared culinary root. Preserve distinction between commercial Product identity, SupplierItem offer and Kitchen-specific purchasing facts; reconcile current Product/SupplierItem contracts rather than invent replacements.
- Potential ingredient directory: discover local shops and suppliers offering mozzarella, showing relevant product records. Developer recalls `misebox.app/ingredients`; current deployment not checked in this session.
- Comparable product suggestions and savings are an open idea; identical ingredient identity does not guarantee equivalent quality or specification.

## 9. Resume working mode

1. Read this handover and reconcile with prior handovers and local checkpoint, identifying conflicts and provisional decisions. Do not silently change canon or source.
2. Provide the previously prepared Phase 2 source and verification evidence to G for review. Report actual local status, changes, test evidence and known gaps.
3. Await developer approval and separate Git-save authorisation for Phase 2.
4. Confirm saved local/remote checkpoint after authorised save.
5. Phase 3 remains separately authorised only.

This file is the handover, not a new implementation phase or a claim that the discussed capabilities exist in source.
