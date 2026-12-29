<!-- packages/ecosystem/fireux-slap/docs/ai/apps-that-slap-context.md -->
# Apps That Slap context

Role: living context
Scope: Apps That Slap ecosystem identity, admission, routing, and reusable presentation boundary

## Inheritance

This context inherits `AGENTS.md` and `docs/ai/gpt-context.md`. Product wording
also follows `docs/concepts/product-language.md`; shared landing and transition
work follows `docs/ai/identity-literature-context.md` and its current App
presentation sources.

## Purpose

Keep Apps That Slap a first-class ecosystem for independent, experience-led
Apps without making FireUX Core the miscellaneous App owner or taking Apps
away from genuine operational domains.

## Scope and ownership boundaries

The [Slap Main App landing](../../../../../projects/slap/slap-app/app/components/Landing/Index.vue)
uses App-owned content and native Nuxt UI sections without section dwell.
Slap tenant Apps retain their own scene and motion choices.

- `slap` remains the stable package, project-routing, Firebase, and database
  binding key. The product name is Apps That Slap; do not create a competing
  package or ecosystem identifier merely to expand the name.
- Admit an App when the independent branded or digital experience is primarily
  the product and no genuine operational-domain ecosystem owns it.
- Lack of another owner is insufficient evidence. Establish the App's current
  nouns, operations, routes, and data authority before classification.
- Apps with a genuine operational domain stay there. Kitchen Apps remain
  Misebox, property Apps remain Werkbox or their current property ecosystem,
  and Friiites remains a Misebox tenant App.
- FireUX Core owns only generic infrastructure and primitives. Apps That Slap
  owns its ecosystem identity and configuration.
- Landing scene composition and visual quality remain App-owned. Shared
  landing transitions and GSAP/ScrollTrigger behavior remain coordinated through
  `fireux-app` presentation; this ecosystem package does not add motion
  infrastructure.

## Runtime composition

The [Slap Main App](../../../../../projects/slap/slap-app/nuxt.config.ts) extends
`fireux-slap/nuxt` for public introduction, pricing and email enquiries.
Its [pricing profile](../../../../../projects/slap/slap-app/app/composables/useSlapPricing.ts)
supplies the plans. Check the five detail links and the Professional redirect.
It exposes no customer Workspace, checkout or publishing operations.
[Swiss Alpine Guides](../../../../../projects/slap/swiss-alpine-guides/README.md)
and [Yellow Velo](../../../../../projects/slap/yellow-velo/nuxt.config.ts)
inherit Core through `fireux-slap/nuxt`. Swiss Alpine Guides imports the
operator catalogue directly and prepares enquiry drafts. Yellow Velo selects
the native [Product layer](../../../../extensions/fireux-products/README.md)
for its published store. Verify its approved server project, named database,
App ID and native Product data before release. Historical journal routes
and Stripe price records are outside this catalogue.

Interlaken Bike Tours uses the native Slap layer and also retains legacy
Slap, Business and Booking dependencies. Verify the historical imports before
treating its management routes as operational.
Tour and destination content (`app/content/tours.ts` and `app/content/destinations.ts`) and external
enquiry drafts remain App-owned. Interlaken Bike Tours consumes
`fireux-bookings` through its App-owned Calendar and tour adapters. Shared booking
contracts and Business Workspace management follow the
[Bookings context](../../../../extensions/fireux-bookings/docs/ai/bookings-context.md);
App tour policy and catalogue facts stay local. Its thin tour route composes
`ToursDetail`, reusing Core SEO and native Nuxt UI page, header, section, grid, feature and
card composition. Landing sections follow the existing FireUX landing and page
composition references. The App does not maintain a separate site-wide CSS
system. `Booking` (`components/Booking/Index.vue`) owns the visitor form and consumes the existing App
booking API; shared domain authority stays in Bookings.

Bike Tours retains a noindex preview. Verify its target and deployed Rules
independently before any authorised release.

Swiss Alpine Guides inherits Core's shell. Its
[home page](../../../../../projects/slap/swiss-alpine-guides/app/pages/index.vue)
selects the App's `landing` layout and owns page metadata. Its
server-validated enquiry prepares a visitor-sent email draft, without reservation,
Calendar allocation, automatic delivery or customer persistence. See the
[App context](../../../../../projects/slap/swiss-alpine-guides/docs/ai/swiss-alpine-guides-context.md).

## Presentation boundary

App source owns its scene structure and presentation types. Extract a reusable
presentation contract only when maintained App consumers prove the shared shape.
Shared landing transitions remain `fireux-app`-owned; presentation does not change domain or
infrastructure ownership.

