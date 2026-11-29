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
