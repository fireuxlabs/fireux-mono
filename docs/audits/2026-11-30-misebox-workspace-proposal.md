# Misebox Workspace proposal

- Date: 2026-11-30
- Status: theoretical product proposal for approval
- Source review baseline: `e66377f17` on `main`, with the existing uncommitted discovery packet

## Recommendation

Give an operator an Overview for the selected operation and a short navigation
list reflecting work they actually do. Begin product validation with **Menus &
Catalogue** and its **Menu Hosting** journey. Treat **Sales**, **Fulfilment**,
**Stock & Purchasing**, **Production**, **Food Safety**, and **People** as distinct
capabilities that can be adopted independently when they have the necessary
inputs. Add **Bookings**, **Sites & Equipment**, **Transactions**, and **Reports**
only where repeat work warrants an entrance. Let tools meet inside a workflow
through direct record links, visible handoffs, and clearly scoped actions.

Misebox can serve food and beverage work across preparation, production,
provision, trade supply and sales. The first product slice is the existing
Kitchen composition. The research identified other useful jobs. Each further
App or Workspace context needs its own verified entity, authority and
adoption path. The proposal neither adds another Workspace family nor requires
one operator to adopt every capability.

This is the completion of the Giraffe design cycle for this case. Approval
would establish product direction. It grants no implementation, schema,
release, commercial publication or live data authority.

## Evidence and method

The independent [Domain brief](2026-11-29-food-beverage-discovery/domain.md),
[public evidence packet](2026-11-29-food-beverage-discovery/public-evidence.md),
[Trace inventory](2026-11-29-food-beverage-discovery/trace.md) and
[Dealer handoff](2026-11-29-food-beverage-discovery/dealer-handoff.md) are the
unchanged research inputs. Card numbers below refer to that Trace inventory:
`I` for information, `C` for capabilities and `P` for processes. The evidence
documents industry work and its limits. Workspace labels, tools, boundaries,
and packaging in this proposal are a product interpretation. Jurisdiction,
operator frequency, severity and willingness to pay need separate validation.

