// packages/extensions/fireux-ignite/src/runtime/utils/ignition-method.ts
export const ignitionMethod = [
  {
    id: 'brief',
    title: 'Describe the business outcome',
    instruction:
      'Name actors, industry, business needs and observable acceptance criteria without referring to the reference app, its routes or implementation. Prepare one operator-reviewed App context string with purpose, audience, background, accepted boundaries and unresolved decisions; keep it distinct from public description, instructions and verified evidence.',
  },
  {
    id: 'research',
    title: 'Investigate the industry',
    instruction:
      'Use the existing industry-research method. Separate evidence, interpretation and product choices; do not use the reference implementation to predetermine demand.',
  },
  {
    id: 'search-strategy',
    title: 'Plan search discovery',
    instruction:
      'Produce an App-owned search plan before assembly. Identify who should find the product and who should find businesses or services using it; keep those search journeys separate. Record target geography, languages, evidence-backed search intent, useful public pages, their fact owners and intended customer action. For each route family, decide canonical identity, Main App versus tenant ownership, index/noindex and sitemap eligibility, structured data and any complete language variants. Record explicit non-applicability for private-only products. Reuse Core search transport and domain publication rules rather than copying a reference industry. Do not create thin location/keyword pages or invent demand, reviews, service areas or ranking promises. Define aggregate search/indexation measures, their owner and a baseline plan; unconnected measurement remains a gap. Treat external listings and review-request integrations as separate scoped capabilities with their own access and provider requirements.',
  },
  {
    id: 'assembly',
    title: 'Propose the assembly',
    instruction:
      'Map requirements, including the reviewed search plan, to owned entities, workspaces, capabilities, tools, services and surfaces. Assign implementation and acceptance owners for search pages, metadata, sitemap providers and measurement; unsupported pieces remain explicit gaps. A service describes a configured outcome and coordinates domain behaviour; it does not absorb domain records or authority.',
  },
  {
    id: 'compare',
    title: 'Compare like for like and identify deltas',
    instruction:
      'Use identical architectural terms for shared responsibilities. Separate domain substitutions from configuration, composition and genuinely new behaviour. Assess source availability and journey proof independently. Start from a shared-structure hypothesis; keep justified exceptions rather than forcing every industry into the reference domain.',
  },
  {
    id: 'delivery',
    title: 'Approve and queue the build',
    instruction:
      'Use the consuming App’s existing delivery queue for approved website and Codex requests. The App owns acceptance, administrator authority and canonical build identity; the local worker owns source materialization. Freeze the reviewed input, claim the build before external effects and persist one linked development task. Reuse the same claim and task on retry. A conflicting worker or unknown external outcome requires reconciliation rather than an automatic takeover. Queue acceptance is not a source build or product launch.',
  },
  {
    id: 'infrastructure',
    title: 'Establish and record infrastructure facts',
    instruction:
      'When creating or connecting a Firebase project or App, discover the actual project and web App identities and every database used by its configured bindings. Read database metadata through normal Firebase or Google Cloud tooling and record each database ID, edition, mode and location, the verification date and evidence command in the owning Project/Ecosystem infrastructure notes; an App with its own binding owns its notes. Inheriting Apps point to that owner rather than copying the facts. Never infer edition from a database name, SDK or reference App. Before creating a new database, agree its edition and location within the authorized provisioning scope, then read back the created resource. Source-only preparation records unverified values and a pending provider step. Include the notes in the development handoff and consult them before asking an operator for technical facts. Missing access requires an explicit verification gap, not a guessed default or copied credentials. Recheck metadata when bindings change. This step coordinates existing provider tooling and does not grant provisioning, credential, IAM or deployment authority.',
  },
  {
    id: 'build',
    title: 'Implement a bounded journey',
    instruction:
      'Start with the owning App’s nuxt.config.ts. Use defineNuxtConfig and extend the native Ecosystem layer, which extends Core. Add only the domain layers the App uses. Select Workspace layouts on the relevant pages. Keep App identity and Firebase scope in their existing configuration owners, presentation in app.config.ts and brand assets in the App. Compose focused controls around one state owner and reuse existing commands. Supply reviewed context to the owning creation operation and preserve later edits on retry.',
  },
  {
    id: 'development-task',
    title: 'Create the owning development task',
    instruction:
      'After successful local source creation, create one persistent Codex development task named from the actual App package and bounded outcome. Carry its owning source path, related Ecosystem, reviewed purpose, applicable context, real consumers, acceptance evidence and current blocker into a concise handoff. The local operator adapter owns the desktop connection and retry receipt; the public website only prepares the same handoff. Reuse the recorded task on retries. Preserve created source and report task pending when Codex is unavailable; never claim a prepared handoff is a created task. Start with context review and wait for operator direction before further implementation or provider actions.',
  },
  {
    id: 'verify',
    title: 'Prove the result',
    instruction:
      'Verify the visible platform attribution and entrypoints, rendered canonical/social/structured metadata, robots/sitemap agreement and App-specific PWA identity. Check the search plan against representative public landing, directory, detail, tenant and private routes where applicable. Inspect server-rendered HTML, response status and headers, crawlable links and primary content, canonical and social origins, sitemap membership and structured-data agreement with visible public facts. Production canonical, social and structured-data URLs must not use loopback or preview origins. Verify robots and sitemap delivery on the actual hosting target, including redirects and failure outcomes; a source file is not a deployed endpoint. Check cross-App duplicates and approved multilingual routes, then establish a representative performance baseline. Keep local checks, deployed observations, indexation and measured search outcomes separate. Unverified endpoints or measurement must remain open findings, not SEO-complete claims. Keep preview noindex separate from a missing SEO integration. Review the complete route, composition, controls, state/lifecycle owner and commands; remove obsolete paths and confirm registration and consumers. Verify code, authority, scope changes, failures and the complete user journey independently. A shorter file, source path or passing typecheck does not prove sound composition or a usable product. Verify that App creation persisted the intended context, public projections omit it, and repeated initialization preserves operator edits.',
  },
  {
    id: 'reconcile',
    title: 'Compare and improve Ignition',
    instruction:
      'Compare the independent proposal with the reference. Review gaps as missing knowledge, missing building blocks, incorrect composition or justified domain choices. Improve the owning method or implementation, then repeat with a fresh brief.',
  },
] as const
