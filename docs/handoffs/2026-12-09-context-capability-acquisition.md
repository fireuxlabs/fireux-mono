# Context, capability acquisition and Workspace alignment

2026-12-09 · Walking-mode discussion handover
Baseline: `a38acc0e4f95fd0ed669e4796ab6e4e3f8f923e6`
Status: agreed product direction, proposed composition details and outstanding
implementation work. Not a completed implementation or a new architecture.

Read [AGENTS](../../AGENTS.md), the [Workspace Foundation checkpoint](2026-12-08-workspace-foundation.md),
[Workspace](../concepts/workspace.md), [Entity contracts](../concepts/entities.md),
[Shape context](../ai/giraffe-context.md), and [Ignite context](../../packages/extensions/fireux-ignite/docs/ai/ignite-context.md).
Shape is the current repository name for Giraffe.

## 1. Agreed proposition

FireUX takes human context and turns it into a SaaS operating system by
composing established mechanics and fulfilling the additional capabilities
needed by that context. The question for discovery is:

**What extra does an Operator need to operate an Entity within this context,
beyond what FireUX already provides?**

The common language is intentional. Discover shared semantics rather than
inventing new terminology or architecture for every domain.

| Operating system | Workspace Entity | Operator |
| --- | --- | --- |
| FireUX — Project operating system | Project | Project Operator |
| Misebox — Kitchen operating system | Kitchen | Kitchen Operator |
| Granite — Portfolio operating system | Portfolio | Portfolio Operator |
| BuenoHost — Property operating system | Property | Property Operator |
| Bringli — Supplier operating system | Supplier | Supplier Operator |

Project is the minimal, industry-neutral reference for the generic operating
experience, not a claim that the existing FireUX App has no specific capabilities.
The common mechanics are the intended baseline, not verified implementation
parity. Context determines the additional capabilities; industry language and
culture can refine their presentation when useful.

Start with one Entity. A Portfolio with one Property and a Kitchen with one
Menu are useful. Do not force identical domain cardinality, storage, lifecycle
or authorization simply because their presentation is comparable.

The operating-system ecosystem Apps should offer a Workspace-first entry
experience, including useful empty states. FireUX.app retains a traditional
platform landing and an entrance to its Project Workspace. Customer-facing
and branded Apps have their own appropriate experiences. Granite's documented
current public directory root is not yet aligned with the intended direction.

## 2. Context to capabilities

- Context is the input; industry knowledge is supporting evidence, not the
  prerequisite for operating the generic Workspace.
- Trace discovers information, required abilities and processes. Preserve
  evidence, limitations and the original cards.
- Giraffe/Shape groups those cards around operator outcomes, evaluates
  alternatives and identifies capability, tool and offering candidates.
- Human judgement follows independent discovery. Practitioner preferences
  are valuable input, not universal architectural rules. Preserve the
  independent result before product alignment.
- Ignite reconciles the approved capability needs with existing FireUX
  mechanics and the library. Distinguish a semantic match, a configuration
  or composition variation, and genuinely missing behaviour. Do not introduce
  a new abstraction solely because two names look alike.
- Fulfil the supplied context first. Broader industry opportunities and
  search-demand enrichment are future refinements, not gates to delivery.
- Reuse existing components, composables, models and trusted operations.
  New fulfilled behaviour should become reusable where actual consumers
  demonstrate a common responsibility.

Known context: compose the existing operating system or appropriate App
experience. Unfamiliar context: discover the delta, then fulfil the missing
capabilities. A minimal Workspace can be useful before those capabilities
are implemented. Automated context-to-App generation, deterministic assembly
and reduced token usage are ambitions to prove, not shipped claims.

## 3. Workspace capability acquisition and navigation

The existing Workspace mechanics must serve generic and contextual
capabilities without a redesign. Keep four questions distinct:

- What capability is required?
- Which Entity owns its records and operations?
- Which routes expose that capability or a contextual relationship?
- Which navigation entries help the Operator reach those routes?

Proposed composition to validate using existing Nuxt UI Workspace:
priority generic capabilities (Overview, Identity and other agreed entrances),
contextual capabilities, then secondary generic capabilities (such as Settings).
Team is a generic capability; its exact placement is not settled here.
Do not infer a new data owner, access grant or top-level link from a capability.
The App owns navigation and route composition; the Entity owns acquisition and
authorized operations. Reuse existing registration and composition seams before
adding anything. Whether capability declarations contribute navigation directly
is a design question to resolve against source, not an approved new registry.

The sidebar is the first visible proof of the capability composition mechanism.
Do not simply hard-code a menu to disguise missing acquisition or integration.
Keep page routing separate from API endpoints and persistence. Items can be
accessible from Menus and from an individual Menu without duplicating their
underlying authority. Follow the [agreed Misebox map](../audits/2026-11-30-misebox-workspace-direction.md)
and current owning source; do not infer a route migration from this example.

## 4. Semantic scaffolding

Use the agreed vocabulary to predict useful component responsibilities,
routes and composable boundaries. Candidate names such as
`KitchenItemMenus`, `KitchenServiceMenus` and `KitchenMenuServices`
express contextual and reciprocal views. Two views do not require two
sources of truth or persisted inverse links. A Portfolio counterpart might
show the Documents for a Property and the Properties related to a Document.