Product alignment compares the [earlier product-aware findings](Giraffe.md#misebox-dealer-findings)
with the [native Misebox App README](../../projects/misebox/misebox-app/README.md),
the [Item and service audit](2026-11-29-misebox-item-and-service-review.md),
and the [Misebox scoped context](../../packages/ecosystem/fireux-misebox/docs/ai/misebox-context.md#native-reset-workspace).
The native read-only path through La Tap Berne shows Overview, Items, Menus
and Services through authorized Kitchen reads. Native Kitchen creation is
limited to the configured development emulator. The checkpoint verified
signed-out protection, and authenticated live access was not reverified there.
Historical source and earlier offers explain reuse potential. In particular,
the audit records Menu Hosting and assisted Menu Express, website/menu
browsing and embedding, read-only Table and Delivery surfaces, and retired
public Kiosk and Collection checkout. Historical staff Orders are a separate
reference. A saved service interaction establishes neither order acceptance
nor payment readiness. The map below does not describe a shipped Workspace.

## Align the hands to the product

| Product capability | Result and reason for the boundary | Supporting cards | Product alignment |
| --- | --- | --- | --- |
| Menus & Catalogue | Keep sellables and declarations accurate, assemble an offer and publish it where needed. Separate Draft and Published experiences; a document upload can publish on its own. | I07, I09, I10, I13 · C08, C14 · P05, P16, P18 | Native Item and Menu review are read-only. Document Hosting, publication and QR have historical evidence. Working native authoring and publishing need proof. |
| Sales | Turn an enquiry or cart into an accepted commitment, capture quoted terms and handle changes or remedies. | I12, I13, I21, I23, I26 · C08, C19, C21, C24 · P05, P18, P23, P24, P27 | No native order or quotation workflow established here. Consider historical ordering and commercial offer source as bounded references. |
| Fulfilment | Know what is due, make handoffs and resolve misses. A service team can accept a reliable external order reference. | I11, I17, I21, I23–I25, I32 · C15, C20–C23 · P12, P19, P20, P22–P26 | Current native Services is saved configuration inspection. Historical Orders and offering rules can inform execution. Current end-to-end fulfilment is unverified. |
| Stock & Purchasing | Buy and accept inputs and know available quantities. Combine navigation entrances by default while preserving separate commitment and custody responsibilities. | I07, I12–I17, I28, I31 · C06, C07, C09, C10, C29 · P04, P06–P08, P32 | Historical navigation holds Inventory, Purchasing, Receiving, Suppliers and Waste. Native adoption is unverified. |
| Production | Plan portions and batches, prepare the required output and record quantities and deviations. Keep cooking and batching together where one team owns execution. | I03, I04, I08, I10, I15, I18 · C05, C11–C13 · P03, P11, P12 | Historical Prep, Recipes and Preparations provide references. Native production is unverified. |
| Food Safety | Establish obligations and controls, verify them and handle holds or withdrawal. Expose focused checks where work happens and centralize oversight and response. | I01–I05, I09, I11, I16–I20, I33 · C01–C03, C14–C18, C30 · P01, P02, P10, P13–P17, P28, P33 | Historical control and Food Safety evidence. Current jurisdictional coverage and end-to-end traceability are unverified. |
| People | Ensure tasks have available, qualified people and secure an explicit handover. | I05, I06, I25, I29 · C04, C27 · P09, P10, P30 | Historical Team reference. Workspace access and role assignment remain independent of roster display. No native staffing suite established. |
| Bookings | Protect bookable capacity and pass agreed changes to delivery teams. Optional where availability and amendments are recurring jobs. | I22–I25, I27 · C21, C22 · P21–P24, P26 | Reservations for direct service and accommodation meal entitlements are partly inferred. Existing booking mechanics, including those outside Misebox, do not prove this workflow. |
| Sites & Equipment | Know location, operating readiness and repair status where these are operationally significant. | I01–I03, I11, I30 · C03, C15, C28 · P01, P13, P31 | Hygiene, readiness and fault response have evidence. Equipment installation, warranty and full maintenance management remain outside this scope. |
| Transactions | Reconcile charges, purchases and payments with supporting records and prepare a finance handoff. | I27–I30 · C25–C27 · P29, P30 | Historical finance, charge and sale evidence. An operational record view may be useful; general accounting, tax and payroll interfaces need separate authority and evidence. |
| Reports | Explain cost, waste, service or throughput from recorded facts. | I18, I21, I27, I28, I31 · C25, C26, C29 · P29, P30, P32 | Derived product proposal. Waste measurement is independently useful even with uncertain stock. Single-site use does not require a reporting suite. |

**Comparisons that changed the map.** Publishing and selling use a common offer
where available, and both can be adopted without the other. Within Stock &
Purchasing, procurement owns the order and supplier agreement. Receiving owns
the acceptance decision, and Inventory owns custody, movements and balances.
Their tools can sit together for one operator or use separate entrances for a
central buyer and a receiving site.
Sales and Fulfilment can appear as one short order-to-handoff path. They remain
independently usable when a site handles external orders or merely receives an
agreed commitment. Bookings earns a destination when capacity has to be held and
amended separately from an order. Meal, event or service requests can stay on
their existing record when there is no separately managed capacity.

Buyer and supplier identities can be referenced by quotes, purchases and
orders. Contacts, messages and changes should appear where a decision is made.
A dedicated CRM, Inbox, marketing suite or operations queue requires evidence
of a separate recurring job. Live work queues can compose the views of the
operations that already own the records. Where Product and Kitchen Item overlap,
preserve their existing ownership. Test whether an independently sold
catalogue entry and Kitchen-specific size, pricing and modifier terms have
matching invariants before proposing any shared sellable model.

## Proposed Workspace navigation

The tree is the **available** destination map. Overview is the default after an
authorized selection. For a one-entity deployment the App can offer one direct
entry, checked by the server. For several entities, link to the verified
discovery UI when available. This proposal assumes neither a new selector
registry nor persisted `AppUser.workspaces`. A non-operational/public App can
expose a published destination without any Workspace. Only show destinations
that are enabled and relevant to the selected entity and App. A user who can
read a page may still lack authority for any action on it. A default is the
first useful surface when that capability is adopted, not an instruction to
show every page from day one.

| Workspace destination | Default landing | Optional sub-capabilities and concrete tools |
| --- | --- | --- |
| **Overview** | Selected entity, readable status, enabled destinations | Due work and exceptions linked to their owner, with freshness, blocked and unavailable states. A compact inspection summary for a read-only Workspace. |
| **Menus & Catalogue** | Menus for the initial Kitchen reference, otherwise the relevant offer list | **Items** for sellable name, choices and terms. **Menus** for documents, structured lists and placements. **Publishing** for upload, preview, publish, replace, withdraw, public link and QR. **Declarations** can appear at offer level where needed. |
| **Sales** | Accepted and pending orders where intake exists, or Enquiries & Quotes where sales are advisory | **Enquiries & Quotes** for needs, specifications, sample references, price and expiry. **Orders** for creation, confirmation, agreed amendments and channel context. **Customer remedies** stays an order or service action until follow-up requires a separate queue. |
| **Fulfilment** | Work due by collection, dispatch or service period | **Direct service** for sequence and handover. **Collection/Dispatch** for pick, pack, readiness, custody and proof. **Scheduled provision** for event, contract and meal-period task lists and exceptions. **Services** for enabled channels, associated offers, eligibility and service timing where that configuration becomes actionable. |
| **Stock & Purchasing** | Availability and receiving exceptions where both are adopted, otherwise the active tool | **Purchasing** for comparison, quote, purchase order and substitutions. **Receiving** for inspection and discrepancies. **Inventory** for counts, movements, condition, allocation and waste measurement. Supplier detail links to the relevant partner record. |
| **Production** | Today's prep or batch work | **Recipes & Specifications** for quantities, formulas, yield and approved versions. **Planning** for meal/production requirements and portions. **Execution** for jobs, measurements, outputs and deviations. |
| **Food Safety** | Outstanding checks, holds and actions | **Obligations** for activity/site records and inspections. **Checks & Actions** for controls, records and corrective action. **Traceability** for lots, custody and withdrawal. Keep allergen source review linked from catalogue and production tools. |
| **People** | Coverage and current assignments | **Team** for contact/role or links to their authoritative record, skills and qualifications. **Scheduling** for availability, assignments and handoff. Recruiting can be an independent tool where validated. |
| **Bookings** | Upcoming commitments and capacity | **Reservations & Events** for holds, timing, amendments and handoff. **Entitlement/account references** only when an authorized external owner provides them. |
| **Sites & Equipment** | Readiness issues where multiple locations or critical equipment justify it | Location and equipment details, work area and storage references, fault escalation, out-of-use status and return-to-service checks. May sit under operation settings where rarely used. |
| **Transactions** | Open charges, purchases and reconciliation where money is recorded here | Receipts and charges, authorized remedies or payment references, budget allocations and accounting export where useful. |
| **Reports** | A small set of sourced measures relevant to the adopted capabilities | Costs, waste, yield or service measures with source, time period, unit and unknown-data status. |
| **Settings** | Operation identity and enabled capabilities | Trading details, operating locations and channels, publishing destinations, and links to the owners of access and integration settings. Settings provide context for work. They sit outside the capability model. |

The initial read-only native tabs stay as described in the App README. A
future Menus & Catalogue entrance can bring those tools together if approved.
Services here describes channel configuration used by ordering or fulfilment.
A **commercial offering** is separate from that operational configuration
and belongs to the App's public presentation. Do not move authority or stored
records because a link moves in the proposed navigation.

## Connected workflows and authority

These are theoretical walkthroughs over the cited cards. Each handoff needs
an owner and a minimal, independently usable payload. Draft changes stay
with the owning actor. The receiving role checks current authority, context,
revision and eligibility before accepting. Missing source data is shown as
unknown or blocked. An unauthenticated, unauthorized, expired, wrong-App or
out-of-scope request reveals no protected details and cannot change state.

| Walkthrough and cards | Happy path and handoff authority | Exception and safe result |
| --- | --- | --- |
| **Publish and replace a document Menu** (I07, I09, I10 · C14 · P16) | An authorized operator supplies a source document, confirms which version to publish and generates a public link and QR. The owning publisher projects just the published version. A preview remains separate from the public link. | Failed upload or rejected revision leaves the previous published version available. Remove/withdraw requires publication authority. A QR resolves the current public link or a clear unavailable state, and never exposes a protected draft. A published Menu does not enable orders. |
| **Approve a substitution from buying to production and sales** (I08, I09, I14, I15, I19 · C06, C09, C12, C14 · P06, P08, P11, P16, P18) | The buyer records what was ordered. Receiving checks actual units, condition and provenance. Stock records accepted quantities and lot where relevant. The production owner assesses the substitution. The declarations owner approves an updated source before affected offers or orders use it. The Sales owner confirms material changes with affected buyers. | A missing or unresolved declaration blocks affected publication or service approval. A rejected line never becomes usable inventory. An existing accepted order retains its agreed terms; the owner records a new agreement or cancellation. Staff can still use unaffected stock and offers. |
| **From quote or order to fulfilment** (I13, I21, I23, I25–I27 · C08, C19–C22, C24, C25 · P05, P18–P24, P26, P27, P29) | Sales agrees an offer, quantity, destination and time. Fulfilment accepts the commitment from a known source, checks readiness and records a pickup, delivery or served handoff. Finance, where enabled, consumes a verified event to reconcile the charge. A fulfilment-only adopter can supply an authorized external order record. | Capacity or eligibility changes require confirmation of new terms. A delay or partial handoff stays visible with a named responsible role. Repeated callbacks or manual entry cannot count handoff or payment twice. A refund is a separately authorized monetary action and never inferred from an operational complaint. |
| **From batch completion to hold and withdrawal** (I11, I16–I20 · C12, C15–C18 · P11, P14, P15, P17, P28) | A production worker records results and input/output links. The authorized assurance role decides release or hold using the applicable controls. A distribution record links lot, quantity and recipient. The withdrawal owner can identify affected recipients, stop supply and record notification and disposition. | Incomplete lot history remains visibly incomplete. An out-of-limit batch stays held until a responsible party records disposition. No successful recall or compliance claim follows just from completing a checkbox or sending a message. |
| **Change a booked service or meal period** (I10, I22–I25, I27, I32 · C05, C20–C23 · P21, P23–P26) | The booking owner records confirmed capacity and approved changes. The service planner accepts revised volume and timing. The party authorized for dietary or guest/account instructions supplies only the practical details needed by the service team. An accounts owner reconciles a supplied charge reference. | A disputed entitlement, unclear dietary instruction or unapproved change escalates to its authority. Do not guess instructions, overbook capacity or silently charge the guest. Pass minimum necessary information across the boundary. Individual meal matching and recurring contracts need specific operator validation. |

## Independent adoption and commercial packaging

A capability is a useful area of work. A tool is an action or view used in that
work. A commercial offering packages a verifiable customer result with a defined
starting point and support boundary. Navigation size, data objects and paid
tiers do not determine one another. The independent handoff documents the work.
It contains no evidence of demand for separate products or willingness to pay.

| Candidate | Smallest useful contract and dependencies | Decision |
| --- | --- | --- |
| **Menu Hosting** | Authorized upload, preview, public link and QR for a document Menu. A supplied document is sufficient. Version, withdrawal and usable public read need verification. Structured Items, Workspace adoption, and ordering can stay off. | Recommend as the first outcome to validate. Historical offer and source support the direction; the native slice, support terms and price still require verification. |
| **Menu Express** | Assisted preparation and operator approval from a supplied document. A verified result may feed publication or be returned as a completed preparation. | Keep separate from the basic hosting promise. Preserve the historical distinction while responsibility, support effort and current workflow are validated. |
| **Structured Menu or Catalogue publishing** | Offer terms and placement data plus an approved publication pathway. A user can supply accurate records without adopting Production or Inventory. | A useful optional step up from hosting. Treat website embedding and QR as delivery options. Validate demand and retained audience behaviour before packaging separately. |
| **Order intake with fulfilment** | Current offer and eligibility, accepted terms, available team or external fulfilment responsibility, exception handling and verified payment only if charged. Intake-only needs a verified handoff; fulfilment-only may take authorized external commitments. | Test one collection channel first if evidence supports an operator need. Kiosk, Table, Delivery or room integrations add channel-specific policy and need independent proof. Existing read-only displays and historical ordering do not establish readiness. |
| **Trade Order Desk** | Start with a buyer need, a trustworthy specification and agreed terms. Provide a quote and, where adopted, hand the accepted order to the responsible team. | Candidate from the earlier product proposal. Validate whether advisory quotes alone provide enough recurring value. |
| **Stock & Purchasing** | Start with an external purchase order for receiving, or an opening count for stock control. Add order drafting when the same operator owns replenishment. | Candidate bundle. Test whether fewer discrepancies or less re-entry justifies adopting the combined flow. |
| **Batch Production & Traceability** | Start with approved specifications and reliable inbound lot references. Link actual inputs to outputs and destination records. | Candidate bundle. Exercise incomplete inputs and withdrawal before describing traceability coverage to buyers. |
| **Event Bookings & Quotes** | Start with a defined capacity, buyer request and quote owner. Pass an accepted commitment and later amendments to the delivery team. | Candidate bundle. Test whether one operator can adopt bookings or quotes independently and how an external deposit or a recurring contract changes the promise. |

Reusable FireUX mechanics include native layout composition, entity acquisition
and authority, publication/link/QR, bounded references and known interface
patterns. Their availability does not prove that a specific operational
workflow has been delivered. Food handling, allergen declarations, portion and
yield rules, food service timing, substitution decisions, location and
channel-specific fulfilment are domain requirements. A merchant or operator's
authorization remains separate from the existence of a generally useful tool.

## Evaluation and approval recommendation

| Question | What this run supports | What still needs proof |
| --- | --- | --- |
| Can discovery stay independent of product structure? | The frozen domain brief, evidence, Trace cards and Dealer hypotheses preceded product alignment. Several hands map into one destination and several destinations share one card without copying records. | Repeat with another domain and independent reviewers. Confirm the exercise is reproducible and not dependent on a pre-selected taxonomy or an automated runtime. |
| Does the Workspace make the work findable? | The proposed destinations have an observable job, a default, optional branches and linked actions. Current Kitchen inspection supplies a concrete narrow baseline. | Walk signed-in operators through publish/replace, a late change and a denied action. Record where they start, what they expect, which context they lose, and whether two roles agree on who owns a handoff. |
| Can users adopt parts independently? | Documents or external commitments can start some bounded journeys. Declared dependencies explain when a capability needs a prerequisite record or another actor. | Validate standalone document publishing first, then a trade quote or fulfilment from an external record. Note any manual re-entry, unreliable reference, stranded exception or missing authority. |
| Are release and commercial promises justified? | Menu Hosting has the strongest prior product evidence. The source separates it from assisted preparation. | Confirm current authorized browser journeys and publication controls before release. Test support effort, live audience behaviour and willingness to pay before claiming a separate offer or commercial readiness. |
| Does the map survive high-consequence exceptions? | Card-backed examples make authority, uncertainty and stop conditions explicit in the design. | Test with fixtures and then authorized operator evidence. Missing evidence must remain visibly missing in lot tracing, disclosures, substitutions, guest/meal instructions, settlements and withdrawal. |

For the first validation, compare both journeys with the operator's current
way of working:

- **Menu Hosting:** An operator can publish and replace a document from the
  supplied file. A customer using the original shared link or printed QR can
  open the replacement. A failed replacement leaves the prior version public.
  Record time, failed attempts, support needed and willingness to use it again.
- **Ingredient substitution:** Two people playing different operational roles
  can identify who owns the current decision, follow the same affected record
  and tell whether the downstream recipient acknowledged it. An unresolved
  declaration prevents the affected offer from going live. Record duplicate
  entry, lost context and missed notifications.

### What Giraffe demonstrated and what the method still needs

Giraffe carried one frozen industry handoff through product alignment,
presentation and a reasoned evaluation in one pass. Trace references make
the choices reviewable. The design shows where one capability can stand
alone, where work crosses capability boundaries and where a proposed
destination can be omitted. This demonstrates proposal quality and continuity
between stages in one case. It leaves usability, product value and transfer to
other domains unproven.

| Gap in the method | What this case exposed | What a subsequent validation should record |
| --- | --- | --- |
| **Evidence sufficiency** | A card can support the existence of a job without establishing its frequency, severity or buyer demand. Granularity varies across the deck. | The actor, context, evidence strength, disagreement and unanswered question behind each material product decision. Review with practitioners from the affected roles. |
| **Comparing designs** | The same hands support coherent alternative navigation and adoption patterns. A desk walkthrough cannot establish which one is easier to use. | Run the same tasks against competing designs. Capture starting point, wrong turns, time, repeated entry, handoff ownership and exceptions recovered. Use the operator's current process as a baseline. |
| **Independent adoption and ownership** | A workflow can look standalone while depending on reliable input, an external approval or a downstream team. | Minimum usable inputs, external commitments, who may act, what happens if a prerequisite fails and who can resolve it. Verify these with the people exchanging the records. |
| **Feedback and progression** | A completed proposal is reviewable. The method still lacks an exercised path for deciding where failures send the work next. | Attach each validation result to its product decision and source cards. Feed missing industry facts back to Trace, grouping problems to Giraffe, and interaction problems to Presentation. Route product trade-offs through the approval gate and send only approved scope to Ignite. |

**Recommend approving** the product boundaries and optional Workspace map as
a direction for validation, and document Menu Hosting as the first standalone
outcome to prove. Preserve Project's native entity pattern, the current
La Tap read-only experience and private App designation. Use
[Ignite's dependency guidance](../handoffs/2026-11-20-entity-core-dependency-ordered-ignite.md#clarification-from-the-stable-example--structure-is-not-build-order)
for any later delivery plan. Navigation order and the order of implementation
answer different questions.

**Decisions to bring together for approval:** whether Menu Hosting remains the
first pilot and which venue supplies its publication evidence; whether
Purchasing and Stock share an entrance for the first adopter; and which
one order/fulfilment adoption contract should follow. Defer Bookings as a
default destination, packaging or pricing other services, and shared
Product/Item data decisions until a concrete operator journey justifies them.
The next bounded work after approval is an operator walkthrough and validation
plan for the first pilot. The implementation sequence, estimated costs and
release checkpoint require their own review.

**Remaining evidence gaps:** consistent operator acceptance; traceability from
inputs to recipients; recurring contracts and multi-party handoffs; beverage,
retail and delivery exceptions; booking and hospitality entitlement or charge
interfaces; and what lies at the edges of farming, equipment warranties,
clinical care and full accounting or lodging. The process has demonstrated a
source-traced proposal, explicit capability boundaries and candidate adoption
paths. Market demand, product usability, runtime Giraffe/Ignite integration
and industry transferability remain unverified.
