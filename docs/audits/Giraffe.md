# Giraffe

Walking mode handoff — 2026-11-29. Proposed methodology; review before implementation.

## Purpose
FireUX Ignite should independently understand an industry and design a useful Workspace. Trace discovers industry needs; Giraffe groups them by user value; Workspace presents the capabilities and tools.

## Trace: discover the cards
Trace produces an inventory of industry requirements, classified by their nature (e.g. information or process), with the user, reason and evidence for each. The conversation mentioned three categories without settling the complete taxonomy; inspect the actual Trace contract. Do not prematurely design software. Think of Trace's output as a deck of cards.

## Giraffe: assemble the hands
Giraffe takes the deck and assembles useful hands according to the outcome and value delivered to the user, not simply according to the original classification.

1. Identify the user and desired outcome.
2. Group the requirements that cooperate to achieve that outcome.
3. Define a capability with a clear purpose and explain why the grouping creates value.
4. Introduce sub-capabilities only when useful; identify concrete tools for performing the work.
5. Trace each capability and tool back to the original requirements. Flag unmet needs, overlaps, uncertainty and dependencies.
6. Compare alternative groupings against user value and simplicity. A requirement can support multiple capabilities; reuse underlying information and mechanics, rather than duplicate them.

Example: ingredients, suppliers, stock levels, purchasing, stocktaking and wastage may together support Inventory Management. Ingredients may also support recipes and allergen compliance. This is illustrative, not a predetermined kitchen design.

## Workspace
A shared working environment with predictable navigation: Workspace → capability → optional sub-capability → tools. A capability may be a direct destination or grouping. Do not force extra levels. Apply the methodology across Kitchen, Project, Business, Property, Portfolio and Supplier, and future industries. Keep layout consistent, content industry-specific. Workspace composes existing entity mechanics; Project remains the reference for the four-file native pattern (model, create, read, require-read). Keep authorization and App designation separate from navigation.

## Codex: pick up this handoff
Review current main, the canon, Trace, Ignite and Workspace implementation. Identify the actual Trace input/output contract and where Giraffe belongs. Propose the smallest viable implementation, including Giraffe's inputs, outputs, grouping criteria, traceability and how Ignite can execute the method independently. Distinguish methodology from runtime infrastructure. Demonstrate it against Kitchen and a contrasting industry (e.g. Property), then outline how to validate across the remaining Workspace entity families. Map proposed tools to existing FireUX capabilities/extensions and identify genuine gaps. Explain any existing terminology conflicts or assumptions.

Return an architectural assessment and implementation sequence to the user before implementing. Do not add a new framework, speculative generic abstractions, duplicate entity mechanics, or change live data. Work with the existing main checkout; no new branches or worktrees, no deployment. The only change authorized by this handoff itself is this Markdown document.

Simple. Predictable. Honest.

## Appendix — Misebox context and outstanding decisions

This is the context leading into Giraffe, not additional implementation approval. Giraffe must remain industry-neutral; Misebox is its first practical test.

### Established architectural direction

- Project is the reference for native entity mechanics. Kitchen and Project models and creation operations were reported aligned at checkpoint adc9992d6d46cd6eeb0dff0a7f1d425ff46cc8e2. The four-file baseline is the entity model, create.ts, read.ts and require-read.ts. Additional files require a concrete reason.
- Workspace is a working environment that composes entity capabilities. It is not a replacement entity, ownership model or authorization mechanism.
- Compose Workspace discovery using existing entity collections and authorized readers. Deriving discovery from existing authority is the preferred direction; persisted AppUser associations remain an open decision. Do not make owned Project discovery dependent on AppUser membership.
- App deployment designation restricts the target independently of ownership and management authority.

### Misebox's current constraints

- Preserve La Tap Berne access and read-only inspection of Items, Menus and Services. Do not migrate live data or enable live writes as part of this exercise.
- Kitchen's historical compatibility is temporary. The deployment restriction belongs at the server acquisition boundary; Misebox-specific historical records and access associations should eventually move to the integration boundary when access can be preserved. Temporary review readers should eventually sit with maintained capabilities, using Kitchen authorization.
- The checkpoint reported successful type checks and signed-out endpoint checks, but did not repeat a fresh authenticated live browser test. Reverify before changing access mechanics.

### Questions to carry forward after Giraffe

1. What are the actual needs of a kitchen and hospitality operator? Begin with Trace's evidence, not the current sidebar. Candidate areas such as menu management, ordering, procurement, stock, workforce and compliance are examples, not predetermined capability boundaries.
2. Which needs belong together to create real user value? Compare alternative capability groupings and explain how users accomplish work through tools. Avoid mirroring Firestore collections in navigation simply because they exist.
3. Item versus Product: Item currently represents Kitchen sellable identity and terms; Product serves the App catalogue. Determine shared mechanics using a real cross-industry sale or enquiry, rather than forcing a common model.
4. Services: distinguish the Misebox commercial offering from reusable mechanics such as hosting, QR, kiosk, basket and pickup. Kitchen-specific timing, food fulfilment and hotel room context need their own treatment.
5. Workspace associations: keep discovery, selection, access and management authority distinct. Resolve derived versus persisted associations only with a demonstrated need.
6. After testing Giraffe against Kitchen, test a contrasting industry and then sweep all six Workspace-oriented entity families. Record similarities, differences and unknowns; do not extrapolate a Kitchen taxonomy into every industry.

Existing checkpoint references:
- docs/concepts/workspace.md
- docs/audits/2026-11-29-misebox-item-and-service-review.md

The above records the walking-mode discussion and earlier reported checkpoint, not a fresh repository audit. Codex should verify against current main. First review Giraffe, then return to the Misebox-specific questions. No implementation or schema migration is authorized by this appendix.