Use simple descriptive placeholders only where they serve a composed
development experience. Do not generate every possible word combination,
speculative schemas, empty wrapper trees or new component conventions.
Remove candidates without genuine value. Public navigation should not
advertise unfinished functionality as working. Respect current native
Nuxt discovery, filesystem conventions and ownership.

## 5. Granite discovery input (initial Trace)

Granite is a residential property and portfolio operating system, initially
for professional operators managing clients' properties. Residential is a
starting context, not a permanent product boundary. Independent landlords,
owners, tenants, contractors and service providers are relevant participants.
The developer acts as the reference operator's proxy for this design pass;
no actual operator interview is claimed. Focus on operating one Portfolio.
Multiple Portfolio management and subscription enforcement are deferred.

Existing [Granite research](../../projects/granite/granite-app/app/search-demand.ts)
and [reconciliation](../../projects/granite/granite-app/app/research-reconciliation.ts)
are earlier desk research and product-aware assessment, not a completed
independent Shape cycle. The following 59 cards preserve the initial
conversation Trace inventory for the next pass. Their individual evidence
and provenance still need reconciliation; the prior research is supporting
material, not blanket verification of every card.

**Information:** I01 clients/owners; I02 management agreements/authority;
I03 portfolios; I04 properties; I05 residential units; I06 tenants;
I07 tenancy agreements; I08 rent/payment terms; I09 deposits;
I10 occupancy/availability; I11 condition; I12 equipment/installations;
I13 contractors; I14 maintenance history; I15 inspections;
I16 documents/certificates; I17 income/expenditure; I18 insurance;
I19 obligations/deadlines; I20 communications; I21 management fees;
I22 responsibilities/assignments.

**Abilities:** C01 manage client relationships; C02 establish delegated
authority; C03 maintain property information; C04 find/assess tenants;
C05 manage tenancies; C06 monitor rent; C07 control expenditure;
C08 coordinate contractors; C09 maintain condition; C10 schedule inspections;
C11 monitor obligations; C12 communicate; C13 resolve complaints/disputes;
C14 demonstrate completed work; C15 report to owners; C16 manage vacancies;
C17 delegate responsibilities; C18 respond to emergencies.

**Processes:** P01 onboard client; P02 take over property management;
P03 advertise available property; P04 conduct viewings; P05 establish tenancy;
P06 move-in; P07 collect/reconcile rent; P08 receive maintenance request;
P09 obtain/approve quotes; P10 instruct contractor; P11 verify completed work;
P12 process invoice; P13 inspect property; P14 prepare owner statement;
P15 resolve arrears; P16 respond to insurance incident; P17 end tenancy;
P18 property handover; P19 transfer/terminate management agreement.

Complete Shape with this context, preserving card references and evidence gaps.
Distinguish capability proposals from implemented Granite behaviour.
Do not treat generic Team as a substitute for client or tenant relationships.
No external interview is a prerequisite to this provisional design pass.

## 6. Next bounded work and verification

The active technical blocker remains the [8 December identity checkpoint](2026-12-08-workspace-foundation.md).
Its reported type errors, consumer alignment and signed-in verification are
outstanding. Keep Auth → User → AppUser → Entity → Workspace intact. Do not
skip this gate to manufacture an apparently working sidebar.

- [ ] Establish the generic Project Workspace reference using the existing
  architecture. Verify the identity path and the smallest useful Entity
  experience; align existing consumers before introducing new abstractions.
- [ ] Verify how Kitchen's approved Trace/Shape capability map is composed,
  acquired and presented. Exercise generic and contextual navigation and
  one real authorized capability. Retain the existing Misebox direction.
- [ ] Complete Granite Shape and product alignment, independently of the
  current sidebar, then align the Portfolio Workspace against the same
  reference. Prove one Property within one Portfolio before expanding.
- [ ] Repeat for BuenoHost Property. Keep accommodation operation distinct
  from residential portfolio management; no cross-ecosystem API work now.
- [ ] Apply the same process to the Interlaken Bookings context once its
  entity and scope are established; then test an unfamiliar context such
  as dog grooming. Bringli and the remaining domain reviews stay outstanding.

These are successive proof cases, not an instruction to change all Apps
in one patch. A capability map is not implementation readiness. Demonstrate
actual reusable behaviour, native component discovery, correct routing,
authorization and account isolation, focused tests and applicable App
type/build checks. For UI, exercise real interactions at relevant viewports.
Report actual results, blockers and deliberate differences.

## 7. Explicitly out of scope

Zero wombling. No architecture redesign, new generic registry, speculative
abstraction, dependency or Rules changes, data migrations, live mutations,
cross-ecosystem integrations, deployment, new pricing or billing mechanics,
hosting/ownership decisions, automatic generation claims or release promises.
The wider ecosystem/network and white-label value are product ambition,
not required features of this slice. Preserve existing data and authority.

First action for the receiving agent: reconcile the handover with current main
and the existing Workspace checkpoint. For documentation-only alignment,
review the owning Workspace, Shape and Ignite documents and Granite discovery
records; carry durable decisions to their owners without duplicating canon.
Suggested documentation edit paths for that bounded review:
`docs/concepts/workspace.md`, `docs/ai/giraffe-context.md`,
`packages/extensions/fireux-ignite/docs/ai/ignite-context.md`,
and `docs/audits/` for the Granite case evidence. Runtime implementation
requires the next exact slice and verification, not a blanket edit scope.
Publishing this handover does not authorize Walking Bridge execution.