The three tenant home routes each delegate their branded page to an App-owned
`LandingHome` component. The route owns Nuxt route metadata and page SEO;
`LandingHome` composes App-owned page sections, and each section owns its bounded
presentation and any App-specific reads it needs. This is a common entrypoint
convention, not a shared landing shell: each component may choose whether to use
`UPage` and may compose its scenes and controls differently.
Do not extract a Slap-wide landing renderer from the matching component name.
Current examples: [Yellow Velo](../../../../../projects/slap/yellow-velo/app/components/Landing/Home.vue),
[Interlaken Bike Tours](../../../../../projects/slap/interlaken-bike-tours/app/components/Landing/Home.vue),
and [Swiss Alpine Guides](../../../../../projects/slap/swiss-alpine-guides/app/components/Landing/Home.vue).

`LandingHome` arranges named App sections. A section owns its content and
presentation even when it is small, static and used only once. These components
separate page concerns and do not need to wrap a reusable capability.
Yellow Velo's Hero, Introduction, Featured Products, Shop and Visit are App-owned sections;
Products retains acquisition authority. Layouts own site chrome, while landing
sections own their media geometry and motion.

Yellow Velo and Bike Tours' `Landing/Hero.vue` use the same native `UPageHero`
composition with headline, title, description, typed button links and a static
image with intrinsic dimensions. Alpine's Hero instead coordinates an App-owned
scene through focused Media, Introduction, Closing and Scroll children; see its
App context for motion and style ownership. Similar content responsibilities do
not require a common renderer for static and cinematic presentations.

Core registers [main.css](../../../../core/fireux-core/app/assets/styles/main.css)
and Nuxt UI. Yellow Velo and Swiss Alpine Guides each use their own `landing`
layout with scoped Vue CSS bindings to `theme.palette` from `app.config.ts`.
The palette alone does not emit page CSS. App semantic classes own brand-specific geometry,
while shared tokens and native controls retain their lower owners. Scoped classes
do not inherit one another; CSS properties and custom properties follow the DOM
cascade. Inspect that chain before adding a new App styling mechanism.

Yellow Velo owns its shop presentation and filters. The landing page's featured
section and [shop](../../../../../projects/slap/yellow-velo/app/pages/products/index.vue)
call [`useProduct().read()`](../../../../extensions/fireux-products/entities/Product/composables/useProduct.ts).
The [detail page](../../../../../projects/slap/yellow-velo/app/pages/products/[id].vue)
passes a reactive ID to `read()`. The Product response includes the optional price.
Its `LandingTours` section at `/#tours` presents guided tours, social rides and
rental categories documented by the operator's
[profile](https://www.instagram.com/yellow.velo.interlaken/) and
[pinned riding post](https://www.instagram.com/yellow.velo.interlaken/reel/DKrUtMqMOcx/).
It links to the operator for enquiries and owns no booking, availability or
reservation lifecycle. Dates, routes, meeting points and prices require direct
arrangement with the shop. Product UI preserves the reader's pending/error/empty
outcomes and does not turn an absent price into a zero-price offer.

## Authority and current source

Use this order:

1. App source, package manifests, Nuxt configuration and source-owned tests.
2. [Native layer](../../nuxt.config.ts) for inheritance. Consult `src/module.ts`
   and `src/config/**` for historical consumers.
3. App-owned dev commands and deployment configuration, ecosystem Firebase
   templates, and current brand assets.
4. This context and `docs/concepts/apps-that-slap.md`.

## Refresh process

When an App is proposed for admission or removal, inspect its current product
source, nearest domain sibling, App config and manifest, Firebase/database
binding, public asset family, routes, and deployment configuration. Record a
durable classification only after that evidence is exact. Update this context when the
admission rule, ownership boundary, stable binding, or presentation contract
changes; keep candidate lists and migration plans out of living context.

## Verification expectations

- Prepare and typecheck affected Apps against the layer after contract changes.
- Inspect affected module/layer registration and run relevant source-owned tests.
- If an App changes ecosystem, separately verify its manifest, Nuxt config,
  Firebase/database authority, dependencies, brand assets, and affected routes.
  Check that its deployment command still has an implementation before use;
  the former automated release preflight is retired.
  App targets, reviewed runtime environment and release policy remain explicit.
  Backend provisioning and Rules deployment remain separate.
  Presentation consumption alone requires none of those ownership changes.

## Living-context maintenance
Refresh this context when family admission, binding or presentation contracts change.
