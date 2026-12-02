# Nuxt UI template catalogue review

Reviewed 2026-12-02. The [official catalogue](https://ui.nuxt.com/templates)
listed 11 Nuxt templates and three Vue variants. This review compares the
catalogue with each linked reference application's source. It describes
composition and interaction patterns. FireUX's current direction is in the
[Templates map](../concepts/templates.md#public-reference-experiences).

## Nuxt reference applications

| Template | Shell and navigation | Page composition, interaction and customisation |
| --- | --- | --- |
| [Shop](https://github.com/nuxt-ui-templates/shop/tree/main/app) | Root wires App locale and cart. The `default` layout owns header, footer and assistant. The account parent provides account navigation and a child outlet. | Collection browsing keeps search, filters and pagination near the results. Product pages compose a gallery, configurator and cart actions with product data and detail slots. For FireUX marketplaces, borrow the collection/detail split and explicit domain ownership. |
| [Calendar](https://github.com/nuxt-ui-templates/calendar/tree/main/app) | Root owns `AppSidebar` and shared search. The view and date are route segments. | The page selects month, year or week views and owns navigation controls. Calendar composables handle event querying, drafts and drag/resize updates. Borrow route-addressable dates and separate gesture state for Booking. Confirm inventory and reservation authority separately. |
| [Editor](https://github.com/nuxt-ui-templates/editor/tree/main/app) | Root supplies `UApp` and the page outlet. The editor page composes its own header and toolbar. | `UEditor` has a document configuration, tool menus and a link slot. Dedicated composables own suggestions, collaboration, mentions and editor controls. This is a capability reference for recipe or document authoring. |
| [Changelog](https://github.com/nuxt-ui-templates/changelog/tree/main/app) | Root owns the introduction, source link and colour-mode controls. The single page renders the release list. | The page uses `useFetch` and app config for the release source, then supplies Markdown through each version's body slot. A candidate for FireUX release notes after a public release source is agreed. |
| [Portfolio](https://github.com/nuxt-ui-templates/portfolio/tree/main/app) | A shared `default` layout owns the header, footer and container. Navigation leads to Projects, Blog, Speaking and About. The root also wires content search. | Home composes Hero, About, work, writing, testimonials and FAQ. Projects reuses page primitives with card and link slots. Content collections and app config supply copy and presentation settings. For a Chef, Professional or Guide, start with identity, work and credentials from existing public projections. |
| [Chat](https://github.com/nuxt-ui-templates/chat/tree/main/app) | A named native shell uses a dashboard group and a sidebar with session, conversation history and search. | Welcome and conversation routes own their panels and prompts. Message and prompt slots carry actions, attachments and progress. Chat composables own history, streaming and settings. Reuse dashboard structure and keep the conversation lifecycle with Chat. |
| [Dashboard](https://github.com/nuxt-ui-templates/dashboard/tree/main/app) | Root renders the selected layout. The default shell owns the dashboard group, team switcher, responsive sidebar, user menu, search and notifications. | Home, Customers and Inbox compose their own panels. Navbar and toolbar slots carry local controls. Customer filters and selection are page-owned reactive state. This is the structural reference for FireUX Workspace. |
| [SaaS](https://github.com/nuxt-ui-templates/saas/tree/main/app) | Neutral root with native Default, Auth and Docs layouts. Public chrome lives in the layout. Docs sidebar and search take shared content navigation. | Landing, pricing, blog and auth are separate pages. Pricing owns its billing interval. Auth owns form fields and events with component slots. Content collections supply site copy. This is the mixed-experience reference for FireUX Apps. |
| [Landing](https://github.com/nuxt-ui-templates/landing/tree/main/app) | Root owns site header, footer and one page outlet. Navigation serves a shared marketing shell. | The page composes a hero, feature and proof sections, and CTA from content. Named hero slots handle prominent visuals and page-local state handles interactive content. Apply the section composition to public websites. |
| [Docs](https://github.com/nuxt-ui-templates/docs/tree/main/app) | The Docs-only root owns global chrome and content search. The named Docs layout owns the section navigation. | A catch-all article page owns route-driven content, surrounding links and article TOC. Page and TOC slots provide article actions, and app config governs shared TOC settings. Keep section navigation in the Docs shell and article navigation in the article. |
| [Starter](https://github.com/nuxt-ui-templates/starter/tree/main/app) | Simple `UApp`, header, main page outlet and footer. Header slots hold app identity and utility controls. | The index composes a hero, sections and CTA with typed component inputs. This is the smallest reference for a simple site or a first catalogue page. |

## Vue variants

| Template | Composition and FireUX relevance |
| --- | --- |
| [Chat for Vue](https://github.com/nuxt-ui-templates/chat-vue/tree/main/src) | Vite and Vue Router drive the routes. The dashboard layout owns chat history, search and user controls. Routed panels own chat state, message slots and the prompt. This separates the reusable UI experience from the Nuxt runtime and its server acquisition. |
| [Dashboard for Vue](https://github.com/nuxt-ui-templates/dashboard-vue/tree/main/src) | `RouterView` replaces the Nuxt outlet. The default shell keeps its dashboard primitives and menu slots. Storage-backed shell preferences and page-local reactive table controls demonstrate the same navigation and operational split. |
| [Starter for Vue](https://github.com/nuxt-ui-templates/starter-vue/tree/main/src) | A Vue Router outlet sits in the App's header/main/footer composition. The index uses the same page primitives. Keep this as a Vue comparison when preparing framework-independent UI examples. |

## Implications for FireUX

- Dashboard supplies structure. Workspace, Account and Administration differ
  by context, navigation, actions and authority. Keep the existing Workspace
  frame. Compare it with a real second environment before extracting a generic
  Dashboard component. Keep persistent shell actions in each environment and
  operational controls in the corresponding page or panel.
- An entity can appear in discovery, presentation and management. A Directory
  helps users find a Kitchen, Professional or Guide. A Portfolio presents that
  entity. Workspace lets authorized operators manage it. Reuse the entity's
  public projections and existing management boundary.
- Templates show full experiences. Layouts handle shell chrome. Components own
  reusable presentation or interactions. Capabilities such as conversation
  history and collaborative editing own their respective behavior. Extract a
  package when real consumers establish a shared responsibility.

## First Directory and catalogue slice

The official catalogue uses template cards with a title, screenshot, short
description, highlights and a live preview. It separates Nuxt and Vue variants
and links to source and deploy options. [Official catalogue](https://ui.nuxt.com/templates)

Start with one industry-independent Directory example using Nuxt UI and local
sample records. Prove a browsable collection, an addressable detail page, and
useful search and empty results. Keep the source of records replaceable through
ordinary page/component inputs. Use the Shop template's collection browsing
and Portfolio's detail presentation as references. Adopt it in Misebox after a
public Kitchen projection, slug policy and visibility rules are agreed.

The smallest public FireUX catalogue is an App-owned `/templates` page with
one source-owned entry for the proven Directory. Show a screenshot and link to
a standalone preview and source. Add catalogue filters when real entries
justify them. Keep the preview and catalogue independent of the development
Library's route registration. A separate CMS, package, and placeholder routes
would each need their own consumer evidence.
