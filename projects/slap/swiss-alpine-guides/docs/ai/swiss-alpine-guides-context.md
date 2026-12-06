# Swiss Alpine Guides context

Updated: 2026-11-16
Role: living context
Scope: Swiss Alpine Guides App

## Inheritance and purpose

Inherit repository `AGENTS.md`, `docs/ai/gpt-context.md`, and the Apps That Slap
context at `packages/ecosystem/fireux-slap/docs/ai/apps-that-slap-context.md`.
Keep this App a complete source-backed Swiss Alpine Guides website: summer
and winter activities, courses, private groups, rentals, vouchers and enquiries.

## Ownership and boundaries

The App owns its local Alpine layout, scene motion, tour pages, source copy,
branding, enquiries, and deployment target. Inspect its registered Nuxt
components and authored catalogue before changing them. Use the
[App README](../../README.md) for current surfaces and the
[content sources](../content-sources.md) for operator facts and attribution.

Preserve accessible navigation and reduced-motion behavior when editing the
App's scenes. The preview remains unindexed under the
[search-launch gate](../search-launch.md). Published source prices and dates
require verification before they become current commercial claims.

The enquiry endpoint validates input and prepares a draft for the visitor's
own mail client. It does not send mail or create a booking. Operator preview
uses the public catalogue and carries no private management authority.

## Authority and source

Current source and source-owned checks establish behavior. Daniel and the
operator own product decisions, artwork approval, pricing, contacts and launch.
`HANDOFF.md` and `TASK.md` retain the source brief from
`handoff/swiss-alpine-guides-heliski`; they do not grant deployment, branch or
data-mutation authority. Read them against current App source and instructions.
Interlaken Bike Tours is the source-verified Ben sibling. Inspect its actual
adapter before reusing mechanics; its confirmed-reservation semantics differ.

The identity master in `brand/prototype-mark.svg` is a concept placeholder.
The original photographic scene is retained in `brand/landing-v2/distance.png`.
The original generated ascent clip and its source frames are retained in
`brand/ascent-v1`. Runtime uses a silent, seek-optimized continuous MP4 and a
higher-quality static poster in `public/img/landing`. Scroll controls the native
paused video’s time; the App does not dissolve between separate still images.
The motion composable serializes decoder seeks and owns scroll smoothing and
text timing. The poster stays visible until decoded video is ready and remains
the reduced-motion and failure fallback.
Source provenance is documented beside the frames. Generated imagery is not
approved operator tour photography. Preserve supplied artwork and require explicit
direction before altering the absent approved portrait/helicopter assets.

## Refresh and verification

Re-read the App manifest, route, layout, API adapter and tests when changing
this flow. Follow the repository hierarchy/spine, App config, layouts,
components, brand-assets and Bookings maps for the relevant seam.
Use App `prepare`, `typecheck`, `test` and `build:release` commands;
run `test:site` and `test:seo` against the serving App for rendered metadata, connected graphs,
route links, 404s and preview sitemap/robots outcomes; run the
scoped asset audit and check mobile/desktop presentation. Verify API validation,
draft-only outcomes, route selection, reduced-motion handling and listener
cleanup. A successful build does not prove live email delivery or booking.
The manifest and `firebase.json` own the exact preview target; shared release
tooling owns artifact preparation and Rules readback. Deployment remains an
explicit action. No production launch or Rules/data change is implied.

## Living-context maintenance

Update this file with stable ownership, flow or verification changes in the
same edit. Point at current source rather than duplicating implementation.
Keep progress, temporary blockers, chat history and release snapshots in the
README or task report. Change global context only for a repo-wide rule change.
